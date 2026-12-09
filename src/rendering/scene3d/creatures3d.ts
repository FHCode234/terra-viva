import * as THREE from 'three';
import { worldToThreeCoords } from '../../simulation/height3d.ts';
import type { BodyPlan, Creature, PlayerTargetRelation, SpeciesVisualStyle } from '../../simulation/types.ts';
import type { WorldMap } from '../../simulation/worldMap.ts';

interface CreatureRig {
  group: THREE.Group;
  bodyGroup: THREE.Group;
  bodyPlan: BodyPlan;
  speciesId: number;
  limbs: THREE.Object3D[];
  wings: THREE.Object3D[];
  tail: THREE.Object3D | null;
  primaryMat: THREE.MeshStandardMaterial;
  accentMat: THREE.MeshStandardMaterial;
  carriedMesh: THREE.Mesh;
  selectRing: THREE.Mesh;
  hideRing: THREE.Mesh;
  relationRing: THREE.Mesh;
}

const SPHERE_GEO = new THREE.SphereGeometry(1, 12, 9);
const BOX_GEO = new THREE.BoxGeometry(1, 1, 1);
const CONE_GEO = new THREE.ConeGeometry(0.65, 1.4, 7);
const RING_GEO = new THREE.RingGeometry(1.15, 1.42, 24);
RING_GEO.rotateX(-Math.PI / 2);

function hslColor(hueDeg: number, satPct: number, lightPct: number): THREE.Color {
  return new THREE.Color().setHSL(((hueDeg % 360) + 360) % 360 / 360, satPct / 100, lightPct / 100);
}

function makePart(
  geo: THREE.BufferGeometry,
  mat: THREE.Material,
  sx: number,
  sy: number,
  sz: number,
  px = 0,
  py = 0,
  pz = 0,
): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat);
  m.scale.set(sx, sy, sz);
  m.position.set(px, py, pz);
  return m;
}

export class Creature3DPool {
  readonly group = new THREE.Group();
  readonly hitMeshes: THREE.Object3D[] = [];
  private rigs = new Map<number, CreatureRig>();

  private eyeWhiteMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
  private eyePupilMat = new THREE.MeshBasicMaterial({ color: 0x090d16 });
  private carryGeo = new THREE.SphereGeometry(0.42, 7, 5);
  private selectMat = new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide });
  private hideMat = new THREE.MeshBasicMaterial({
    color: 0xa3e635,
    transparent: true,
    opacity: 0.45,
    side: THREE.DoubleSide,
  });

  constructor(scene: THREE.Scene) {
    scene.add(this.group);
  }

  getRigGroup(creatureId: number): THREE.Group | undefined {
    return this.rigs.get(creatureId)?.group;
  }

  sync(
    creatures: readonly Creature[],
    worldMap: WorldMap,
    selectedCreatureId: number | null,
    selectedSpeciesId: number | null,
    playerCreatureId: number | null,
    elapsedSec: number,
    playerRelations?: ReadonlyMap<
      number,
      {
        relation: PlayerTargetRelation;
        inBiteRange: boolean;
        isTelegraphing?: boolean;
        isWounded?: boolean;
      }
    >,
  ): void {
    const aliveIds = new Set<number>();
    this.hitMeshes.length = 0;

    for (let i = 0; i < creatures.length; i++) {
      const c = creatures[i];
      if (!c.alive) continue;
      aliveIds.add(c.id);

      let rig = this.rigs.get(c.id);
      if (!rig || rig.bodyPlan !== c.bodyPlan || rig.speciesId !== c.speciesId) {
        if (rig) this.disposeRig(c.id, rig);
        rig = this.buildRig(c);
        this.rigs.set(c.id, rig);
        this.group.add(rig.group);
      }

      this.hitMeshes.push(rig.bodyGroup);

      // Map 2D position + 3D altitude offset cleanly into Three.js coordinates
      const isSwimmer =
        c.bodyPlan === 'microbe' ||
        c.bodyPlan === 'fish' ||
        (c.bodyPlan === 'amphibian' && worldMap.isWaterBiome(c.biome));
      const radiusLift = c.climbingTreeId !== null ? 1.0 : Math.max(0.7, c.traits.radius * 0.25);
      const { wx, wy, wz } = worldToThreeCoords(worldMap, c.x, c.y, c.z + radiusLift, isSwimmer);

      rig.group.position.set(wx, wy, wz);
      // c.heading in 2D canvas: 0 = +X, PI/2 = +Y (+Z in Three). Rotation around Y maps +X toward +Z when rotY = -heading!
      rig.group.rotation.set(0, -c.heading, 0);

      // Juvenile-to-adult growth & hiding crouch
      const maturityScale = (0.64 + 0.36 * c.maturity) * Math.max(0.45, c.traits.radius * 0.22);
      const hideFlatten = c.isHiding ? 0.62 : 1.0;
      rig.bodyGroup.scale.set(
        maturityScale * c.speciesStyle.bodyAspect,
        maturityScale * hideFlatten,
        maturityScale,
      );

      // Tilt upward gently while climbing tree trunk/canopy
      rig.bodyGroup.rotation.z = c.climbingTreeId !== null ? 0.35 : 0;

      // Emissive visual feedback (hurt flash, stun, evade shield, hibernation, hiding dim)
      if (c.hurtFlash > 0) {
        rig.primaryMat.emissive.setHex(0xef4444);
        rig.primaryMat.emissiveIntensity = 0.75;
      } else if (c.stunTimer > 0) {
        rig.primaryMat.emissive.setHex(0xfacc15);
        rig.primaryMat.emissiveIntensity = 0.65;
      } else if (c.evadeTimer > 0) {
        rig.primaryMat.emissive.setHex(0x38bdf8);
        rig.primaryMat.emissiveIntensity = 0.55;
      } else if (c.isHibernating) {
        rig.primaryMat.emissive.setHex(0x38bdf8);
        rig.primaryMat.emissiveIntensity = 0.25;
      } else {
        rig.primaryMat.emissive.copy(rig.primaryMat.color);
        rig.primaryMat.emissiveIntensity = c.bodyPlan === 'microbe' ? 0.65 : c.isHiding ? 0.08 : 0.2;
      }
      rig.primaryMat.opacity = c.isHiding ? 0.66 : c.bodyPlan === 'microbe' ? 0.85 : 1.0;

      // Carried object mesh at front mouth/hands
      if (c.carriedItem) {
        rig.carriedMesh.visible = true;
        const m = rig.carriedMesh.material as THREE.MeshBasicMaterial;
        m.color.setHex(
          c.carriedItem.kind === 'fruit'
            ? 0xf97316
            : c.carriedItem.kind === 'berries'
              ? 0xd946ef
              : c.carriedItem.kind === 'carrion'
                ? 0xdc2626
                : c.carriedItem.kind === 'nectar'
                  ? 0xfde047
                  : c.carriedItem.kind === 'stone'
                    ? 0x94a3b8
                    : c.carriedItem.kind === 'stick'
                      ? 0xa16207
                      : 0x84cc16,
        );
      } else {
        rig.carriedMesh.visible = false;
      }

      // Locomotion animations (wings flap, legs stride, tails wave)
      const speedMag = Math.hypot(c.vx, c.vy);
      const gaitFreq = 4.5 + Math.min(12, speedMag * 0.14);
      const phase = elapsedSec * gaitFreq + c.swimPhase;

      for (let w = 0; w < rig.wings.length; w++) {
        const wing = rig.wings[w];
        const sign = w === 0 ? 1 : -1;
        const airborneBoost = c.z > 2 ? 0.65 : 0.15;
        wing.rotation.x = Math.sin(elapsedSec * 12 + c.id) * airborneBoost * sign;
      }

      for (let l = 0; l < rig.limbs.length; l++) {
        const limb = rig.limbs[l];
        const alt = l % 2 === 0 ? 1 : -1;
        limb.rotation.z = c.isHibernating || speedMag < 2 ? 0 : Math.sin(phase) * 0.45 * alt;
      }

      if (rig.tail) {
        rig.tail.rotation.y = Math.sin(phase) * (c.bodyPlan === 'fish' ? 0.48 : 0.25);
      }

      // Selection / Player / Species Kin / Evade Halo
      const isPlayer = playerCreatureId === c.id;
      const isSelected = selectedCreatureId === c.id;
      const isKin = selectedSpeciesId !== null && c.speciesId === selectedSpeciesId;
      if (isPlayer || isSelected || isKin) {
        rig.selectRing.visible = true;
        const ringMat = rig.selectRing.material as THREE.MeshBasicMaterial;
        ringMat.color.setHex(
          isPlayer && c.evadeTimer > 0
            ? 0x38bdf8
            : isPlayer
              ? 0x2dd4bf
              : isSelected
                ? 0xfacc15
                : 0x38bdf8,
        );
        const s =
          Math.max(1.5, c.traits.radius * 0.55) *
          (isPlayer && c.evadeTimer > 0 ? 1.45 : isPlayer || isSelected ? 1.2 : 0.95);
        rig.selectRing.scale.set(s, 1, s);
      } else {
        rig.selectRing.visible = false;
      }

      // Huntable prey / dangerous predator tactical halo in Play Mode
      const rel = playerRelations?.get(c.id);
      if (rel && rel.relation !== 'neutral') {
        rig.relationRing.visible = true;
        const relMat = rig.relationRing.material as THREE.MeshBasicMaterial;
        if (rel.relation === 'prey') {
          relMat.color.setHex(
            rel.inBiteRange ? 0xfacc15 : rel.isWounded ? 0xf59e0b : 0x22c55e,
          );
        } else if (rel.isTelegraphing) {
          relMat.color.setHex(Math.sin(elapsedSec * 14) > 0 ? 0xfacc15 : 0xef4444);
        } else {
          relMat.color.setHex(0xef4444);
        }
        const pulse =
          1.0 +
          Math.sin(elapsedSec * (rel.isTelegraphing ? 14 : rel.inBiteRange ? 9 : 4.5) + c.id) * 0.14;
        const rs = Math.max(2.1, c.traits.radius * 0.72) * (rel.isTelegraphing ? 1.35 : 1.0) * pulse;
        rig.relationRing.scale.set(rs, 1, rs);
      } else {
        rig.relationRing.visible = false;
      }

      rig.hideRing.visible = c.isHiding;
      if (c.isHiding) {
        const s = Math.max(1.5, c.traits.radius * 0.65);
        rig.hideRing.scale.set(s, 1, s);
      }
    }

    // Dispose dead creature rigs cleanly
    for (const [id, rig] of this.rigs.entries()) {
      if (!aliveIds.has(id)) {
        this.disposeRig(id, rig);
      }
    }
  }

  private buildRig(c: Creature): CreatureRig {
    const st: SpeciesVisualStyle = c.speciesStyle;
    const primaryMat = new THREE.MeshStandardMaterial({
      color: hslColor(st.primaryHue, st.saturation, st.lightness),
      roughness: c.bodyPlan === 'microbe' ? 0.22 : 0.58,
      metalness: c.bodyPlan === 'insect' ? 0.22 : 0.06,
      transparent: true,
      opacity: c.bodyPlan === 'microbe' ? 0.85 : 1.0,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: hslColor(st.accentHue, Math.min(96, st.saturation + 10), Math.min(82, st.lightness + 10)),
      emissive: hslColor(st.accentHue, st.saturation, 35),
      emissiveIntensity: 0.25,
      roughness: 0.45,
    });

    const root = new THREE.Group();
    const bodyGroup = new THREE.Group();
    bodyGroup.userData.creatureId = c.id;
    root.add(bodyGroup);

    const limbs: THREE.Object3D[] = [];
    const wings: THREE.Object3D[] = [];
    let tail: THREE.Object3D | null = null;

    if (c.bodyPlan === 'microbe') {
      bodyGroup.add(makePart(SPHERE_GEO, primaryMat, 1.15, 0.9, 1.0));
      bodyGroup.add(makePart(SPHERE_GEO, accentMat, 0.45, 0.45, 0.45, 0.15, 0.1, 0));
      const flagellum = makePart(CONE_GEO, accentMat, 0.22, 1.2, 0.22, -1.2, 0, 0);
      flagellum.rotation.z = Math.PI * 0.5;
      bodyGroup.add(flagellum);
      tail = flagellum;
    } else if (c.bodyPlan === 'fish') {
      bodyGroup.add(makePart(SPHERE_GEO, primaryMat, 1.5, 0.72, 0.62));
      bodyGroup.add(makePart(BOX_GEO, accentMat, 1.1, 0.18, 0.72, 0, 0.22, 0));
      // Dorsal fin
      const dorsal = makePart(CONE_GEO, accentMat, 0.35, 0.75, 0.14, -0.1, 0.68, 0);
      dorsal.rotation.z = 0.35;
      bodyGroup.add(dorsal);
      // Tail fin
      const tGroup = new THREE.Group();
      tGroup.position.set(-1.35, 0, 0);
      const tailFin = makePart(CONE_GEO, accentMat, 0.15, 1.0, 0.9, -0.45, 0, 0);
      tailFin.rotation.z = -Math.PI * 0.5;
      tGroup.add(tailFin);
      bodyGroup.add(tGroup);
      tail = tGroup;
      this.addEyes(bodyGroup, 0.95, 0.22, 0.36);
    } else if (c.bodyPlan === 'insect') {
      // Head, thorax, abdomen
      bodyGroup.add(makePart(SPHERE_GEO, accentMat, 0.48, 0.42, 0.44, 0.95, 0.05, 0));
      bodyGroup.add(makePart(SPHERE_GEO, primaryMat, 0.65, 0.48, 0.55, 0.1, 0, 0));
      bodyGroup.add(makePart(SPHERE_GEO, primaryMat, 0.9, 0.52, 0.6, -0.95, 0, 0));
      bodyGroup.add(makePart(BOX_GEO, accentMat, 0.6, 0.56, 0.18, -0.95, 0.05, 0));
      for (let side of [-1, 1]) {
        for (const lx of [-0.35, 0.1, 0.5]) {
          const leg = makePart(BOX_GEO, accentMat, 0.12, 0.55, 0.12, lx, -0.32, side * 0.58);
          bodyGroup.add(leg);
          limbs.push(leg);
        }
        if (c.genome.wings >= 0.34) {
          const wingPivot = new THREE.Group();
          wingPivot.position.set(0.2, 0.42, side * 0.3);
          const wingBlade = makePart(BOX_GEO, accentMat, 0.85, 0.06, 1.35, -0.1, 0, side * 0.65);
          wingPivot.add(wingBlade);
          bodyGroup.add(wingPivot);
          wings.push(wingPivot);
        }
      }
      this.addEyes(bodyGroup, 1.25, 0.16, 0.28);
    } else if (c.bodyPlan === 'flier') {
      bodyGroup.add(makePart(SPHERE_GEO, primaryMat, 1.3, 0.65, 0.65));
      bodyGroup.add(makePart(SPHERE_GEO, primaryMat, 0.5, 0.45, 0.42, 1.1, 0.35, 0));
      const beak = makePart(CONE_GEO, accentMat, 0.24, 0.65, 0.24, 1.65, 0.32, 0);
      beak.rotation.z = -Math.PI * 0.5;
      bodyGroup.add(beak);
      for (const side of [-1, 1]) {
        const wPivot = new THREE.Group();
        wPivot.position.set(0.15, 0.25, side * 0.48);
        const wMesh = makePart(BOX_GEO, accentMat, 0.9, 0.09, 1.9, -0.05, 0, side * 0.95);
        wPivot.add(wMesh);
        bodyGroup.add(wPivot);
        wings.push(wPivot);
      }
      const tailFan = makePart(BOX_GEO, accentMat, 0.95, 0.08, 0.95, -1.4, 0.1, 0);
      bodyGroup.add(tailFan);
      tail = tailFan;
      this.addEyes(bodyGroup, 1.28, 0.44, 0.25);
    } else {
      // Amphibian & Land Vertebrate quadruped rig
      const low = c.bodyPlan === 'amphibian';
      bodyGroup.add(makePart(SPHERE_GEO, primaryMat, 1.35, low ? 0.56 : 0.78, 0.82));
      bodyGroup.add(makePart(SPHERE_GEO, primaryMat, 0.64, 0.55, 0.58, 1.28, low ? 0.18 : 0.42, 0));
      bodyGroup.add(makePart(BOX_GEO, accentMat, 1.15, 0.22, 0.45, 0, low ? 0.34 : 0.52, 0));
      if (c.genome.armor >= 0.36) {
        bodyGroup.add(makePart(SPHERE_GEO, accentMat, 1.05, 0.5, 0.92, -0.05, 0.42, 0));
      }
      if (c.genome.horns >= 0.36) {
        for (const side of [-1, 1]) {
          const horn = makePart(CONE_GEO, accentMat, 0.16, 0.72, 0.16, 1.35, 0.9, side * 0.28);
          horn.rotation.z = -0.35;
          bodyGroup.add(horn);
        }
      }
      if (st.crestStyle > 0) {
        bodyGroup.add(makePart(CONE_GEO, accentMat, 0.24, 0.52, 0.24, 1.0, 0.85, 0));
      }
      for (const lx of [-0.72, 0.72]) {
        for (const side of [-1, 1]) {
          const leg = makePart(BOX_GEO, primaryMat, 0.28, low ? 0.45 : 0.78, 0.28, lx, -0.48, side * 0.62);
          bodyGroup.add(leg);
          limbs.push(leg);
        }
      }
      const tGroup = new THREE.Group();
      tGroup.position.set(-1.18, 0.05, 0);
      const tMesh = makePart(CONE_GEO, accentMat, 0.28, st.tailStyle === 2 ? 1.35 : 0.95, 0.28, -0.55, 0, 0);
      tMesh.rotation.z = Math.PI * 0.45;
      tGroup.add(tMesh);
      bodyGroup.add(tGroup);
      tail = tGroup;
      this.addEyes(bodyGroup, 1.56, low ? 0.34 : 0.56, 0.3);
    }

    // Tag all sub-meshes inside bodyGroup with creatureId for instant 3D raycasting
    bodyGroup.traverse((obj) => {
      obj.userData.creatureId = c.id;
    });

    const carriedMat = new THREE.MeshBasicMaterial({ color: 0xf97316 });
    const carriedMesh = new THREE.Mesh(this.carryGeo, carriedMat);
    carriedMesh.position.set(1.75, 0.25, 0);
    carriedMesh.visible = false;
    bodyGroup.add(carriedMesh);

    const selectRing = new THREE.Mesh(RING_GEO, this.selectMat.clone());
    selectRing.position.y = -0.4;
    selectRing.visible = false;
    root.add(selectRing);

    const hideRing = new THREE.Mesh(RING_GEO, this.hideMat);
    hideRing.position.y = -0.36;
    hideRing.visible = false;
    root.add(hideRing);

    const relationRing = new THREE.Mesh(
      RING_GEO,
      new THREE.MeshBasicMaterial({
        color: 0x22c55e,
        transparent: true,
        opacity: 0.92,
        side: THREE.DoubleSide,
      }),
    );
    relationRing.position.y = -0.32;
    relationRing.visible = false;
    root.add(relationRing);

    return {
      group: root,
      bodyGroup,
      bodyPlan: c.bodyPlan,
      speciesId: c.speciesId,
      limbs,
      wings,
      tail,
      primaryMat,
      accentMat,
      carriedMesh,
      selectRing,
      hideRing,
      relationRing,
    };
  }

  private addEyes(parent: THREE.Group, x: number, y: number, zSpread: number): void {
    for (const side of [-1, 1]) {
      parent.add(makePart(SPHERE_GEO, this.eyeWhiteMat, 0.14, 0.14, 0.14, x, y, side * zSpread));
      parent.add(makePart(SPHERE_GEO, this.eyePupilMat, 0.08, 0.08, 0.08, x + 0.08, y, side * zSpread));
    }
  }

  private disposeRig(id: number, rig: CreatureRig): void {
    this.group.remove(rig.group);
    rig.primaryMat.dispose();
    rig.accentMat.dispose();
    (rig.carriedMesh.material as THREE.Material).dispose();
    (rig.selectRing.material as THREE.Material).dispose();
    (rig.relationRing.material as THREE.Material).dispose();
    this.rigs.delete(id);
  }

  dispose(): void {
    for (const [id, rig] of this.rigs.entries()) {
      this.disposeRig(id, rig);
    }
    this.eyeWhiteMat.dispose();
    this.eyePupilMat.dispose();
    this.carryGeo.dispose();
    this.selectMat.dispose();
    this.hideMat.dispose();
  }
}
