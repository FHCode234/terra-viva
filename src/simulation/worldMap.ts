import type { BiomeType, WateringHole } from './types.ts';

const BIOME_LIST: readonly BiomeType[] = [
  'deep_ocean',
  'shallow_water',
  'lake',
  'beach',
  'swamp',
  'valley',
  'grassland',
  'forest',
  'savanna',
  'desert',
  'mountain',
];

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash2D(ix: number, iy: number, seed: number): number {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) | 0;
  n = Math.imul(n, 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

function valueNoise2D(x: number, y: number, seed: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = smoothstep(x - ix);
  const fy = smoothstep(y - iy);

  const v00 = hash2D(ix, iy, seed);
  const v10 = hash2D(ix + 1, iy, seed);
  const v01 = hash2D(ix, iy + 1, seed);
  const v11 = hash2D(ix + 1, iy + 1, seed);

  const top = v00 + (v10 - v00) * fx;
  const bot = v01 + (v11 - v01) * fx;
  return top + (bot - top) * fy;
}

function fbm2D(x: number, y: number, seed: number, octaves = 4): number {
  let sum = 0;
  let amp = 0.5;
  let freq = 1.0;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += valueNoise2D(x * freq, y * freq, seed + i * 101) * amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2.04;
  }
  return sum / norm;
}

function baseFertilityForBiome(biome: BiomeType): number {
  switch (biome) {
    case 'valley':
      return 0.85;
    case 'swamp':
      return 0.78;
    case 'forest':
      return 0.72;
    case 'grassland':
      return 0.62;
    case 'savanna':
      return 0.4;
    case 'beach':
      return 0.25;
    case 'mountain':
      return 0.2;
    case 'desert':
      return 0.1;
    default:
      return 0.5;
  }
}

export class WorldMap {
  readonly cellSize = 8;
  width = 2600;
  height = 1800;
  cols = 1;
  rows = 1;
  seed = 1;

  elevation: Float32Array = new Float32Array(1);
  moisture: Float32Array = new Float32Array(1);
  biomes: Uint8Array = new Uint8Array(1);
  lakeMask: Uint8Array = new Uint8Array(1);
  valleyMask: Float32Array = new Float32Array(1);
  soilFertility: Float32Array = new Float32Array(1);
  baseFertility: Float32Array = new Float32Array(1);
  gradX: Float32Array = new Float32Array(1);
  gradY: Float32Array = new Float32Array(1);
  fertilityDirty = true;
  wateringHoles: WateringHole[] = [];
  private nextWaterHoleId = 1;

  constructor(width: number, height: number, seed?: number) {
    this.regenerate(width, height, seed);
  }

  regenerate(width: number, height: number, seed?: number): void {
    this.width = Math.max(300, width);
    this.height = Math.max(260, height);
    this.seed = seed ?? Math.floor(Math.random() * 1_000_000_000);
    this.cols = Math.max(32, Math.ceil(this.width / this.cellSize) + 1);
    this.rows = Math.max(24, Math.ceil(this.height / this.cellSize) + 1);

    const total = this.cols * this.rows;
    this.elevation = new Float32Array(total);
    this.moisture = new Float32Array(total);
    this.biomes = new Uint8Array(total);
    this.lakeMask = new Uint8Array(total);
    this.valleyMask = new Float32Array(total);
    this.soilFertility = new Float32Array(total);
    this.baseFertility = new Float32Array(total);
    this.gradX = new Float32Array(total);
    this.gradY = new Float32Array(total);
    this.fertilityDirty = true;
    this.wateringHoles = [];
    this.nextWaterHoleId = 1;

    const rng = mulberry32(this.seed);
    const continentCount = 3 + (rng() > 0.4 ? 1 : 0);
    const continents: { cx: number; cy: number; rx: number; ry: number; weight: number }[] = [];
    for (let i = 0; i < continentCount; i++) {
      continents.push({
        cx: 0.22 + (i + 0.3 + rng() * 0.4) * (0.56 / continentCount),
        cy: 0.24 + rng() * 0.52,
        rx: 0.17 + rng() * 0.11,
        ry: 0.21 + rng() * 0.13,
        weight: 0.74 + rng() * 0.26,
      });
    }

    const moistureSeed = this.seed + 7919;
    const valleySeed = this.seed + 3571;
    const rawElev = new Float32Array(total);
    const rawMoist = new Float32Array(total);

    for (let r = 0; r < this.rows; r++) {
      const ny = r / Math.max(1, this.rows - 1);
      const edgeY = Math.min(ny, 1 - ny);
      const yFade = Math.min(1, edgeY / 0.12);

      for (let c = 0; c < this.cols; c++) {
        const nx = c / Math.max(1, this.cols - 1);
        const edgeX = Math.min(nx, 1 - nx);
        const xFade = Math.min(1, edgeX / 0.1);
        const borderMask = 0.25 + 0.75 * Math.min(xFade, yFade);

        let dome = 0;
        for (let k = 0; k < continents.length; k++) {
          const cont = continents[k];
          const dx = (nx - cont.cx) / cont.rx;
          const dy = (ny - cont.cy) / cont.ry;
          const d2 = dx * dx + dy * dy;
          const val = Math.exp(-d2 * 0.85) * cont.weight;
          if (val > dome) dome = val;
        }

        const n1 = fbm2D(nx * 4.4, ny * 3.8, this.seed, 4);
        const detail = fbm2D(nx * 10.5, ny * 9.5, this.seed + 313, 3);
        const ridge = 1 - Math.abs(detail * 2 - 1);
        const elev = (dome * 0.56 + n1 * 0.36 + ridge * 0.12) * borderMask;

        const idx = r * this.cols + c;
        rawElev[idx] = elev;
        rawMoist[idx] = fbm2D(nx * 3.8 + 3.1, ny * 3.5 + 1.7, moistureSeed, 4);

        // Valley bands meandering through highland basins
        const vBand = Math.abs(fbm2D(nx * 5.0 + 9.2, ny * 4.6 + 4.3, valleySeed, 3) - 0.5);
        const vRibbon = Math.max(0, 1 - vBand / 0.15);
        this.valleyMask[idx] = vRibbon;
      }
    }

    // Normalize elevation quantiles gently so ocean, coast, foothills, and mountain peaks always appear
    const sortedElev = Array.from(rawElev).sort((a, b) => a - b);
    const pLow = sortedElev[Math.floor(sortedElev.length * 0.18)] ?? 0.2;
    const pSea = sortedElev[Math.floor(sortedElev.length * 0.43)] ?? 0.46;
    const pHigh = sortedElev[Math.floor(sortedElev.length * 0.96)] ?? 0.85;
    const lowSpan = Math.max(0.05, pSea - pLow);
    const highSpan = Math.max(0.05, pHigh - pSea);

    const landMoists: number[] = [];
    for (let i = 0; i < total; i++) {
      const v = rawElev[i];
      let norm: number;
      if (v <= pSea) {
        norm = 0.47 - Math.min(0.45, ((pSea - v) / lowSpan) * 0.32);
      } else {
        norm = 0.47 + Math.min(0.51, ((v - pSea) / highSpan) * 0.45);
        landMoists.push(rawMoist[i]);
      }
      this.elevation[i] = Math.min(1, Math.max(0, norm));
    }

    // Stretch land moisture quantiles so deserts, savannas, grasslands, forests & swamps reliably appear on every seed
    landMoists.sort((a, b) => a - b);
    const mP10 = landMoists[Math.floor(landMoists.length * 0.12)] ?? 0.3;
    const mP90 = landMoists[Math.floor(landMoists.length * 0.88)] ?? 0.7;
    const mSpan = Math.max(0.08, mP90 - mP10);

    for (let i = 0; i < total; i++) {
      const stretched = 0.14 + ((rawMoist[i] - mP10) / mSpan) * 0.72;
      this.moisture[i] = Math.min(0.98, Math.max(0.04, stretched));
    }

    // Carve 2-3 freshwater inland lakes (lakeMask) and enrich nearby shores into marshes/swamps
    const lakeCenters: { r: number; c: number; radR: number; radC: number }[] = [];
    const targetLakes = 2 + (rng() > 0.45 ? 1 : 0);
    for (let attempt = 0; attempt < 260 && lakeCenters.length < targetLakes; attempt++) {
      const rc = Math.floor((0.18 + rng() * 0.64) * this.cols);
      const rr = Math.floor((0.18 + rng() * 0.64) * this.rows);
      const e = this.elevation[rr * this.cols + rc];
      const m = this.moisture[rr * this.cols + rc];
      if (e < 0.56 || e > 0.75 || m < 0.34) continue;

      let tooClose = false;
      for (const existing of lakeCenters) {
        const dr = (existing.r - rr) / this.rows;
        const dc = (existing.c - rc) / this.cols;
        if (dr * dr + dc * dc < 0.032) {
          tooClose = true;
          break;
        }
      }
      if (tooClose) continue;

      lakeCenters.push({
        r: rr,
        c: rc,
        radR: Math.max(6, Math.round(this.rows * (0.042 + rng() * 0.025))),
        radC: Math.max(7, Math.round(this.cols * (0.038 + rng() * 0.025))),
      });
    }

    // Fallback lake center if landmass was unusually fractured
    if (lakeCenters.length === 0) {
      let bestIdx = 0;
      let bestScore = -1;
      for (let i = 0; i < total; i++) {
        if (this.elevation[i] >= 0.56 && this.elevation[i] <= 0.74 && this.moisture[i] > bestScore) {
          bestScore = this.moisture[i];
          bestIdx = i;
        }
      }
      lakeCenters.push({
        r: Math.floor(bestIdx / this.cols),
        c: bestIdx % this.cols,
        radR: Math.max(6, Math.round(this.rows * 0.048)),
        radC: Math.max(7, Math.round(this.cols * 0.045)),
      });
    }

    for (const lk of lakeCenters) {
      const spanR = Math.ceil(lk.radR * 1.9);
      const spanC = Math.ceil(lk.radC * 1.9);
      const r0 = Math.max(1, lk.r - spanR);
      const r1 = Math.min(this.rows - 2, lk.r + spanR);
      const c0 = Math.max(1, lk.c - spanC);
      const c1 = Math.min(this.cols - 2, lk.c + spanC);

      for (let r = r0; r <= r1; r++) {
        const ny = r / Math.max(1, this.rows - 1);
        for (let c = c0; c <= c1; c++) {
          const nx = c / Math.max(1, this.cols - 1);
          const dr = (r - lk.r) / lk.radR;
          const dc = (c - lk.c) / lk.radC;
          const n = fbm2D(nx * 14, ny * 14, this.seed + 911, 2) - 0.5;
          const dist = Math.sqrt(dr * dr + dc * dc) + n * 0.36;
          const idx = r * this.cols + c;

          if (dist < 1.0 && this.elevation[idx] >= 0.45) {
            const depth = 1 - dist;
            this.elevation[idx] = Math.min(this.elevation[idx], 0.463 - depth * 0.09);
            this.lakeMask[idx] = 1;
            this.moisture[idx] = Math.min(0.98, this.moisture[idx] + 0.35);
          } else if (dist < 1.75) {
            const shoreBoost = (1 - (dist - 1.0) / 0.75) * 0.34;
            this.moisture[idx] = Math.min(0.98, this.moisture[idx] + shoreBoost);
            if (dist < 1.32 && this.elevation[idx] >= 0.47 && this.elevation[idx] > 0.56) {
              // Flatten immediate lake fringe into low wetland shore
              this.elevation[idx] = Math.min(this.elevation[idx], 0.51 + (dist - 1.0) * 0.14);
            }
          }
        }
      }
    }

    // Classify all 11 biomes and seed base & dynamic soil fertility
    for (let i = 0; i < total; i++) {
      const bIdx = this.classifyBiomeIndex(
        this.elevation[i],
        this.moisture[i],
        this.lakeMask[i],
        this.valleyMask[i],
      );
      this.biomes[i] = bIdx;
      const fert = baseFertilityForBiome(BIOME_LIST[bIdx] ?? 'grassland');
      this.baseFertility[i] = fert;
      this.soilFertility[i] = fert;
    }

    // Precompute spatial gradients AFTER lake carving so lakes & beaches share coherent water/land gradients
    for (let r = 0; r < this.rows; r++) {
      const rUp = Math.max(0, r - 1);
      const rDn = Math.min(this.rows - 1, r + 1);
      for (let c = 0; c < this.cols; c++) {
        const cLt = Math.max(0, c - 1);
        const cRt = Math.min(this.cols - 1, c + 1);
        const idx = r * this.cols + c;
        this.gradX[idx] = (this.elevation[r * this.cols + cRt] - this.elevation[r * this.cols + cLt]) * 0.5;
        this.gradY[idx] = (this.elevation[rDn * this.cols + c] - this.elevation[rUp * this.cols + c]) * 0.5;
      }
    }

    this.placeWateringHoles(rng);
  }

  private classifyBiomeIndex(elev: number, moist: number, isLake: number, valleyVal: number): number {
    if (isLake === 1 && elev < 0.47) return 2; // lake
    if (elev < 0.28) return 0; // deep_ocean
    if (elev < 0.47) return 1; // shallow_water
    if (elev > 0.76) return 10; // mountain
    if (elev < 0.555 && moist >= 0.54) return 4; // swamp
    if (elev < 0.515) return 3; // beach
    if (elev >= 0.54 && elev <= 0.745 && valleyVal > 0.52 && moist >= 0.39) return 5; // valley
    if (moist < 0.25) return 9; // desert
    if (moist < 0.38) return 8; // savanna
    if (moist >= 0.56) return 7; // forest
    return 6; // grassland
  }

  private getCellCoords(x: number, y: number): { cx: number; cy: number; idx: number } {
    let cx = Math.round(x / this.cellSize);
    let cy = Math.round(y / this.cellSize);
    if (cx < 0) cx = 0;
    else if (cx >= this.cols) cx = this.cols - 1;
    if (cy < 0) cy = 0;
    else if (cy >= this.rows) cy = this.rows - 1;
    return { cx, cy, idx: cy * this.cols + cx };
  }

  private getCellIndex(x: number, y: number): number {
    return this.getCellCoords(x, y).idx;
  }

  getBiomeAt(x: number, y: number): BiomeType {
    return BIOME_LIST[this.biomes[this.getCellIndex(x, y)]] ?? 'shallow_water';
  }

  getElevationAt(x: number, y: number): number {
    return this.elevation[this.getCellIndex(x, y)] ?? 0.3;
  }

  getMoistureAt(x: number, y: number): number {
    return this.moisture[this.getCellIndex(x, y)] ?? 0.5;
  }

  getFertilityAt(x: number, y: number): number {
    return this.soilFertility[this.getCellIndex(x, y)] ?? 0.5;
  }

  addFertility(x: number, y: number, amount: number, radiusPx = 22): void {
    const center = this.getCellCoords(x, y);
    const cellSpan = Math.max(1, Math.ceil(radiusPx / this.cellSize));
    const r0 = Math.max(0, center.cy - cellSpan);
    const r1 = Math.min(this.rows - 1, center.cy + cellSpan);
    const c0 = Math.max(0, center.cx - cellSpan);
    const c1 = Math.min(this.cols - 1, center.cx + cellSpan);

    for (let r = r0; r <= r1; r++) {
      for (let c = c0; c <= c1; c++) {
        const dist = Math.hypot(c - center.cx, r - center.cy);
        if (dist > cellSpan) continue;
        const falloff = 1 - dist / (cellSpan + 0.5);
        const idx = r * this.cols + c;
        const next = Math.min(1.0, Math.max(0.05, this.soilFertility[idx] + amount * falloff));
        if (Math.abs(next - this.soilFertility[idx]) > 0.001) {
          this.soilFertility[idx] = next;
          this.fertilityDirty = true;
        }
      }
    }
  }

  relaxFertility(dt: number): void {
    const rate = Math.min(0.15, dt * 0.0045);
    if (rate <= 0) return;
    let changed = false;
    for (let i = 0; i < this.soilFertility.length; i++) {
      const diff = this.baseFertility[i] - this.soilFertility[i];
      if (Math.abs(diff) > 0.004) {
        this.soilFertility[i] += diff * rate;
        changed = true;
      }
    }
    if (changed) this.fertilityDirty = true;
  }

  getAverageLandFertility(): number {
    let sum = 0;
    let count = 0;
    for (let i = 0; i < this.biomes.length; i++) {
      const b = BIOME_LIST[this.biomes[i]];
      if (b && this.isLandBiome(b)) {
        sum += this.soilFertility[i];
        count++;
      }
    }
    return count > 0 ? sum / count : 0.5;
  }

  getBiomeCellCounts(): Record<BiomeType, number> {
    const counts: Record<BiomeType, number> = {
      deep_ocean: 0,
      shallow_water: 0,
      lake: 0,
      beach: 0,
      swamp: 0,
      valley: 0,
      grassland: 0,
      forest: 0,
      savanna: 0,
      desert: 0,
      mountain: 0,
    };
    for (let i = 0; i < this.biomes.length; i++) {
      const b = BIOME_LIST[this.biomes[i]];
      if (b) counts[b]++;
    }
    return counts;
  }

  getGradientAt(x: number, y: number): { gx: number; gy: number } {
    const idx = this.getCellIndex(x, y);
    return {
      gx: this.gradX[idx] ?? 0,
      gy: this.gradY[idx] ?? 0,
    };
  }

  isWaterBiome(biome: BiomeType): boolean {
    return biome === 'deep_ocean' || biome === 'shallow_water' || biome === 'lake';
  }

  isFreshwaterBiome(biome: BiomeType): boolean {
    return biome === 'lake';
  }

  isOceanBiome(biome: BiomeType): boolean {
    return biome === 'deep_ocean' || biome === 'shallow_water';
  }

  private isStrictlyInlandNonMountainSpot(x: number, y: number): boolean {
    const center = this.getCellCoords(x, y);
    for (let dr = -3; dr <= 3; dr++) {
      for (let dc = -3; dc <= 3; dc++) {
        const r = Math.min(this.rows - 1, Math.max(0, center.cy + dr));
        const c = Math.min(this.cols - 1, Math.max(0, center.cx + dc));
        const b = BIOME_LIST[this.biomes[r * this.cols + c]] ?? 'shallow_water';
        if (!this.isLandBiome(b) || b === 'mountain' || b === 'beach') {
          return false;
        }
      }
    }
    return true;
  }

  private placeWateringHoles(rng: () => number): void {
    const areaScale = Math.max(0.8, Math.min(2.8, (this.width * this.height) / (1280 * 720)));
    const targetTotal = Math.max(6, Math.min(12, Math.round(4.5 + areaScale * 2.4)));
    const minSpacingSq = 175 * 175;
    const pad = Math.min(90, Math.min(this.width, this.height) * 0.1);

    const tryAdd = (x: number, y: number): boolean => {
      if (x < pad || x > this.width - pad || y < pad || y > this.height - pad) return false;
      if (!this.isStrictlyInlandNonMountainSpot(x, y)) return false;
      for (const h of this.wateringHoles) {
        const dx = h.x - x;
        const dy = h.y - y;
        if (dx * dx + dy * dy < minSpacingSq) return false;
      }
      const biome = this.getBiomeAt(x, y);
      const radius = 14 + rng() * 7;
      const hole: WateringHole = {
        id: this.nextWaterHoleId++,
        x,
        y,
        radius,
        shoreRadius: radius + 16,
        ambushRadius: radius + 62,
        biome,
        waterLevel: 1.0,
        drinkersCount: 0,
        ambushesTotal: 0,
      };
      this.wateringHoles.push(hole);
      this.addFertility(hole.x, hole.y, 0.24, hole.shoreRadius + 18);
      return true;
    };

    // First guarantee 1 desert oasis if desert exists, then prioritize savanna/valley/grassland/forest
    const desertCells: number[] = [];
    const preferredCells: number[] = [];
    const secondaryCells: number[] = [];
    for (let r = 6; r < this.rows - 6; r++) {
      for (let c = 6; c < this.cols - 6; c++) {
        const idx = r * this.cols + c;
        const b = BIOME_LIST[this.biomes[idx]];
        if (b === 'desert') desertCells.push(idx);
        else if (b === 'savanna' || b === 'grassland' || b === 'valley') preferredCells.push(idx);
        else if (b === 'forest' || b === 'swamp') secondaryCells.push(idx);
      }
    }

    if (desertCells.length > 0) {
      for (let t = 0; t < 50; t++) {
        const pick = desertCells[Math.floor(rng() * desertCells.length)];
        const x = (pick % this.cols) * this.cellSize;
        const y = Math.floor(pick / this.cols) * this.cellSize;
        if (tryAdd(x, y)) break;
      }
    }

    for (let t = 0; t < 320 && this.wateringHoles.length < targetTotal && preferredCells.length > 0; t++) {
      const pick = preferredCells[Math.floor(rng() * preferredCells.length)];
      const x = (pick % this.cols) * this.cellSize;
      const y = Math.floor(pick / this.cols) * this.cellSize;
      tryAdd(x, y);
    }

    for (let t = 0; t < 180 && this.wateringHoles.length < Math.min(6, targetTotal) && secondaryCells.length > 0; t++) {
      const pick = secondaryCells[Math.floor(rng() * secondaryCells.length)];
      const x = (pick % this.cols) * this.cellSize;
      const y = Math.floor(pick / this.cols) * this.cellSize;
      tryAdd(x, y);
    }
  }

  addWateringHoleAt(x: number, y: number): WateringHole | null {
    if (this.wateringHoles.length >= 14) return null;
    const biome = this.getBiomeAt(x, y);
    if (!this.isLandBiome(biome) || biome === 'mountain') return null;
    for (const h of this.wateringHoles) {
      if ((h.x - x) ** 2 + (h.y - y) ** 2 < 75 * 75) return null;
    }
    const radius = 13 + Math.random() * 4;
    const hole: WateringHole = {
      id: this.nextWaterHoleId++,
      x: Math.min(this.width - 30, Math.max(30, x)),
      y: Math.min(this.height - 30, Math.max(30, y)),
      radius,
      shoreRadius: radius + 15,
      ambushRadius: radius + 58,
      biome,
      waterLevel: 1.0,
      drinkersCount: 0,
      ambushesTotal: 0,
    };
    this.wateringHoles.push(hole);
    this.addFertility(hole.x, hole.y, 0.24, hole.shoreRadius + 18);
    return hole;
  }

  findNearestWateringHole(x: number, y: number): { hole: WateringHole; dist: number } | null {
    let best: WateringHole | null = null;
    let bestDistSq = Infinity;
    for (let i = 0; i < this.wateringHoles.length; i++) {
      const h = this.wateringHoles[i];
      const dx = h.x - x;
      const dy = h.y - y;
      const dSq = dx * dx + dy * dy;
      if (dSq < bestDistSq) {
        bestDistSq = dSq;
        best = h;
      }
    }
    return best ? { hole: best, dist: Math.sqrt(bestDistSq) } : null;
  }

  updateWateringHoles(dt: number, eventKind: string, seasonId: string): void {
    const targetLevel =
      eventKind === 'drought' ? 0.58 : eventKind === 'monsoon' || seasonId === 'spring' ? 1.0 : 0.94;
    const rate = eventKind === 'monsoon' ? 0.09 : 0.032;
    for (let i = 0; i < this.wateringHoles.length; i++) {
      const h = this.wateringHoles[i];
      h.waterLevel += (targetLevel - h.waterLevel) * Math.min(1, rate * dt);
    }
  }

  isLandBiome(biome: BiomeType): boolean {
    return (
      biome === 'beach' ||
      biome === 'swamp' ||
      biome === 'valley' ||
      biome === 'grassland' ||
      biome === 'forest' ||
      biome === 'savanna' ||
      biome === 'desert' ||
      biome === 'mountain'
    );
  }

  findRandomPointInBiomes(allowed: readonly BiomeType[], maxTries = 140): { x: number; y: number } {
    const pad = 26;
    const spanX = Math.max(40, this.width - pad * 2);
    const spanY = Math.max(40, this.height - pad * 2);
    for (let i = 0; i < maxTries; i++) {
      const x = pad + Math.random() * spanX;
      const y = pad + Math.random() * spanY;
      if (allowed.includes(this.getBiomeAt(x, y))) {
        return { x, y };
      }
    }
    // Exhaustive fallback scan across cells if rare biome wasn't hit by random sampling
    const matches: number[] = [];
    for (let i = 0; i < this.biomes.length; i++) {
      const b = BIOME_LIST[this.biomes[i]];
      if (b && allowed.includes(b)) matches.push(i);
    }
    if (matches.length > 0) {
      const pick = matches[Math.floor(Math.random() * matches.length)];
      const r = Math.floor(pick / this.cols);
      const c = pick % this.cols;
      return {
        x: Math.min(this.width - 14, Math.max(14, c * this.cellSize)),
        y: Math.min(this.height - 14, Math.max(14, r * this.cellSize)),
      };
    }
    return {
      x: pad + Math.random() * spanX,
      y: pad + Math.random() * spanY,
    };
  }
}
