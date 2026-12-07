import type { BiomeType, DungDrop, FoodKind, PlantEntity, PlantKind, PlantStage, SeasonState } from './types.ts';
import type { WorldEventController } from './worldEvents.ts';
import type { WorldMap } from './worldMap.ts';

const MAX_PLANTS = 250;
const MAX_DUNGS = 140;

const TREE_BIOMES: readonly BiomeType[] = ['forest', 'valley', 'grassland'];
const BUSH_BIOMES: readonly BiomeType[] = ['grassland', 'valley', 'savanna', 'forest'];
const REED_BIOMES: readonly BiomeType[] = ['swamp', 'beach'];
const CACTUS_BIOMES: readonly BiomeType[] = ['desert', 'savanna'];
const KELP_BIOMES: readonly BiomeType[] = ['shallow_water', 'lake'];

function randRange(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function stageFromProgress(growth: number, ageRatio: number): PlantStage {
  if (ageRatio >= 0.92) return 'dying';
  if (ageRatio >= 0.76) return 'old';
  if (growth >= 0.5) return 'mature';
  if (growth >= 0.18) return 'sapling';
  return 'seedling';
}

function choosePlantKindForBiome(biome: BiomeType): PlantKind | null {
  if (biome === 'shallow_water' || biome === 'lake') return 'kelp_bed';
  if (biome === 'deep_ocean' || biome === 'mountain') return null;
  if (biome === 'desert') return 'cactus';
  if (biome === 'swamp') return Math.random() < 0.78 ? 'reed' : 'tree';
  if (biome === 'forest') return Math.random() < 0.72 ? 'tree' : 'bush';
  if (biome === 'valley') return Math.random() < 0.56 ? 'tree' : 'bush';
  if (biome === 'grassland') return Math.random() < 0.34 ? 'tree' : 'bush';
  if (biome === 'savanna') return Math.random() < 0.25 ? 'cactus' : 'bush';
  if (biome === 'beach') return Math.random() < 0.6 ? 'reed' : 'bush';
  return null;
}

export interface FloraStepHooks {
  onSpawnFood: (x: number, y: number, kind: FoodKind, biome: BiomeType, energy: number) => void;
  onSprout?: (plant: PlantEntity) => void;
  onDeath?: (plant: PlantEntity) => void;
}

export class FloraSystem {
  plants: PlantEntity[] = [];
  dungs: DungDrop[] = [];
  sproutsTotal = 0;
  deathsTotal = 0;
  dungTotal = 0;

  private nextPlantId = 1;
  private nextDungId = 1;
  private pioneerTimer = 0;

  reset(worldMap: WorldMap): void {
    this.plants = [];
    this.dungs = [];
    this.sproutsTotal = 0;
    this.deathsTotal = 0;
    this.dungTotal = 0;
    this.nextPlantId = 1;
    this.nextDungId = 1;
    this.pioneerTimer = 0;

    const areaScale = Math.max(0.7, Math.min(1.4, (worldMap.width * worldMap.height) / (1280 * 720)));
    this.seedKind('tree', TREE_BIOMES, Math.round(44 * areaScale), worldMap, true);
    this.seedKind('bush', BUSH_BIOMES, Math.round(34 * areaScale), worldMap, true);
    this.seedKind('reed', REED_BIOMES, Math.round(18 * areaScale), worldMap, true);
    this.seedKind('cactus', CACTUS_BIOMES, Math.round(12 * areaScale), worldMap, true);
    this.seedKind('kelp_bed', KELP_BIOMES, Math.round(15 * areaScale), worldMap, true);

    for (const hole of worldMap.wateringHoles) {
      for (let k = 0; k < 2; k++) {
        if (this.plants.length >= MAX_PLANTS) break;
        const ang = (k / 2) * Math.PI * 2 + Math.random() * 1.4;
        const px = hole.x + Math.cos(ang) * (hole.shoreRadius + randRange(3, 14));
        const py = hole.y + Math.sin(ang) * (hole.shoreRadius + randRange(3, 14));
        const b = worldMap.getBiomeAt(px, py);
        if (worldMap.isLandBiome(b)) {
          this.tryAddPlant(k === 0 && b !== 'desert' ? 'reed' : 'bush', px, py, worldMap, true);
        }
      }
    }
  }

  private seedKind(
    kind: PlantKind,
    biomes: readonly BiomeType[],
    count: number,
    worldMap: WorldMap,
    initialMature = false,
  ): void {
    for (let i = 0; i < count; i++) {
      if (this.plants.length >= MAX_PLANTS) break;
      const pt = worldMap.findRandomPointInBiomes(biomes, 90);
      const b = worldMap.getBiomeAt(pt.x, pt.y);
      if (!biomes.includes(b)) continue;
      this.tryAddPlant(kind, pt.x, pt.y, worldMap, initialMature);
    }
  }

  private canOccupyBiome(kind: PlantKind, biome: BiomeType, fertility: number): boolean {
    switch (kind) {
      case 'tree':
        return (
          biome === 'forest' ||
          biome === 'valley' ||
          biome === 'grassland' ||
          (biome === 'savanna' && fertility >= 0.56) ||
          (biome === 'swamp' && fertility >= 0.62)
        );
      case 'bush':
        return (
          biome === 'grassland' ||
          biome === 'valley' ||
          biome === 'savanna' ||
          biome === 'forest' ||
          biome === 'beach' ||
          (biome === 'desert' && fertility >= 0.45)
        );
      case 'reed':
        return biome === 'swamp' || biome === 'beach';
      case 'cactus':
        return biome === 'desert' || biome === 'savanna';
      case 'kelp_bed':
        return biome === 'shallow_water' || biome === 'lake';
    }
  }

  tryAddPlant(
    kind: PlantKind,
    x: number,
    y: number,
    worldMap: WorldMap,
    initialMature = false,
  ): PlantEntity | null {
    if (this.plants.length >= MAX_PLANTS) return null;
    const pad = 16;
    const px = Math.min(worldMap.width - pad, Math.max(pad, x));
    const py = Math.min(worldMap.height - pad, Math.max(pad, y));
    const biome = worldMap.getBiomeAt(px, py);
    const fertility = worldMap.getFertilityAt(px, py);
    if (!this.canOccupyBiome(kind, biome, fertility)) return null;

    const minSpacing = kind === 'tree' ? 17 : 10;
    const spacingSq = minSpacing * minSpacing;
    for (let i = 0; i < this.plants.length; i++) {
      const other = this.plants[i];
      const dx = other.x - px;
      const dy = other.y - py;
      if (dx * dx + dy * dy < spacingSq) return null;
    }

    const maxAge =
      kind === 'tree'
        ? randRange(155, 225)
        : kind === 'cactus'
          ? randRange(130, 185)
          : randRange(95, 145);

    const maxRadius =
      kind === 'tree'
        ? randRange(10.5, 15.0)
        : kind === 'bush'
          ? randRange(6.2, 8.8)
          : kind === 'cactus'
            ? randRange(5.8, 8.0)
            : kind === 'reed'
              ? randRange(6.0, 8.6)
              : randRange(6.5, 9.2);

    const growth = initialMature ? randRange(0.45, 0.96) : randRange(0.06, 0.14);
    const age = initialMature ? randRange(maxAge * 0.12, maxAge * 0.52) : 0;
    const stage = stageFromProgress(growth, age / maxAge);

    const plant: PlantEntity = {
      id: this.nextPlantId++,
      kind,
      x: px,
      y: py,
      biome,
      stage,
      growth,
      maxRadius,
      age,
      maxAge,
      health: 1.0,
      seedCooldown: randRange(8, 22),
      fruitCooldown: randRange(5, 14),
      hueOffset: randRange(-10, 12),
      foliageDensity: randRange(0.8, 1.15),
    };
    this.plants.push(plant);
    this.sproutsTotal++;
    return plant;
  }

  addDung(x: number, y: number, nutrients: number, biome: BiomeType): DungDrop | null {
    if (this.dungs.length >= MAX_DUNGS) {
      this.dungs.shift();
    }
    const drop: DungDrop = {
      id: this.nextDungId++,
      x,
      y,
      nutrients,
      age: 0,
      maxAge: 15,
      radius: 2.2 + Math.min(1.6, nutrients * 0.06),
      biome,
      consumed: false,
    };
    this.dungs.push(drop);
    this.dungTotal++;
    return drop;
  }

  consumeFreshDung(x: number, y: number, reach: number, worldMap: WorldMap): number {
    const reachSq = reach * reach;
    for (let i = 0; i < this.dungs.length; i++) {
      const d = this.dungs[i];
      if (d.consumed) continue;
      const dx = d.x - x;
      const dy = d.y - y;
      if (dx * dx + dy * dy <= reachSq) {
        d.consumed = true;
        worldMap.addFertility(d.x, d.y, 0.05, 16);
        return 14 + Math.min(12, d.nutrients * 0.45);
      }
    }
    return 0;
  }

  plantGrovesAtRandom(worldMap: WorldMap, count: number): number {
    let added = 0;
    for (let i = 0; i < count * 3 && added < count; i++) {
      const isTree = i % 3 !== 2;
      const biomes = isTree ? TREE_BIOMES : BUSH_BIOMES;
      const pt = worldMap.findRandomPointInBiomes(biomes, 80);
      worldMap.addFertility(pt.x, pt.y, 0.14, 24);
      const created = this.tryAddPlant(isTree ? 'tree' : 'bush', pt.x, pt.y, worldMap, true);
      if (created) added++;
    }
    return added;
  }

  findNearestPlant(
    x: number,
    y: number,
    kinds: readonly PlantKind[],
    maxDist: number,
    matureOnly = false,
  ): PlantEntity | null {
    let best: PlantEntity | null = null;
    let bestDistSq = maxDist * maxDist;
    for (let i = 0; i < this.plants.length; i++) {
      const p = this.plants[i];
      if (!kinds.includes(p.kind)) continue;
      if (matureOnly && p.stage !== 'mature' && p.stage !== 'old') continue;
      const dx = p.x - x;
      const dy = p.y - y;
      const d2 = dx * dx + dy * dy;
      if (d2 < bestDistSq) {
        bestDistSq = d2;
        best = p;
      }
    }
    return best;
  }

  getTreeCount(): number {
    let n = 0;
    for (let i = 0; i < this.plants.length; i++) {
      if (this.plants[i].kind === 'tree') n++;
    }
    return n;
  }

  step(
    dt: number,
    worldMap: WorldMap,
    season: SeasonState,
    eventController: WorldEventController,
    hooks: FloraStepHooks,
  ): void {
    const mods = eventController.getModifiers();

    // 1. Decompose dung and enrich soil fertility; fertilized spots sprout new flora
    let dWrite = 0;
    for (let i = 0; i < this.dungs.length; i++) {
      const d = this.dungs[i];
      if (d.consumed) continue;
      d.age += dt;
      if (!worldMap.isWaterBiome(d.biome)) {
        worldMap.addFertility(d.x, d.y, 0.014 * dt * (1 + d.nutrients * 0.04), 22);
      }

      if (d.age >= d.maxAge) {
        if (!worldMap.isWaterBiome(d.biome)) {
          worldMap.addFertility(d.x, d.y, 0.08, 24);
          const localFert = worldMap.getFertilityAt(d.x, d.y);
          if (localFert >= 0.52 && this.plants.length < MAX_PLANTS && Math.random() < 0.28) {
            const kind = choosePlantKindForBiome(d.biome);
            if (kind) {
              const sprouted = this.tryAddPlant(
                kind,
                d.x + randRange(-8, 8),
                d.y + randRange(-8, 8),
                worldMap,
                false,
              );
              if (sprouted) hooks.onSprout?.(sprouted);
            }
          }
        }
        continue;
      }
      this.dungs[dWrite++] = d;
    }
    this.dungs.length = dWrite;

    // 2. Plant growth, fruiting, seeding, senescence, and death -> soil humus & detritus
    let pWrite = 0;
    const isWinter = season.id === 'winter';
    const isDrought = eventController.activeEvent.kind === 'drought';

    for (let i = 0; i < this.plants.length; i++) {
      const p = this.plants[i];
      p.age += dt;

      const fert = worldMap.getFertilityAt(p.x, p.y);
      const seasonMult = p.kind === 'kelp_bed' ? season.waterGrowthMult : season.landGrowthMult;
      const climateMult =
        p.kind === 'kelp_bed'
          ? mods.waterFoodMult
          : p.kind === 'cactus'
            ? isDrought
              ? 1.25
              : 0.92
            : mods.landFoodMult;

      const growthRate = p.kind === 'tree' ? 0.036 : 0.052;
      p.growth = Math.min(1, p.growth + dt * growthRate * (0.45 + fert * 0.9) * seasonMult * climateMult);

      if (isDrought && p.kind !== 'cactus' && p.kind !== 'kelp_bed' && fert < 0.35) {
        p.health -= dt * 0.045;
      } else if (p.stage === 'dying') {
        p.health -= dt * 0.14;
      } else {
        p.health = Math.min(1, p.health + dt * 0.03);
      }

      p.stage = stageFromProgress(p.growth, p.age / p.maxAge);

      // Mature & old plants produce local food particles (including larger fruits) and keep terrestrial drops on land
      if (p.stage === 'mature' || p.stage === 'old') {
        p.fruitCooldown -= dt * seasonMult * climateMult;
        if (p.fruitCooldown <= 0) {
          p.fruitCooldown = p.kind === 'tree' ? randRange(10, 17) : randRange(9, 15);
          const ang = randRange(0, Math.PI * 2);
          const dist = randRange(4, p.maxRadius + 10);
          let fx = Math.min(worldMap.width - 12, Math.max(12, p.x + Math.cos(ang) * dist));
          let fy = Math.min(worldMap.height - 12, Math.max(12, p.y + Math.sin(ang) * dist));
          let fb = worldMap.getBiomeAt(fx, fy);

          if (p.kind !== 'kelp_bed' && worldMap.isWaterBiome(fb)) {
            fx = p.x;
            fy = p.y;
            fb = p.biome;
          }

          let foodKind: FoodKind = 'flora';
          let foodEnergy = 36;
          if (p.kind === 'kelp_bed') {
            foodKind = 'kelp';
            foodEnergy = 56;
          } else if (p.kind === 'tree') {
            const roll = Math.random();
            if (roll < 0.6) {
              foodKind = 'fruit';
              foodEnergy = 86;
            } else if (!isWinter && roll < 0.75) {
              foodKind = 'nectar';
              foodEnergy = 30;
            } else {
              foodKind = 'flora';
              foodEnergy = 42;
            }
          } else if (p.kind === 'bush') {
            const roll = Math.random();
            if (roll < 0.35) {
              foodKind = 'fruit';
              foodEnergy = 72;
            } else if (!isWinter && roll < 0.65) {
              foodKind = 'nectar';
              foodEnergy = 28;
            } else {
              foodKind = 'flora';
              foodEnergy = 38;
            }
          } else if (p.kind === 'cactus') {
            if (Math.random() < 0.5) {
              foodKind = 'fruit';
              foodEnergy = 68;
            } else {
              foodKind = 'nectar';
              foodEnergy = 30;
            }
          }
          hooks.onSpawnFood(fx, fy, foodKind, fb, foodEnergy);
        }

        p.seedCooldown -= dt * seasonMult * (0.6 + fert * 0.8);
        if (p.seedCooldown <= 0) {
          p.seedCooldown = p.kind === 'tree' ? randRange(22, 34) : randRange(16, 28);
          if (this.plants.length < MAX_PLANTS && Math.random() < 0.32 + fert * 0.35) {
            const ang = randRange(0, Math.PI * 2);
            const dist = randRange(22, 62);
            const sx = p.x + Math.cos(ang) * dist;
            const sy = p.y + Math.sin(ang) * dist;
            const child = this.tryAddPlant(p.kind, sx, sy, worldMap, false);
            if (child) {
              hooks.onSprout?.(child);
            }
          }
        }
      }

      // Death enriches soil and drops detritus
      if (p.age >= p.maxAge || p.health <= 0) {
        this.deathsTotal++;
        worldMap.addFertility(p.x, p.y, 0.22, 28);
        hooks.onSpawnFood(p.x, p.y, 'detritus', p.biome, 38);
        hooks.onDeath?.(p);
        continue;
      }

      this.plants[pWrite++] = p;
    }
    this.plants.length = pWrite;

    // 3. Relax soil fertility gently back toward baseline biome equilibrium
    worldMap.relaxFertility(dt);

    // 4. Wind/water natural succession pioneer sprouting when plant density is low
    this.pioneerTimer += dt;
    if (this.pioneerTimer >= 2.2) {
      this.pioneerTimer = 0;
      if (this.plants.length < 90) {
        const pt = worldMap.findRandomPointInBiomes(['forest', 'valley', 'grassland', 'swamp', 'desert', 'shallow_water', 'lake'], 60);
        const kind = choosePlantKindForBiome(worldMap.getBiomeAt(pt.x, pt.y));
        if (kind) {
          const sprouted = this.tryAddPlant(kind, pt.x, pt.y, worldMap, false);
          if (sprouted) hooks.onSprout?.(sprouted);
        }
      }
    }
  }
}
