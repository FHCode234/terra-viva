import * as THREE from 'three';
import { SEA_LEVEL_Y, elevationToWorldY, sampleTerrainY } from '../../simulation/height3d.ts';
import type { BiomeType, SeasonState, WorldEventKind } from '../../simulation/types.ts';
import type { WorldMap } from '../../simulation/worldMap.ts';

function biomeBaseRgb(biome: BiomeType, elev: number, fert: number, season: SeasonState): [number, number, number] {
  let r = 0.2;
  let g = 0.5;
  let b = 0.3;

  switch (biome) {
    case 'deep_ocean':
      r = 0.03;
      g = 0.14;
      b = 0.28;
      break;
    case 'shallow_water':
      r = 0.06;
      g = 0.34;
      b = 0.48;
      break;
    case 'lake':
      r = 0.08;
      g = 0.42;
      b = 0.56;
      break;
    case 'beach':
      r = 0.78;
      g = 0.7;
      b = 0.48;
      break;
    case 'swamp':
      r = 0.16;
      g = 0.32;
      b = 0.24;
      break;
    case 'valley':
      r = 0.18 + fert * 0.08;
      g = 0.5 + fert * 0.16;
      b = 0.24;
      break;
    case 'grassland':
      r = 0.22 + fert * 0.06;
      g = 0.56 + fert * 0.12;
      b = 0.24;
      break;
    case 'forest':
      r = 0.11;
      g = 0.38 + fert * 0.1;
      b = 0.18;
      break;
    case 'savanna':
      r = 0.64;
      g = 0.56;
      b = 0.26;
      break;
    case 'desert':
      r = 0.82;
      g = 0.68;
      b = 0.4;
      break;
    case 'mountain': {
      const snowT = Math.max(0, Math.min(1, (elev - 0.8) * 5 + season.snowCoverage * 0.45));
      r = 0.42 + snowT * 0.52;
      g = 0.44 + snowT * 0.52;
      b = 0.49 + snowT * 0.49;
      break;
    }
  }

  // Seasonal color modulation on vegetated land
  if (biome !== 'deep_ocean' && biome !== 'shallow_water' && biome !== 'lake' && biome !== 'mountain') {
    if (season.id === 'autumn') {
      r = Math.min(1, r * 1.16 + 0.06);
      g *= 0.88;
    } else if (season.id === 'winter') {
      const frost = season.snowCoverage * (biome === 'desert' ? 0.14 : 0.48);
      r = r * (1 - frost) + 0.86 * frost;
      g = g * (1 - frost) + 0.9 * frost;
      b = b * (1 - frost) + 0.96 * frost;
    }
  }

  return [r, g, b];
}

export class Terrain3D {
  readonly group = new THREE.Group();
  readonly hemiLight: THREE.HemisphereLight;
  readonly sunLight: THREE.DirectionalLight;
  terrainMesh: THREE.Mesh | null = null;
  waterMesh: THREE.Mesh | null = null;

  private oasisMeshes: THREE.Group[] = [];
  private weatherPoints: THREE.Points;
  private weatherPositions: Float32Array;
  private weatherCount = 520;
  private lastWorldKey = '';
  private lastColorKey = '';
  private lastOasisCount = -1;
  private segX = 180;
  private segZ = 124;

  constructor(scene: THREE.Scene) {
    this.hemiLight = new THREE.HemisphereLight(0xcbe8ff, 0x162436, 1.05);
    this.sunLight = new THREE.DirectionalLight(0xfff1d6, 1.55);
    this.sunLight.position.set(220, 340, 180);
    scene.add(this.hemiLight, this.sunLight, this.group);

    // Lightweight 3D atmospheric weather particles
    this.weatherPositions = new Float32Array(this.weatherCount * 3);
    for (let i = 0; i < this.weatherCount; i++) {
      this.weatherPositions[i * 3] = (Math.random() - 0.5) * 2600;
      this.weatherPositions[i * 3 + 1] = 10 + Math.random() * 140;
      this.weatherPositions[i * 3 + 2] = (Math.random() - 0.5) * 1800;
    }
    const wGeom = new THREE.BufferGeometry();
    wGeom.setAttribute('position', new THREE.BufferAttribute(this.weatherPositions, 3));
    const wMat = new THREE.PointsMaterial({
      color: 0xbfe6ff,
      size: 2.2,
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
    });
    this.weatherPoints = new THREE.Points(wGeom, wMat);
    this.weatherPoints.frustumCulled = false;
    this.group.add(this.weatherPoints);
  }

  update(
    worldMap: WorldMap,
    season: SeasonState,
    activeEvent: WorldEventKind,
    scene: THREE.Scene,
    elapsedSec: number,
    dt: number,
  ): void {
    const worldKey = `${worldMap.seed}-${worldMap.width}-${worldMap.height}`;
    if (worldKey !== this.lastWorldKey || worldMap.wateringHoles.length !== this.lastOasisCount) {
      this.lastWorldKey = worldKey;
      this.lastOasisCount = worldMap.wateringHoles.length;
      this.rebuildGeometry(worldMap, season);
      this.lastColorKey = '';
    }

    const colorKey = `${season.id}-${Math.round(season.snowCoverage * 10)}-${worldMap.fertilityDirty ? 'd' : 'c'}`;
    if (colorKey !== this.lastColorKey || worldMap.fertilityDirty) {
      this.updateVertexColors(worldMap, season);
      worldMap.fertilityDirty = false;
      this.lastColorKey = colorKey;
    }

    // Animate ocean wave shimmer & oasis water level
    if (this.waterMesh) {
      this.waterMesh.position.y = SEA_LEVEL_Y + Math.sin(elapsedSec * 1.4) * 0.16;
    }
    for (let i = 0; i < this.oasisMeshes.length; i++) {
      const hole = worldMap.wateringHoles[i];
      const disc = this.oasisMeshes[i]?.getObjectByName('oasis-water');
      if (hole && disc) {
        const s = Math.max(0.2, hole.waterLevel);
        disc.scale.set(s, 1, s);
      }
    }

    // Atmosphere & lighting tint
    this.updateAtmosphere(season, activeEvent, scene, elapsedSec, dt, worldMap);
  }

  private rebuildGeometry(worldMap: WorldMap, season: SeasonState): void {
    if (this.terrainMesh) {
      this.group.remove(this.terrainMesh);
      this.terrainMesh.geometry.dispose();
      (this.terrainMesh.material as THREE.Material).dispose();
    }
    if (this.waterMesh) {
      this.group.remove(this.waterMesh);
      this.waterMesh.geometry.dispose();
      (this.waterMesh.material as THREE.Material).dispose();
    }
    for (const g of this.oasisMeshes) {
      this.group.remove(g);
    }
    this.oasisMeshes = [];

    const geom = new THREE.PlaneGeometry(worldMap.width, worldMap.height, this.segX, this.segZ);
    geom.rotateX(-Math.PI / 2);

    const pos = geom.attributes.position as THREE.BufferAttribute;
    const count = pos.count;
    const colors = new Float32Array(count * 3);
    const halfW = worldMap.width * 0.5;
    const halfH = worldMap.height * 0.5;

    for (let i = 0; i < count; i++) {
      const sx = pos.getX(i) + halfW;
      const sy = pos.getZ(i) + halfH;
      const wy = sampleTerrainY(worldMap, sx, sy);
      pos.setY(i, wy);

      const biome = worldMap.getBiomeAt(sx, sy);
      const elev = worldMap.getElevationAt(sx, sy);
      const fert = worldMap.getFertilityAt(sx, sy);
      const [r, g, b] = biomeBaseRgb(biome, elev, fert, season);
      colors[i * 3] = r;
      colors[i * 3 + 1] = g;
      colors[i * 3 + 2] = b;
    }

    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geom.computeVertexNormals();

    const terrainMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.88,
      metalness: 0.04,
      flatShading: true,
    });
    this.terrainMesh = new THREE.Mesh(geom, terrainMat);
    this.group.add(this.terrainMesh);

    // Translucent 3D water surface at Y = 0
    const waterGeom = new THREE.PlaneGeometry(worldMap.width + 60, worldMap.height + 60, 24, 16);
    waterGeom.rotateX(-Math.PI / 2);
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x0c6b94,
      emissive: 0x04263b,
      emissiveIntensity: 0.4,
      transparent: true,
      opacity: 0.68,
      roughness: 0.16,
      metalness: 0.18,
    });
    this.waterMesh = new THREE.Mesh(waterGeom, waterMat);
    this.waterMesh.position.y = SEA_LEVEL_Y;
    this.group.add(this.waterMesh);

    // 3D watering holes (bright turquoise oasis pool sitting at terrain elevation)
    const rimGeo = new THREE.RingGeometry(0.85, 1.18, 22);
    rimGeo.rotateX(-Math.PI / 2);
    const discGeo = new THREE.CircleGeometry(1, 22);
    discGeo.rotateX(-Math.PI / 2);
    const rimMat = new THREE.MeshStandardMaterial({ color: 0x5c8b4e, roughness: 0.95 });
    const discMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x0e7490,
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.88,
      roughness: 0.12,
    });

    for (let i = 0; i < worldMap.wateringHoles.length; i++) {
      const hole = worldMap.wateringHoles[i];
      const oGroup = new THREE.Group();
      const baseY = Math.max(SEA_LEVEL_Y + 0.5, sampleTerrainY(worldMap, hole.x, hole.y) + 0.45);
      oGroup.position.set(hole.x - halfW, baseY, hole.y - halfH);

      const rim = new THREE.Mesh(rimGeo, rimMat);
      rim.scale.set(hole.radius, 1, hole.radius);
      const disc = new THREE.Mesh(discGeo, discMat);
      disc.name = 'oasis-water';
      disc.position.y = 0.08;
      disc.scale.set(hole.radius * 0.92, 1, hole.radius * 0.92);

      oGroup.add(rim, disc);
      this.group.add(oGroup);
      this.oasisMeshes.push(oGroup);
    }

    void elevationToWorldY;
  }

  private updateVertexColors(worldMap: WorldMap, season: SeasonState): void {
    if (!this.terrainMesh) return;
    const geom = this.terrainMesh.geometry;
    const pos = geom.attributes.position as THREE.BufferAttribute;
    const colorAttr = geom.attributes.color as THREE.BufferAttribute;
    const halfW = worldMap.width * 0.5;
    const halfH = worldMap.height * 0.5;

    for (let i = 0; i < pos.count; i++) {
      const sx = pos.getX(i) + halfW;
      const sy = pos.getZ(i) + halfH;
      const biome = worldMap.getBiomeAt(sx, sy);
      const elev = worldMap.getElevationAt(sx, sy);
      const fert = worldMap.getFertilityAt(sx, sy);
      const [r, g, b] = biomeBaseRgb(biome, elev, fert, season);
      colorAttr.setXYZ(i, r, g, b);
    }
    colorAttr.needsUpdate = true;
  }

  private updateAtmosphere(
    season: SeasonState,
    activeEvent: WorldEventKind,
    scene: THREE.Scene,
    elapsedSec: number,
    dt: number,
    worldMap: WorldMap,
  ): void {
    let fogHex = 0x091322;
    let weatherColor = 0xbfe6ff;
    let fallSpeed = 16;
    let weatherOpacity = 0.22;

    if (activeEvent === 'monsoon') {
      fogHex = 0x0b1f33;
      weatherColor = 0x7dd3fc;
      fallSpeed = 110;
      weatherOpacity = 0.65;
    } else if (activeEvent === 'drought') {
      fogHex = 0x261a10;
      weatherColor = 0xfdba74;
      fallSpeed = 12;
      weatherOpacity = 0.42;
    } else if (activeEvent === 'cold_snap' || season.id === 'winter') {
      fogHex = 0x101c2e;
      weatherColor = 0xe0f2fe;
      fallSpeed = 28;
      weatherOpacity = 0.55;
    } else if (activeEvent === 'meteor_surge') {
      fogHex = 0x1b102c;
      weatherColor = 0xf472b6;
      fallSpeed = 48;
      weatherOpacity = 0.58;
    } else if (season.id === 'autumn') {
      fogHex = 0x161420;
      weatherColor = 0xfb923c;
      fallSpeed = 14;
      weatherOpacity = 0.35;
    } else if (season.id === 'summer') {
      fogHex = 0x0a1626;
      weatherColor = 0xfef08a;
      fallSpeed = 8;
      weatherOpacity = 0.25;
    }

    if (scene.fog instanceof THREE.FogExp2) {
      scene.fog.color.lerp(new THREE.Color(fogHex), Math.min(1, dt * 2));
    }
    if (scene.background instanceof THREE.Color) {
      scene.background.lerp(new THREE.Color(fogHex), Math.min(1, dt * 2));
    }

    // Sun angle subtly glides across sky
    const sunAngle = elapsedSec * 0.04;
    this.sunLight.position.set(
      Math.cos(sunAngle) * 320,
      260 + Math.sin(season.yearProgress * Math.PI * 2) * 80,
      Math.sin(sunAngle) * 260,
    );

    const wMat = this.weatherPoints.material as THREE.PointsMaterial;
    wMat.color.setHex(weatherColor);
    wMat.opacity = weatherOpacity;

    const spanX = worldMap.width + 120;
    const spanZ = worldMap.height + 120;
    for (let i = 0; i < this.weatherCount; i++) {
      let x = this.weatherPositions[i * 3];
      let y = this.weatherPositions[i * 3 + 1];
      let z = this.weatherPositions[i * 3 + 2];

      y -= fallSpeed * dt;
      x += Math.sin(elapsedSec + i * 0.3) * 6 * dt;
      if (y < 0) {
        y = 120 + Math.random() * 35;
        x = (Math.random() - 0.5) * spanX;
        z = (Math.random() - 0.5) * spanZ;
      }
      this.weatherPositions[i * 3] = x;
      this.weatherPositions[i * 3 + 1] = y;
      this.weatherPositions[i * 3 + 2] = z;
    }
    (this.weatherPoints.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  }

  dispose(): void {
    this.weatherPoints.geometry.dispose();
    (this.weatherPoints.material as THREE.Material).dispose();
    if (this.terrainMesh) {
      this.terrainMesh.geometry.dispose();
      (this.terrainMesh.material as THREE.Material).dispose();
    }
    if (this.waterMesh) {
      this.waterMesh.geometry.dispose();
      (this.waterMesh.material as THREE.Material).dispose();
    }
  }
}
