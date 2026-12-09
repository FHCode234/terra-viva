import * as THREE from 'three';
import type { EcosystemSimulation } from '../../simulation/ecosystem.ts';
import { worldToThreeCoords } from '../../simulation/height3d.ts';
import type { Creature, PlayerTargetRelation, SimEvent } from '../../simulation/types.ts';
import { WorldObjectSystem } from '../../simulation/worldObjects.ts';
import { clamp, speciesAccentColor, speciesPrimaryColor } from '../colorUtils.ts';
import { Creature3DPool } from './creatures3d.ts';
import { Flora3D } from './flora3d.ts';
import { Terrain3D } from './terrain3d.ts';
import { WorldObjects3D } from './worldObjects3d.ts';

interface Ripple3D {
  mesh: THREE.Mesh;
  life: number;
  maxLife: number;
  startScale: number;
  endScale: number;
}

interface FloatingLabel {
  x: number;
  y: number;
  z: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

export class WorldRenderer3D {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
  readonly labelCanvas: HTMLCanvasElement;

  private readonly labelCtx: CanvasRenderingContext2D;
  private readonly terrain3d: Terrain3D;
  private readonly worldObjects3d: WorldObjects3D;
  private readonly flora3d: Flora3D;
  private readonly creatures3d: Creature3DPool;
  private readonly raycaster = new THREE.Raycaster();
  private readonly memoryGroup = new THREE.Group();
  private readonly visionConeMesh: THREE.Mesh;

  private width = 1280;
  private height = 720;
  private elapsedSec = 0;

  // God mode orbit camera state
  godTargetX = 0;
  godTargetZ = 0;
  godYaw = 0;
  godPitch = 0.78;
  godDistance = 1180;

  // Play mode 3rd-person follow camera state
  playYaw = 0;
  playPitch = 0.36;
  playDistance = 58;
  private smoothCamPos = new THREE.Vector3(0, 740, 820);
  private smoothLookAt = new THREE.Vector3(0, 0, 0);

  private ripples: Ripple3D[] = [];
  private floatingLabels: FloatingLabel[] = [];
  private ringGeo = new THREE.RingGeometry(0.85, 1.0, 24);
  private beaconGeo = new THREE.CylinderGeometry(0.55, 0.55, 16, 6);
  private groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

  constructor(worldCanvas: HTMLCanvasElement, labelCanvas: HTMLCanvasElement) {
    this.labelCanvas = labelCanvas;
    const lCtx = labelCanvas.getContext('2d');
    if (!lCtx) throw new Error('2D Label-Canvas Kontext nicht verfügbar');
    this.labelCtx = lCtx;

    this.ringGeo.rotateX(-Math.PI / 2);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x091322);
    this.scene.fog = new THREE.FogExp2(0x091322, 0.00026);

    this.camera = new THREE.PerspectiveCamera(48, 16 / 9, 1.5, 5200);
    this.camera.position.copy(this.smoothCamPos);
    this.camera.lookAt(this.smoothLookAt);

    this.renderer = new THREE.WebGLRenderer({
      canvas: worldCanvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;

    this.terrain3d = new Terrain3D(this.scene);
    this.worldObjects3d = new WorldObjects3D(this.scene);
    this.flora3d = new Flora3D(this.scene);
    this.creatures3d = new Creature3DPool(this.scene);

    // Optional vision cone wedge mesh shown when Sichtfelder enabled on selected creature
    const coneGeo = new THREE.CircleGeometry(1, 20, -0.5, 1.0);
    coneGeo.rotateX(-Math.PI / 2);
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0xf8fafc,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.visionConeMesh = new THREE.Mesh(coneGeo, coneMat);
    this.visionConeMesh.visible = false;
    this.scene.add(this.memoryGroup, this.visionConeMesh);
  }

  resize(width: number, height: number, dpr: number): void {
    this.width = Math.max(320, width);
    this.height = Math.max(240, height);
    this.renderer.setPixelRatio(Math.min(dpr, 2));
    this.renderer.setSize(this.width, this.height, false);
    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();

    const cappedDpr = Math.min(2, Math.max(1, dpr));
    this.labelCanvas.width = Math.round(this.width * cappedDpr);
    this.labelCanvas.height = Math.round(this.height * cappedDpr);
    this.labelCanvas.style.width = `${this.width}px`;
    this.labelCanvas.style.height = `${this.height}px`;
    this.labelCtx.setTransform(cappedDpr, 0, 0, cappedDpr, 0, 0);
  }

  resetVisualState(): void {
    for (const rp of this.ripples) {
      this.scene.remove(rp.mesh);
      (rp.mesh.material as THREE.Material).dispose();
    }
    this.ripples.length = 0;
    this.floatingLabels.length = 0;
    this.godTargetX = 0;
    this.godTargetZ = 0;
    this.godYaw = 0;
    this.godPitch = 0.78;
    this.godDistance = 1180;
  }

  panGodCamera(deltaScreenX: number, deltaScreenY: number, worldW: number, worldH: number): void {
    const scale = Math.max(0.2, this.godDistance * 0.0014);
    const cosY = Math.cos(this.godYaw);
    const sinY = Math.sin(this.godYaw);
    const moveRight = -deltaScreenX * scale;
    const moveFwd = -deltaScreenY * scale;
    this.godTargetX = clamp(
      this.godTargetX + cosY * moveRight - sinY * moveFwd,
      -worldW * 0.48,
      worldW * 0.48,
    );
    this.godTargetZ = clamp(
      this.godTargetZ + sinY * moveRight + cosY * moveFwd,
      -worldH * 0.48,
      worldH * 0.48,
    );
  }

  ingestEvents(events: readonly SimEvent[], worldMap: EcosystemSimulation['worldMap']): void {
    for (let i = 0; i < events.length; i++) {
      const ev = events[i];
      if (ev.type === 'alarm_call') {
        this.spawnRipple(worldMap, ev.x, ev.y, 1, 5, 42, 0xfacc15, 0.9);
      } else if (ev.type === 'birth' || ev.type === 'hatch') {
        this.spawnRipple(worldMap, ev.x, ev.y, 0.5, 2, 16, ev.type === 'hatch' ? 0xfde047 : 0x4ade80, 0.6);
      } else if (ev.type === 'courtship') {
        this.spawnRipple(worldMap, ev.x, ev.y, 0.5, 2, 18, 0xf472b6, 0.75);
      } else if (ev.type === 'world_event') {
        this.spawnRipple(worldMap, ev.x, ev.y, 1, 6, 84, 0xfb923c, 1.2);
      } else if (ev.type === 'ability_fx') {
        this.floatingLabels.push({
          x: ev.x,
          y: ev.y,
          z: ev.z,
          text: ev.label,
          color: ev.color,
          life: 0,
          maxLife: 1.15,
        });
      }
    }
  }

  private spawnRipple(
    worldMap: EcosystemSimulation['worldMap'],
    x: number,
    y: number,
    zOff: number,
    startScale: number,
    endScale: number,
    hex: number,
    maxLife: number,
  ): void {
    if (this.ripples.length > 48) return;
    const mat = new THREE.MeshBasicMaterial({
      color: hex,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(this.ringGeo, mat);
    const { wx, wy, wz } = worldToThreeCoords(worldMap, x, y, zOff, false);
    mesh.position.set(wx, wy + 0.5, wz);
    mesh.scale.set(startScale, 1, startScale);
    this.scene.add(mesh);
    this.ripples.push({ mesh, life: 0, maxLife, startScale, endScale });
  }

  render(
    sim: EcosystemSimulation,
    _simDt: number,
    realDt: number,
    selectedCreatureId: number | null,
    selectedSpeciesId: number | null,
    showVision: boolean,
    showSpeciesLabels: boolean,
  ): void {
    const dt = Math.min(0.05, Math.max(0.001, realDt));
    this.elapsedSec += dt;

    const player = sim.playerController.getControlledCreature(sim);
    const playerId = player?.id ?? null;

    this.terrain3d.update(
      sim.worldMap,
      sim.seasonController.state,
      sim.eventController.activeEvent.kind,
      this.scene,
      this.elapsedSec,
      dt,
    );
    this.worldObjects3d.update(sim, this.elapsedSec);
    this.flora3d.update(sim, this.elapsedSec);

    const playerRelations = new Map<
      number,
      {
        relation: PlayerTargetRelation;
        inBiteRange: boolean;
        distance: number;
        isTelegraphing: boolean;
        isWounded: boolean;
      }
    >();
    if (player && player.alive) {
      for (let i = 0; i < sim.creatures.length; i++) {
        const other = sim.creatures[i];
        if (!other.alive || other.id === player.id) continue;
        if (Math.abs(other.x - player.x) > 340 || Math.abs(other.y - player.y) > 340) continue;
        const rel = sim.classifyCreatureRelationForPlayer(player, other);
        if (rel.relation !== 'neutral' || rel.isTelegraphing) {
          playerRelations.set(other.id, rel);
        }
      }
    }

    this.creatures3d.sync(
      sim.creatures,
      sim.worldMap,
      selectedCreatureId,
      selectedSpeciesId,
      playerId,
      this.elapsedSec,
      playerRelations,
    );

    // Selected creature vision cone & 3D memory beacons
    const focusCreature = player ?? (selectedCreatureId !== null ? sim.getCreatureById(selectedCreatureId) : undefined);
    this.updateSelectionVisuals(sim, focusCreature, showVision);

    // Update 3D ripples
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const rp = this.ripples[i];
      rp.life += dt;
      if (rp.life >= rp.maxLife) {
        this.scene.remove(rp.mesh);
        (rp.mesh.material as THREE.Material).dispose();
        this.ripples.splice(i, 1);
        continue;
      }
      const p = rp.life / rp.maxLife;
      const s = rp.startScale + (rp.endScale - rp.startScale) * p;
      rp.mesh.scale.set(s, 1, s);
      (rp.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.85;
    }

    // Update God vs 3rd-person Play camera
    this.updateCamera(sim, player, dt);

    this.renderer.render(this.scene, this.camera);

    // Project 2D overlay labels onto #label-canvas
    this.render2DOverlay(sim, player, playerRelations, selectedSpeciesId, showSpeciesLabels, dt);
  }

  private updateCamera(
    sim: EcosystemSimulation,
    player: Creature | null,
    dt: number,
  ): void {
    if (player && player.alive) {
      const isSwimmer =
        player.bodyPlan === 'microbe' ||
        player.bodyPlan === 'fish' ||
        (player.bodyPlan === 'amphibian' && sim.worldMap.isWaterBiome(player.biome));
      const { wx, wy, wz } = worldToThreeCoords(
        sim.worldMap,
        player.x,
        player.y,
        player.z + Math.max(1.0, player.traits.radius * 0.35),
        isSwimmer,
      );

      const dist = clamp(this.playDistance + player.traits.radius * 2.2, 32, 130);
      const horiz = Math.cos(this.playPitch) * dist;
      const desiredPos = new THREE.Vector3(
        wx + Math.sin(this.playYaw) * horiz,
        Math.max(wy + 3.5, wy + Math.sin(this.playPitch) * dist),
        wz + Math.cos(this.playYaw) * horiz,
      );
      const desiredTarget = new THREE.Vector3(wx, wy + 1.8, wz);

      const lerpFactor = Math.min(1, dt * 8.5);
      this.smoothCamPos.lerp(desiredPos, lerpFactor);
      this.smoothLookAt.lerp(desiredTarget, lerpFactor);
      this.camera.position.copy(this.smoothCamPos);
      this.camera.lookAt(this.smoothLookAt);
      sim.playerController.input.cameraYaw = this.playYaw;
      return;
    }

    // God camera orbit around target point
    const pitch = clamp(this.godPitch, 0.28, 1.44);
    const dist = clamp(this.godDistance, 160, 2400);
    const horiz = Math.cos(pitch) * dist;
    const desiredPos = new THREE.Vector3(
      this.godTargetX + Math.sin(this.godYaw) * horiz,
      Math.sin(pitch) * dist,
      this.godTargetZ + Math.cos(this.godYaw) * horiz,
    );
    const desiredTarget = new THREE.Vector3(this.godTargetX, 0, this.godTargetZ);
    const lerpFactor = Math.min(1, dt * 10);
    this.smoothCamPos.lerp(desiredPos, lerpFactor);
    this.smoothLookAt.lerp(desiredTarget, lerpFactor);
    this.camera.position.copy(this.smoothCamPos);
    this.camera.lookAt(this.smoothLookAt);
  }

  private updateSelectionVisuals(
    sim: EcosystemSimulation,
    creature: Creature | undefined,
    showVision: boolean,
  ): void {
    // Rebuild 3D memory beacons cleanly only when needed
    while (this.memoryGroup.children.length > 0) {
      const ch = this.memoryGroup.children[this.memoryGroup.children.length - 1];
      this.memoryGroup.remove(ch);
      if (ch instanceof THREE.Mesh) {
        (ch.material as THREE.Material).dispose();
      }
    }

    if (!creature || !creature.alive) {
      this.visionConeMesh.visible = false;
      return;
    }

    const rigGroup = this.creatures3d.getRigGroup(creature.id);
    if (rigGroup && showVision) {
      this.visionConeMesh.visible = true;
      this.visionConeMesh.position.set(rigGroup.position.x, rigGroup.position.y + 0.3, rigGroup.position.z);
      this.visionConeMesh.rotation.set(0, -creature.heading, 0);
      const r = Math.max(10, creature.traits.visionPx * 0.45);
      this.visionConeMesh.scale.set(r, 1, r);
    } else {
      this.visionConeMesh.visible = false;
    }

    const brain = creature.brain;
    for (let i = 0; i < brain.foodSpots.length; i++) {
      const s = brain.foodSpots[i];
      const { wx, wy, wz } = worldToThreeCoords(sim.worldMap, s.x, s.y, 8, false);
      const mat = new THREE.MeshBasicMaterial({
        color: s.kind === 'water' ? 0x38bdf8 : 0x4ade80,
        transparent: true,
        opacity: 0.45,
      });
      const beam = new THREE.Mesh(this.beaconGeo, mat);
      beam.position.set(wx, wy, wz);
      this.memoryGroup.add(beam);
    }

    for (let i = 0; i < brain.dangerSpots.length; i++) {
      const d = brain.dangerSpots[i];
      const { wx, wy, wz } = worldToThreeCoords(sim.worldMap, d.x, d.y, 1.2, false);
      const mat = new THREE.MeshBasicMaterial({
        color: 0xf87171,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
      });
      const ring = new THREE.Mesh(this.ringGeo, mat);
      ring.position.set(wx, wy, wz);
      ring.scale.set(14, 1, 14);
      this.memoryGroup.add(ring);
    }
  }

  private render2DOverlay(
    sim: EcosystemSimulation,
    player: Creature | null,
    playerRelations: ReadonlyMap<
      number,
      {
        relation: PlayerTargetRelation;
        inBiteRange: boolean;
        distance: number;
        isTelegraphing: boolean;
        isWounded: boolean;
      }
    >,
    selectedSpeciesId: number | null,
    showSpeciesLabels: boolean,
    dt: number,
  ): void {
    const ctx = this.labelCtx;
    ctx.clearRect(0, 0, this.width, this.height);

    // Play Mode tactical overlay: mark huntable prey, ambush opportunities, predator windup & wounded trails
    if (player && player.alive && playerRelations.size > 0) {
      const markers: Array<{
        id: number;
        relation: PlayerTargetRelation;
        inBiteRange: boolean;
        distance: number;
        isTelegraphing: boolean;
        isWounded: boolean;
      }> = [];
      for (const [id, info] of playerRelations.entries()) {
        markers.push({ id, ...info });
      }
      markers.sort((a, b) => a.distance - b.distance);

      const playerRig = this.creatures3d.getRigGroup(player.id);
      const playerProj = playerRig
        ? this.projectToScreen(playerRig.position.x, playerRig.position.y + 3.2, playerRig.position.z)
        : null;
      const ambushReady =
        player.isHiding || player.sprintTimer > 0 || (player.z > 4 && player.climbingTreeId === null);

      let preyShown = 0;
      let predShown = 0;
      ctx.save();
      ctx.font = '700 10.5px Inter, system-ui, sans-serif';
      ctx.textBaseline = 'middle';

      for (let i = 0; i < markers.length; i++) {
        const mk = markers[i];
        if (mk.relation === 'prey' && preyShown >= 6) continue;
        if (mk.relation === 'predator' && predShown >= 4) continue;
        if (mk.distance > 250) continue;

        const target = sim.getCreatureById(mk.id);
        const rigGroup = target ? this.creatures3d.getRigGroup(mk.id) : undefined;
        if (!target || !target.alive || !rigGroup) continue;

        const proj = this.projectToScreen(rigGroup.position.x, rigGroup.position.y + 4.8, rigGroup.position.z);
        if (!proj) continue;
        if (proj.x < 40 || proj.x > this.width - 40 || proj.y < 36 || proj.y > this.height - 90) continue;

        const stunTag = target.stunTimer > 0 ? ' 💫 Betäubt' : '';

        if (mk.relation === 'prey') {
          preyShown++;
          if (mk.isWounded && !mk.inBiteRange && playerProj) {
            ctx.save();
            ctx.setLineDash([5, 5]);
            ctx.strokeStyle = 'rgba(245, 158, 11, 0.72)';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(playerProj.x, playerProj.y);
            ctx.lineTo(proj.x, proj.y);
            ctx.stroke();
            ctx.restore();
          }

          const tag = mk.inBiteRange
            ? `${ambushReady ? '💥 HINTERHALT [J]' : '⚔ BEUTE [J]'}${stunTag}`
            : mk.isWounded
              ? `🎯 Verwundet · ${Math.round(mk.distance)}m${stunTag}`
              : `🎯 Beute · ${Math.round(mk.distance)}m${stunTag}`;
          const w = ctx.measureText(tag).width + 12;
          const bx = proj.x - w * 0.5;
          const by = proj.y - 24;
          ctx.fillStyle = mk.inBiteRange
            ? ambushReady
              ? 'rgba(249, 115, 22, 0.94)'
              : 'rgba(250, 204, 21, 0.92)'
            : mk.isWounded
              ? 'rgba(120, 53, 15, 0.9)'
              : 'rgba(6, 78, 59, 0.86)';
          ctx.strokeStyle = mk.inBiteRange ? '#fef08a' : mk.isWounded ? '#f59e0b' : '#22c55e';
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.roundRect(bx, by, w, 17, 8);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = mk.inBiteRange && !ambushReady ? '#090d16' : '#ecfdf5';
          ctx.fillText(tag, bx + 6, by + 8.5);

          const hp = clamp(target.energy / Math.max(1, target.traits.maxEnergy), 0, 1);
          ctx.fillStyle = 'rgba(9, 13, 22, 0.72)';
          ctx.fillRect(bx + 6, by + 19, w - 12, 3);
          ctx.fillStyle = mk.isWounded ? '#f59e0b' : '#4ade80';
          ctx.fillRect(bx + 6, by + 19, (w - 12) * hp, 3);
        } else {
          predShown++;
          if (mk.isTelegraphing && playerProj) {
            ctx.save();
            ctx.strokeStyle = Math.sin(this.elapsedSec * 14) > 0 ? '#facc15' : '#ef4444';
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(playerProj.x, playerProj.y);
            ctx.lineTo(proj.x, proj.y);
            ctx.stroke();
            ctx.restore();
          }

          const tag = mk.isTelegraphing
            ? `⚡ ANGRIFF! [K]${stunTag}`
            : `⚠ Jäger · ${Math.round(mk.distance)}m${stunTag}`;
          const w = ctx.measureText(tag).width + 12;
          const bx = proj.x - w * 0.5;
          const by = proj.y - 24;
          ctx.fillStyle = mk.isTelegraphing ? 'rgba(180, 83, 9, 0.95)' : 'rgba(127, 29, 29, 0.88)';
          ctx.strokeStyle = mk.isTelegraphing ? '#facc15' : '#ef4444';
          ctx.lineWidth = mk.isTelegraphing ? 2 : 1.25;
          ctx.beginPath();
          ctx.roundRect(bx, by, w, 17, 8);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#fef2f2';
          ctx.fillText(tag, bx + 6, by + 8.5);
        }
      }
      ctx.restore();
    }

    // Play Mode nearby interactive world landmark tags
    if (player && player.alive) {
      let objShown = 0;
      ctx.save();
      ctx.font = '600 10.5px Inter, system-ui, sans-serif';
      ctx.textBaseline = 'middle';
      const objs = sim.worldObjects.objects;
      for (let i = 0; i < objs.length && objShown < 3; i++) {
        const o = objs[i];
        const dist = Math.hypot(o.x - player.x, o.y - player.y);
        if (dist > 145) continue;
        const { wx, wy, wz } = worldToThreeCoords(sim.worldMap, o.x, o.y, 7.5, false);
        const proj = this.projectToScreen(wx, wy, wz);
        if (!proj || proj.x < 45 || proj.x > this.width - 45 || proj.y < 36 || proj.y > this.height - 90) continue;
        objShown++;
        const nearAction = dist <= 50 ? ' [Q]' : ` · ${Math.round(dist)}m`;
        const text = `${WorldObjectSystem.getIcon(o.kind)} ${WorldObjectSystem.getLabel(o.kind)}${nearAction}`;
        const w = ctx.measureText(text).width + 12;
        const bx = proj.x - w * 0.5;
        const by = proj.y - 12;
        ctx.fillStyle = dist <= 50 ? 'rgba(14, 116, 144, 0.92)' : 'rgba(15, 23, 42, 0.82)';
        ctx.strokeStyle = dist <= 50 ? '#38bdf8' : 'rgba(148, 163, 184, 0.45)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(bx, by, w, 16, 7);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#e0f2fe';
        ctx.fillText(text, bx + 6, by + 8);
      }
      ctx.restore();
    }

    // Floating 3D ability feedback popups
    for (let i = this.floatingLabels.length - 1; i >= 0; i--) {
      const fl = this.floatingLabels[i];
      fl.life += dt;
      if (fl.life >= fl.maxLife) {
        this.floatingLabels.splice(i, 1);
        continue;
      }
      const p = fl.life / fl.maxLife;
      const { wx, wy, wz } = worldToThreeCoords(sim.worldMap, fl.x, fl.y, fl.z + 4 + p * 12, false);
      const screen = this.projectToScreen(wx, wy, wz);
      if (!screen) continue;
      ctx.save();
      ctx.globalAlpha = 1 - p;
      ctx.font = '700 12px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#090d16';
      ctx.fillText(fl.text, screen.x + 1, screen.y + 1);
      ctx.fillStyle = fl.color;
      ctx.fillText(fl.text, screen.x, screen.y);
      ctx.restore();
    }

    if (!showSpeciesLabels) return;

    const active = sim.speciesTracker
      .getActiveSpecies()
      .slice()
      .sort((a, b) => b.population - a.population)
      .slice(0, 8);
    if (active.length === 0) return;

    const placed: Array<{ x: number; y: number; w: number; h: number }> = [];
    ctx.save();
    ctx.font = '600 10.5px Inter, system-ui, sans-serif';
    ctx.textBaseline = 'middle';

    for (let s = 0; s < active.length; s++) {
      const sp = active[s];
      let rep: Creature | null = null;
      let bestScore = -1;
      for (let i = 0; i < sim.creatures.length; i++) {
        const c = sim.creatures[i];
        if (!c.alive || c.speciesId !== sp.id) continue;
        const score = c.traits.radius * 2 + (c.energy / Math.max(1, c.traits.maxEnergy)) * 20;
        if (score > bestScore) {
          bestScore = score;
          rep = c;
        }
      }
      if (!rep) continue;

      const rigGroup = this.creatures3d.getRigGroup(rep.id);
      if (!rigGroup) continue;
      const proj = this.projectToScreen(rigGroup.position.x, rigGroup.position.y + 4.5, rigGroup.position.z);
      if (!proj) continue;

      const label = `${sp.visual.emblem} ${sp.name} (${sp.population})`;
      const textW = ctx.measureText(label).width;
      const boxW = textW + 16;
      const boxH = 18;
      const bx = clamp(proj.x - boxW * 0.5, 344, Math.max(350, this.width - boxW - 296));
      let by = clamp(proj.y - 24, 18, Math.max(24, this.height - 104));

      let overlaps = false;
      for (let tries = 0; tries < 4; tries++) {
        overlaps = false;
        for (let p = 0; p < placed.length; p++) {
          const other = placed[p];
          if (
            bx < other.x + other.w + 4 &&
            bx + boxW + 4 > other.x &&
            by < other.y + other.h + 4 &&
            by + boxH + 4 > other.y
          ) {
            overlaps = true;
            by += boxH + 6;
            break;
          }
        }
        if (!overlaps) break;
      }
      if (overlaps) continue;
      placed.push({ x: bx, y: by, w: boxW, h: boxH });

      const isFocus = selectedSpeciesId === sp.id;
      const primary = speciesPrimaryColor(sp.visual, 0.96, 6);
      const accent = speciesAccentColor(sp.visual, 0.95);

      ctx.strokeStyle = primary;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(proj.x, proj.y);
      ctx.lineTo(bx + boxW * 0.5, by + boxH);
      ctx.stroke();

      ctx.fillStyle = isFocus ? 'rgba(15, 23, 42, 0.92)' : 'rgba(9, 13, 24, 0.8)';
      ctx.strokeStyle = isFocus ? '#facc15' : primary;
      ctx.lineWidth = isFocus ? 1.5 : 1;
      ctx.beginPath();
      ctx.roundRect(bx, by, boxW, boxH, 9);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = primary;
      ctx.beginPath();
      ctx.arc(bx + 7, by + boxH * 0.5, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(bx + 7, by + boxH * 0.5, 1.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f8fafc';
      ctx.fillText(label, bx + 13, by + boxH * 0.5 + 0.5);
    }
    ctx.restore();
  }

  private projectToScreen(wx: number, wy: number, wz: number): { x: number; y: number } | null {
    const v = new THREE.Vector3(wx, wy, wz).project(this.camera);
    if (v.z > 1) return null;
    return {
      x: (v.x * 0.5 + 0.5) * this.width,
      y: (-v.y * 0.5 + 0.5) * this.height,
    };
  }

  pickCreatureAtScreen(clientX: number, clientY: number, sim: EcosystemSimulation): Creature | null {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1,
    );

    this.raycaster.setFromCamera(ndc, this.camera);
    const hits = this.raycaster.intersectObjects(this.creatures3d.hitMeshes, true);
    if (hits.length > 0) {
      const cid = hits[0].object.userData.creatureId as number | undefined;
      if (cid !== undefined) {
        const c = sim.getCreatureById(cid);
        if (c && c.alive) return c;
      }
    }

    // Screen-space proximity fallback for tiny organisms / microbes
    const sx = clientX - rect.left;
    const sy = clientY - rect.top;
    let best: Creature | null = null;
    let bestDistSq = 28 * 28;
    for (let i = 0; i < sim.creatures.length; i++) {
      const c = sim.creatures[i];
      if (!c.alive) continue;
      const rigGroup = this.creatures3d.getRigGroup(c.id);
      if (!rigGroup) continue;
      const proj = this.projectToScreen(rigGroup.position.x, rigGroup.position.y, rigGroup.position.z);
      if (!proj) continue;
      const dSq = (proj.x - sx) ** 2 + (proj.y - sy) ** 2;
      if (dSq < bestDistSq) {
        bestDistSq = dSq;
        best = c;
      }
    }
    return best;
  }

  pickWorldPointAtScreen(
    clientX: number,
    clientY: number,
    sim: EcosystemSimulation,
  ): { x: number; y: number } | null {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1,
    );
    this.raycaster.setFromCamera(ndc, this.camera);

    if (this.terrain3d.terrainMesh) {
      const hits = this.raycaster.intersectObject(this.terrain3d.terrainMesh, false);
      if (hits.length > 0) {
        const pt = hits[0].point;
        return {
          x: clamp(pt.x + sim.width * 0.5, 10, sim.width - 10),
          y: clamp(pt.z + sim.height * 0.5, 10, sim.height - 10),
        };
      }
    }

    const fallback = new THREE.Vector3();
    if (this.raycaster.ray.intersectPlane(this.groundPlane, fallback)) {
      return {
        x: clamp(fallback.x + sim.width * 0.5, 10, sim.width - 10),
        y: clamp(fallback.z + sim.height * 0.5, 10, sim.height - 10),
      };
    }
    return null;
  }

  dispose(): void {
    this.terrain3d.dispose();
    this.worldObjects3d.dispose();
    this.flora3d.dispose();
    this.creatures3d.dispose();
    this.ringGeo.dispose();
    this.beaconGeo.dispose();
    (this.visionConeMesh.geometry as THREE.BufferGeometry).dispose();
    (this.visionConeMesh.material as THREE.Material).dispose();
    this.renderer.dispose();
  }
}
