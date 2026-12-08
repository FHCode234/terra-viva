import * as THREE from 'three';
import type { EcosystemSimulation } from '../../simulation/ecosystem.ts';
import { sampleTerrainY } from '../../simulation/height3d.ts';
import type { WorldInteractable } from '../../simulation/types.ts';

interface ObjectVisualEntry {
  group: THREE.Group;
  kind: WorldInteractable['kind'];
  accentMeshes: THREE.Mesh[];
}

const CAVE_ROCK_GEO = new THREE.DodecahedronGeometry(1, 0);
const CAVE_ARCH_GEO = new THREE.CylinderGeometry(0.55, 0.72, 1.0, 7);
const GROVE_BUSH_GEO = new THREE.DodecahedronGeometry(1, 0);
const BERRY_GEO = new THREE.SphereGeometry(0.28, 7, 6);
const LOG_GEO = new THREE.CylinderGeometry(0.38, 0.44, 1.9, 8);
LOG_GEO.rotateZ(Math.PI * 0.5);
const SPRING_RIM_GEO = new THREE.CylinderGeometry(1.0, 1.15, 0.25, 14);
const SPRING_POOL_GEO = new THREE.CylinderGeometry(0.76, 0.76, 0.28, 14);
const STONE_GEO = new THREE.DodecahedronGeometry(0.45, 0);
const INTERACT_RING_GEO = new THREE.RingGeometry(1.15, 1.38, 28);
INTERACT_RING_GEO.rotateX(-Math.PI / 2);

export class WorldObjects3D {
  readonly group = new THREE.Group();

  private visuals = new Map<number, ObjectVisualEntry>();
  private interactRing: THREE.Mesh;
  private rockMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.9, flatShading: true });
  private caveVoidMat = new THREE.MeshBasicMaterial({ color: 0x090d16 });
  private groveLeafMat = new THREE.MeshStandardMaterial({ color: 0x228b3b, roughness: 0.85, flatShading: true });
  private berryMat = new THREE.MeshBasicMaterial({ color: 0xe879f9 });
  private logWoodMat = new THREE.MeshStandardMaterial({ color: 0x784828, roughness: 0.92, flatShading: true });
  private mossMat = new THREE.MeshStandardMaterial({ color: 0x4d7c0f, roughness: 0.88, flatShading: true });
  private springRimMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.85, flatShading: true });
  private springWaterMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.86,
  });
  private stoneMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.72, flatShading: true });

  constructor(scene: THREE.Scene) {
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.88,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.interactRing = new THREE.Mesh(INTERACT_RING_GEO, ringMat);
    this.interactRing.visible = false;
    this.group.add(this.interactRing);
    scene.add(this.group);
  }

  update(sim: EcosystemSimulation, elapsedSec: number): void {
    const wm = sim.worldMap;
    const halfW = wm.width * 0.5;
    const halfH = wm.height * 0.5;
    const objects = sim.worldObjects.objects;
    const seen = new Set<number>();

    const player = sim.playerController.getControlledCreature(sim);
    let nearestToPlayer: WorldInteractable | null = null;
    let nearestDistSq = 54 * 54;

    for (let i = 0; i < objects.length; i++) {
      const obj = objects[i];
      seen.add(obj.id);

      let entry = this.visuals.get(obj.id);
      if (!entry || entry.kind !== obj.kind) {
        if (entry) this.removeEntry(obj.id, entry);
        entry = this.createEntry(obj);
        this.visuals.set(obj.id, entry);
        this.group.add(entry.group);
      }

      const groundY = sampleTerrainY(wm, obj.x, obj.y);
      entry.group.position.set(obj.x - halfW, groundY, obj.y - halfH);

      // Show charge/readiness visually on berry groves, fallen logs & springs
      if (obj.kind === 'berry_grove' || obj.kind === 'tool_stones') {
        const ratio = obj.maxCharges > 0 ? obj.charges / obj.maxCharges : 1;
        for (let m = 0; m < entry.accentMeshes.length; m++) {
          const am = entry.accentMeshes[m];
          am.visible = obj.charges > 0;
          const sc = 0.5 + ratio * 0.65;
          am.scale.set(sc, sc, sc);
        }
      } else if (obj.kind === 'mineral_spring') {
        const pulse = obj.cooldownSec <= 0 ? 1 + Math.sin(elapsedSec * 3.2 + obj.id) * 0.08 : 0.86;
        for (let m = 0; m < entry.accentMeshes.length; m++) {
          entry.accentMeshes[m].scale.set(pulse, 1, pulse);
        }
      }

      if (player && player.alive) {
        const dSq = (obj.x - player.x) ** 2 + (obj.y - player.y) ** 2;
        if (dSq < nearestDistSq) {
          nearestDistSq = dSq;
          nearestToPlayer = obj;
        }
      }
    }

    for (const [id, entry] of this.visuals.entries()) {
      if (!seen.has(id)) {
        this.removeEntry(id, entry);
      }
    }

    if (nearestToPlayer) {
      const groundY = sampleTerrainY(wm, nearestToPlayer.x, nearestToPlayer.y);
      this.interactRing.visible = true;
      this.interactRing.position.set(nearestToPlayer.x - halfW, groundY + 0.65, nearestToPlayer.y - halfH);
      const rScale = Math.max(5.5, nearestToPlayer.radius * 0.72) * (1 + Math.sin(elapsedSec * 5) * 0.07);
      this.interactRing.scale.set(rScale, 1, rScale);
    } else {
      this.interactRing.visible = false;
    }
  }

  private createEntry(obj: WorldInteractable): ObjectVisualEntry {
    const g = new THREE.Group();
    const accentMeshes: THREE.Mesh[] = [];
    const baseScale = Math.max(4.5, obj.radius * 0.45);

    if (obj.kind === 'shelter_cave') {
      const dome = new THREE.Mesh(CAVE_ROCK_GEO, this.rockMat);
      dome.scale.set(baseScale * 1.4, baseScale * 1.05, baseScale * 1.25);
      dome.position.y = baseScale * 0.45;
      const sideRock = new THREE.Mesh(CAVE_ROCK_GEO, this.rockMat);
      sideRock.scale.set(baseScale * 0.85, baseScale * 0.75, baseScale * 0.85);
      sideRock.position.set(-baseScale * 0.9, baseScale * 0.3, baseScale * 0.35);
      const voidEntrance = new THREE.Mesh(CAVE_ARCH_GEO, this.caveVoidMat);
      voidEntrance.scale.set(baseScale * 0.82, baseScale * 0.95, baseScale * 0.75);
      voidEntrance.position.set(baseScale * 0.45, baseScale * 0.35, baseScale * 0.55);
      g.add(dome, sideRock, voidEntrance);
    } else if (obj.kind === 'berry_grove') {
      const foliage = new THREE.Mesh(GROVE_BUSH_GEO, this.groveLeafMat);
      foliage.scale.set(baseScale * 1.15, baseScale * 0.95, baseScale * 1.15);
      foliage.position.y = baseScale * 0.6;
      g.add(foliage);
      for (let k = 0; k < 5; k++) {
        const ang = (k / 5) * Math.PI * 2;
        const b = new THREE.Mesh(BERRY_GEO, this.berryMat);
        b.position.set(
          Math.cos(ang) * baseScale * 0.8,
          baseScale * (0.68 + (k % 2) * 0.32),
          Math.sin(ang) * baseScale * 0.8,
        );
        g.add(b);
        accentMeshes.push(b);
      }
    } else if (obj.kind === 'fallen_log') {
      const trunk = new THREE.Mesh(LOG_GEO, this.logWoodMat);
      trunk.scale.set(baseScale * 1.0, baseScale * 0.85, baseScale * 0.85);
      trunk.position.y = baseScale * 0.28;
      trunk.rotation.y = (obj.id * 1.37) % Math.PI;
      const moss = new THREE.Mesh(GROVE_BUSH_GEO, this.mossMat);
      moss.scale.set(baseScale * 0.65, baseScale * 0.4, baseScale * 0.55);
      moss.position.set(0, baseScale * 0.65, 0);
      g.add(trunk, moss);
    } else if (obj.kind === 'mineral_spring') {
      const rim = new THREE.Mesh(SPRING_RIM_GEO, this.springRimMat);
      rim.scale.set(baseScale * 1.25, baseScale * 0.9, baseScale * 1.25);
      rim.position.y = 0.25;
      const pool = new THREE.Mesh(SPRING_POOL_GEO, this.springWaterMat);
      pool.scale.set(baseScale * 1.15, baseScale * 0.9, baseScale * 1.15);
      pool.position.y = 0.45;
      g.add(rim, pool);
      accentMeshes.push(pool);
    } else {
      for (let k = 0; k < 3; k++) {
        const ang = (k / 3) * Math.PI * 2;
        const st = new THREE.Mesh(STONE_GEO, this.stoneMat);
        st.scale.set(baseScale * (0.55 + k * 0.14), baseScale * (0.45 + k * 0.1), baseScale * 0.55);
        st.position.set(Math.cos(ang) * baseScale * 0.48, baseScale * 0.32, Math.sin(ang) * baseScale * 0.48);
        g.add(st);
        if (k === 0) accentMeshes.push(st);
      }
    }

    return { group: g, kind: obj.kind, accentMeshes };
  }

  private removeEntry(id: number, entry: ObjectVisualEntry): void {
    this.group.remove(entry.group);
    this.visuals.delete(id);
  }

  dispose(): void {
    this.visuals.clear();
    CAVE_ROCK_GEO.dispose();
    CAVE_ARCH_GEO.dispose();
    GROVE_BUSH_GEO.dispose();
    BERRY_GEO.dispose();
    LOG_GEO.dispose();
    SPRING_RIM_GEO.dispose();
    SPRING_POOL_GEO.dispose();
    STONE_GEO.dispose();
    INTERACT_RING_GEO.dispose();
    this.rockMat.dispose();
    this.caveVoidMat.dispose();
    this.groveLeafMat.dispose();
    this.berryMat.dispose();
    this.logWoodMat.dispose();
    this.mossMat.dispose();
    this.springRimMat.dispose();
    this.springWaterMat.dispose();
    this.stoneMat.dispose();
    (this.interactRing.material as THREE.Material).dispose();
  }
}
