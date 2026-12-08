import * as THREE from 'three';
import type { EcosystemSimulation } from '../../simulation/ecosystem.ts';
import { SEA_LEVEL_Y, sampleTerrainY, treeCanopyHeight } from '../../simulation/height3d.ts';

const MAX_TREES = 280;
const MAX_BUSHES = 240;
const MAX_REEDS = 180;
const MAX_CACTI = 120;
const MAX_KELP = 180;
const MAX_NESTS = 100;
const MAX_EGGS = 160;
const MAX_DUNGS = 240;
const MAX_FOODS = 1800;

export class Flora3D {
  readonly group = new THREE.Group();

  private treeTrunks: THREE.InstancedMesh;
  private treeCanopiesLow: THREE.InstancedMesh;
  private treeCanopiesTop: THREE.InstancedMesh;
  private bushes: THREE.InstancedMesh;
  private reeds: THREE.InstancedMesh;
  private cacti: THREE.InstancedMesh;
  private kelp: THREE.InstancedMesh;
  private nests: THREE.InstancedMesh;
  private eggs: THREE.InstancedMesh;
  private dungs: THREE.InstancedMesh;
  private foods: THREE.InstancedMesh;

  private dummy = new THREE.Object3D();
  private tmpColor = new THREE.Color();

  constructor(scene: THREE.Scene) {
    this.treeTrunks = this.makeInstanced(
      new THREE.CylinderGeometry(0.9, 1.7, 1, 7),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92 }),
      MAX_TREES,
    );
    this.treeCanopiesLow = this.makeInstanced(
      new THREE.DodecahedronGeometry(1, 0),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, flatShading: true }),
      MAX_TREES,
    );
    this.treeCanopiesTop = this.makeInstanced(
      new THREE.DodecahedronGeometry(0.76, 0),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, flatShading: true }),
      MAX_TREES,
    );
    this.bushes = this.makeInstanced(
      new THREE.DodecahedronGeometry(1, 0),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.86, flatShading: true }),
      MAX_BUSHES,
    );
    this.reeds = this.makeInstanced(
      new THREE.CylinderGeometry(0.2, 0.35, 1, 5),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.82 }),
      MAX_REEDS,
    );
    this.cacti = this.makeInstanced(
      new THREE.CapsuleGeometry(0.85, 1.2, 4, 6),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 }),
      MAX_CACTI,
    );
    this.kelp = this.makeInstanced(
      new THREE.CylinderGeometry(0.3, 0.55, 1, 5),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0x052e23,
        emissiveIntensity: 0.35,
        roughness: 0.7,
      }),
      MAX_KELP,
    );
    this.nests = this.makeInstanced(
      new THREE.TorusGeometry(1, 0.36, 6, 12),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.94 }),
      MAX_NESTS,
    );
    this.eggs = this.makeInstanced(
      new THREE.SphereGeometry(1, 8, 6),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45 }),
      MAX_EGGS,
    );
    this.dungs = this.makeInstanced(
      new THREE.DodecahedronGeometry(1, 0),
      new THREE.MeshStandardMaterial({ color: 0x6b4728, roughness: 0.95 }),
      MAX_DUNGS,
    );
    this.foods = this.makeInstanced(
      new THREE.SphereGeometry(1, 7, 6),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0x111111,
        emissiveIntensity: 0.45,
        roughness: 0.45,
      }),
      MAX_FOODS,
    );

    this.group.add(
      this.treeTrunks,
      this.treeCanopiesLow,
      this.treeCanopiesTop,
      this.bushes,
      this.reeds,
      this.cacti,
      this.kelp,
      this.nests,
      this.eggs,
      this.dungs,
      this.foods,
    );
    scene.add(this.group);
  }

  private makeInstanced(
    geom: THREE.BufferGeometry,
    mat: THREE.Material,
    maxCount: number,
  ): THREE.InstancedMesh {
    const mesh = new THREE.InstancedMesh(geom, mat, maxCount);
    mesh.frustumCulled = false;
    mesh.count = 0;
    mesh.setColorAt(0, new THREE.Color(0xffffff));
    return mesh;
  }

  update(sim: EcosystemSimulation, elapsedSec: number): void {
    const wm = sim.worldMap;
    const halfW = wm.width * 0.5;
    const halfH = wm.height * 0.5;
    const season = sim.seasonController.state;

    let tIdx = 0;
    let bIdx = 0;
    let rIdx = 0;
    let cIdx = 0;
    let kIdx = 0;

    const plants = sim.floraSystem.plants;
    for (let i = 0; i < plants.length; i++) {
      const p = plants[i];
      const wx = p.x - halfW;
      const wz = p.y - halfH;
      const groundY = sampleTerrainY(wm, p.x, p.y);

      if (p.kind === 'tree' && tIdx < MAX_TREES) {
        const canopyH = treeCanopyHeight(p);
        const trunkH = Math.max(3, canopyH * 0.85);
        const radius = Math.max(2.2, p.maxRadius * (0.35 + p.growth * 0.65));

        this.dummy.position.set(wx, groundY + trunkH * 0.5, wz);
        this.dummy.rotation.set(0, p.id * 0.7, 0);
        this.dummy.scale.set(0.65 + p.growth * 0.7, trunkH, 0.65 + p.growth * 0.7);
        this.dummy.updateMatrix();
        this.treeTrunks.setMatrixAt(tIdx, this.dummy.matrix);
        this.treeTrunks.setColorAt(tIdx, this.tmpColor.setHex(p.stage === 'dying' ? 0x5c4b42 : 0x6f4b2f));

        // Canopy foliage
        const canopyScale = p.stage === 'dying' ? radius * 0.45 : radius * (0.72 + p.foliageDensity * 0.35);
        this.dummy.position.set(wx, groundY + canopyH, wz);
        this.dummy.scale.set(canopyScale, canopyScale * 0.76, canopyScale);
        this.dummy.updateMatrix();
        this.treeCanopiesLow.setMatrixAt(tIdx, this.dummy.matrix);

        this.dummy.position.set(wx + canopyScale * 0.14, groundY + canopyH + canopyScale * 0.52, wz - canopyScale * 0.1);
        this.dummy.scale.set(canopyScale * 0.82, canopyScale * 0.68, canopyScale * 0.82);
        this.dummy.updateMatrix();
        this.treeCanopiesTop.setMatrixAt(tIdx, this.dummy.matrix);

        if (p.stage === 'dying') {
          this.tmpColor.setHex(0x80694c);
        } else if (season.id === 'autumn') {
          this.tmpColor.setHSL(0.08 + p.hueOffset * 0.05, 0.75, 0.46);
        } else if (season.id === 'winter') {
          this.tmpColor.setHSL(0.32, 0.25, 0.64);
        } else {
          this.tmpColor.setHSL(0.28 + p.hueOffset * 0.08, 0.62, 0.38);
        }
        this.treeCanopiesLow.setColorAt(tIdx, this.tmpColor);
        this.treeCanopiesTop.setColorAt(tIdx, this.tmpColor.clone().offsetHSL(0, 0, 0.06));
        tIdx++;
      } else if (p.kind === 'bush' && bIdx < MAX_BUSHES) {
        const s = Math.max(1.5, p.maxRadius * (0.38 + p.growth * 0.65));
        this.dummy.position.set(wx, groundY + s * 0.55, wz);
        this.dummy.rotation.set(0, p.id * 1.1, 0);
        this.dummy.scale.set(s * 1.15, s * 0.82, s * 1.15);
        this.dummy.updateMatrix();
        this.bushes.setMatrixAt(bIdx, this.dummy.matrix);
        this.tmpColor.setHSL(
          season.id === 'autumn' ? 0.1 : 0.29 + p.hueOffset * 0.06,
          season.id === 'winter' ? 0.28 : 0.64,
          season.id === 'winter' ? 0.68 : 0.42,
        );
        this.bushes.setColorAt(bIdx, this.tmpColor);
        bIdx++;
      } else if (p.kind === 'reed' && rIdx < MAX_REEDS) {
        const h = 3.2 + p.growth * 6.4;
        const sway = Math.sin(elapsedSec * 2 + p.id) * 0.12;
        this.dummy.position.set(wx, groundY + h * 0.5, wz);
        this.dummy.rotation.set(sway, p.id, 0);
        this.dummy.scale.set(1.2, h, 1.2);
        this.dummy.updateMatrix();
        this.reeds.setMatrixAt(rIdx, this.dummy.matrix);
        this.reeds.setColorAt(rIdx, this.tmpColor.setHSL(0.24, 0.55, 0.46));
        rIdx++;
      } else if (p.kind === 'cactus' && cIdx < MAX_CACTI) {
        const h = 1.6 + p.growth * 3.8;
        this.dummy.position.set(wx, groundY + h * 0.7, wz);
        this.dummy.rotation.set(0, p.id, 0);
        this.dummy.scale.set(1.1, h * 0.55, 1.1);
        this.dummy.updateMatrix();
        this.cacti.setMatrixAt(cIdx, this.dummy.matrix);
        this.cacti.setColorAt(cIdx, this.tmpColor.setHex(0x3f8f4b));
        cIdx++;
      } else if (p.kind === 'kelp_bed' && kIdx < MAX_KELP) {
        const h = Math.min(Math.max(2.5, Math.abs(groundY) * 0.8), 3.0 + p.growth * 7.5);
        const sway = Math.sin(elapsedSec * 1.8 + p.id) * 0.16;
        this.dummy.position.set(wx, groundY + h * 0.5, wz);
        this.dummy.rotation.set(sway, p.id * 0.5, 0);
        this.dummy.scale.set(1.2, h, 1.2);
        this.dummy.updateMatrix();
        this.kelp.setMatrixAt(kIdx, this.dummy.matrix);
        this.kelp.setColorAt(kIdx, this.tmpColor.setHex(0x14b885));
        kIdx++;
      }
    }

    this.treeTrunks.count = tIdx;
    this.treeCanopiesLow.count = tIdx;
    this.treeCanopiesTop.count = tIdx;
    this.bushes.count = bIdx;
    this.reeds.count = rIdx;
    this.cacti.count = cIdx;
    this.kelp.count = kIdx;

    // Nests & Eggs
    let nIdx = 0;
    const nests = sim.reproductionSystem.nests;
    for (let i = 0; i < nests.length && nIdx < MAX_NESTS; i++) {
      const n = nests[i];
      const wx = n.x - halfW;
      const wz = n.y - halfH;
      let wy = sampleTerrainY(wm, n.x, n.y) + 0.6;
      if (n.style === 'canopy') {
        const tree = plants.find((pl) => pl.id === n.plantId && pl.kind === 'tree');
        if (tree) wy = sampleTerrainY(wm, tree.x, tree.y) + treeCanopyHeight(tree) + 2.2;
      }
      this.dummy.position.set(wx, wy, wz);
      this.dummy.rotation.set(Math.PI * 0.5, 0, n.id);
      this.dummy.scale.set(2.8, 2.8, 1.4);
      this.dummy.updateMatrix();
      this.nests.setMatrixAt(nIdx, this.dummy.matrix);
      this.nests.setColorAt(nIdx, this.tmpColor.setHex(n.style === 'reef' ? 0x64748b : 0x9c7244));
      nIdx++;
    }
    this.nests.count = nIdx;

    let eIdx = 0;
    const eggs = sim.reproductionSystem.eggs;
    for (let i = 0; i < eggs.length && eIdx < MAX_EGGS; i++) {
      const e = eggs[i];
      if (!e.alive) continue;
      let wy = sampleTerrainY(wm, e.x, e.y) + 1.0;
      if (e.nestId !== null) {
        const nest = nests.find((n) => n.id === e.nestId);
        if (nest?.style === 'canopy') {
          const tree = plants.find((pl) => pl.id === nest.plantId && pl.kind === 'tree');
          if (tree) wy = sampleTerrainY(wm, tree.x, tree.y) + treeCanopyHeight(tree) + 2.7;
        }
      }
      const r = Math.max(0.8, e.radius * 0.65);
      this.dummy.position.set(e.x - halfW, wy, e.y - halfH);
      this.dummy.rotation.set(0, 0, 0);
      this.dummy.scale.set(r, r * 1.25, r);
      this.dummy.updateMatrix();
      this.eggs.setMatrixAt(eIdx, this.dummy.matrix);
      this.eggs.setColorAt(eIdx, this.tmpColor.setHSL(e.hue, 0.35, 0.86));
      eIdx++;
    }
    this.eggs.count = eIdx;

    // Dung Drops
    let dIdx = 0;
    const dungs = sim.floraSystem.dungs;
    for (let i = 0; i < dungs.length && dIdx < MAX_DUNGS; i++) {
      const d = dungs[i];
      if (d.consumed) continue;
      const wy = sampleTerrainY(wm, d.x, d.y) + 0.5;
      this.dummy.position.set(d.x - halfW, wy, d.y - halfH);
      this.dummy.rotation.set(0, d.id, 0);
      this.dummy.scale.set(1.3, 0.75, 1.3);
      this.dummy.updateMatrix();
      this.dungs.setMatrixAt(dIdx, this.dummy.matrix);
      this.dungs.setColorAt(dIdx, this.tmpColor.setHex(0x6b4728));
      dIdx++;
    }
    this.dungs.count = dIdx;

    // Foods
    let fIdx = 0;
    const foodArr = sim.foods;
    for (let i = 0; i < foodArr.length && fIdx < MAX_FOODS; i++) {
      const f = foodArr[i];
      if (f.energy <= 0) continue;
      const groundY = sampleTerrainY(wm, f.x, f.y);
      const isWaterFood = wm.isWaterBiome(f.biome);
      const bob = Math.sin(elapsedSec * 2.2 + f.pulseOffset) * 0.45;
      const wy = isWaterFood
        ? Math.min(SEA_LEVEL_Y - 0.8, groundY + 2.5) + bob
        : Math.max(SEA_LEVEL_Y + 0.8, groundY + 1.4) + bob * 0.4;
      const tierScale =
        f.kind === 'fruit' || f.kind === 'canopy_leaves' || f.kind === 'carrion'
          ? 1.38
          : f.kind === 'berries' || f.kind === 'nectar'
            ? 0.78
            : f.kind === 'plankton'
              ? 0.56
              : 1.0;
      const s = Math.max(0.6, f.radius * 0.62 * tierScale);
      this.dummy.position.set(f.x - halfW, wy, f.y - halfH);
      this.dummy.rotation.set(0, 0, 0);
      this.dummy.scale.set(s, s, s);
      this.dummy.updateMatrix();
      this.foods.setMatrixAt(fIdx, this.dummy.matrix);

      switch (f.kind) {
        case 'plankton':
          this.tmpColor.setHex(0x5eead4);
          break;
        case 'kelp':
          this.tmpColor.setHex(0x10b981);
          break;
        case 'nectar':
          this.tmpColor.setHex(0xfde047);
          break;
        case 'berries':
          this.tmpColor.setHex(0xd946ef);
          break;
        case 'flora':
          this.tmpColor.setHex(0x84cc16);
          break;
        case 'fruit':
          this.tmpColor.setHex(0xf97316);
          break;
        case 'canopy_leaves':
          this.tmpColor.setHex(0x16a34a);
          break;
        case 'detritus':
          this.tmpColor.setHex(0xd97706);
          break;
        case 'carrion':
          this.tmpColor.setHex(0xdc2626);
          break;
      }
      this.foods.setColorAt(fIdx, this.tmpColor);
      fIdx++;
    }
    this.foods.count = fIdx;

    this.commitUpdates();
  }

  private commitUpdates(): void {
    const all = [
      this.treeTrunks,
      this.treeCanopiesLow,
      this.treeCanopiesTop,
      this.bushes,
      this.reeds,
      this.cacti,
      this.kelp,
      this.nests,
      this.eggs,
      this.dungs,
      this.foods,
    ];
    for (let i = 0; i < all.length; i++) {
      const m = all[i];
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    }
  }

  dispose(): void {
    const all = [
      this.treeTrunks,
      this.treeCanopiesLow,
      this.treeCanopiesTop,
      this.bushes,
      this.reeds,
      this.cacti,
      this.kelp,
      this.nests,
      this.eggs,
      this.dungs,
      this.foods,
    ];
    for (const m of all) {
      m.geometry.dispose();
      (m.material as THREE.Material).dispose();
    }
  }
}
