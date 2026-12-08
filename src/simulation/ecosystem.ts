import type { GripInfo } from './abilities.ts';
import {
  chooseSmartAmbushHole,
  chooseSmartWateringHole,
  computeDangerAt,
  computeSmartFleeSteering,
  computeSmartHuntSteering,
  createInitialBrain,
  decayBrainMemory,
  evaluateMemoryForaging,
  rememberDangerSpot,
  rememberFoodSpot,
  shareSocialKnowledge,
} from './brain.ts';
import { ChronicleLog } from './chronicle.ts';
import { FEATURE_BY_ID, getCreatureEpoch } from './evolutionCatalog.ts';
import { FloraSystem } from './flora.ts';
import {
  classifyDiet,
  createPrimordialGenome,
  crossoverAndMutate,
  deriveTraits,
  gaussianRandom,
  geneticDistance,
  mutateGenome,
  randomRange,
} from './genetics.ts';
import { treeCanopyHeight } from './height3d.ts';
import { PlayerController } from './playerController.ts';
import { ReproductionSystem } from './reproduction.ts';
import { SeasonController, seasonLabel } from './seasons.ts';
import { SpatialGrid } from './spatialGrid.ts';
import { SpeciesTracker } from './species.ts';
import type {
  BiomeType,
  BodyPlan,
  Creature,
  CreatureBehavior,
  CreatureBrainState,
  EvolutionFeatureId,
  FoodKind,
  FoodParticle,
  Genome,
  InkCloud,
  NutrientCluster,
  PheromoneMark,
  SimConfig,
  SimEvent,
  SimulationStats,
  SpeciesInfo,
  TargetKind,
  TelemetryPoint,
  WorldEventKind,
} from './types.ts';
import { WorldEventController } from './worldEvents.ts';
import { WorldMap } from './worldMap.ts';

const DEFAULT_CONFIG: SimConfig = {
  mutationRate: 0.12,
  foodAbundance: 1.0,
  autoRepopulate: true,
  maxCreatures: 340,
  baseMaxFood: 360,
};

const MAX_TELEMETRY_POINTS = 180;
const TELEMETRY_INTERVAL = 0.5;
const HARD_FOOD_CAP = 1050;
const MAX_PHEROMONES = 160;
const MAX_INK_CLOUDS = 24;

const WATER_BIOMES: readonly BiomeType[] = ['shallow_water', 'deep_ocean', 'lake'];
const SHALLOW_BIOMES: readonly BiomeType[] = ['shallow_water', 'lake'];
const NECTAR_BIOMES: readonly BiomeType[] = ['grassland', 'valley', 'savanna', 'swamp'];
const FLORA_BIOMES: readonly BiomeType[] = ['forest', 'valley', 'grassland', 'swamp', 'savanna', 'beach'];
const FRUIT_BIOMES: readonly BiomeType[] = ['forest', 'valley', 'savanna', 'grassland', 'swamp'];

function wrapAngleDiff(target: number, current: number): number {
  let diff = target - current;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

export class EcosystemSimulation {
  width: number;
  height: number;
  config: SimConfig;

  readonly worldMap: WorldMap;
  readonly speciesTracker: SpeciesTracker;
  readonly seasonController: SeasonController;
  readonly eventController: WorldEventController;
  readonly floraSystem: FloraSystem;
  readonly reproductionSystem: ReproductionSystem;
  readonly chronicle: ChronicleLog;
  readonly playerController = new PlayerController();

  creatures: Creature[] = [];
  foods: FoodParticle[] = [];
  clusters: NutrientCluster[] = [];
  pheromones: PheromoneMark[] = [];
  inkClouds: InkCloud[] = [];
  telemetryHistory: TelemetryPoint[] = [];
  telemetryVersion = 0;
  unlockedGlobalFeatures = new Set<EvolutionFeatureId>(['cell_nucleus']);
  currentEpoch: 1 | 2 | 3 | 4 | 5 = 1;

  private creatureById = new Map<number, Creature>();
  private creatureGrid: SpatialGrid<Creature>;
  private foodGrid: SpatialGrid<FoodParticle>;
  private nearbyCreaturesScratch: Creature[] = [];
  private nearbyFoodScratch: FoodParticle[] = [];
  private events: SimEvent[] = [];

  private nextCreatureId = 1;
  private nextFoodId = 1;
  private nextClusterId = 1;

  private simTime = 0;
  private planktonAcc = 0;
  private kelpAcc = 0;
  private nectarAcc = 0;
  private floraAcc = 0;
  private fruitAcc = 0;
  private telemetryTimer = 0;
  private preyFreeTimer = 0;
  private avgFertilityCache = 0.5;
  private fertilitySampleTimer = 0;
  private lastSeasonSeen = 'spring';

  drinksTotal = 0;
  ambushKillsTotal = 0;
  birdMarineMeals = 0;
  carrionSpawnedTotal = 0;
  fruitSpawnedTotal = 0;
  alarmCallsTotal = 0;
  packFlanksTotal = 0;
  memoryRecallsTotal = 0;
  dangerAvoidsTotal = 0;

  private maxGeneration = 1;
  private totalBirths = 0;
  private totalDeaths = 0;
  private repopulationCount = 0;
  private lastRepopulationTime = -1;

  private cladeCountsCache: Record<BodyPlan, number> = {
    microbe: 0,
    fish: 0,
    amphibian: 0,
    insect: 0,
    land_vertebrate: 0,
    flier: 0,
  };

  constructor(width: number, height: number, config?: Partial<SimConfig>) {
    this.width = Math.max(300, width);
    this.height = Math.max(260, height);
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.worldMap = new WorldMap(this.width, this.height);
    this.speciesTracker = new SpeciesTracker();
    this.seasonController = new SeasonController();
    this.eventController = new WorldEventController();
    this.floraSystem = new FloraSystem();
    this.reproductionSystem = new ReproductionSystem();
    this.chronicle = new ChronicleLog();
    this.creatureGrid = new SpatialGrid<Creature>(this.width, this.height, 84);
    this.foodGrid = new SpatialGrid<FoodParticle>(this.width, this.height, 72);
    this.reset(this.width, this.height);
  }

  reset(width?: number, height?: number, seed?: number): void {
    if (width !== undefined) this.width = Math.max(300, width);
    if (height !== undefined) this.height = Math.max(260, height);

    this.worldMap.regenerate(this.width, this.height, seed);
    this.speciesTracker.reset();
    this.seasonController.update(0);
    this.eventController.reset();
    this.floraSystem.reset(this.worldMap);
    this.reproductionSystem.reset();
    this.chronicle.reset();
    this.playerController.reset();
    this.creatureGrid.resize(this.width, this.height);
    this.foodGrid.resize(this.width, this.height);

    this.creatures = [];
    this.foods = [];
    this.clusters = [];
    this.pheromones = [];
    this.inkClouds = [];
    this.telemetryHistory = [];
    this.creatureById.clear();
    this.events = [];

    this.unlockedGlobalFeatures = new Set<EvolutionFeatureId>(['cell_nucleus']);
    this.currentEpoch = 1;
    this.nextCreatureId = 1;
    this.nextFoodId = 1;
    this.nextClusterId = 1;
    this.simTime = 0;
    this.planktonAcc = 0;
    this.kelpAcc = 0;
    this.nectarAcc = 0;
    this.floraAcc = 0;
    this.fruitAcc = 0;
    this.telemetryTimer = 0;
    this.preyFreeTimer = 0;
    this.fertilitySampleTimer = 0;
    this.avgFertilityCache = this.worldMap.getAverageLandFertility();
    this.lastSeasonSeen = this.seasonController.state.id;
    this.maxGeneration = 1;
    this.totalBirths = 0;
    this.totalDeaths = 0;
    this.repopulationCount = 0;
    this.lastRepopulationTime = -1;
    this.drinksTotal = 0;
    this.ambushKillsTotal = 0;
    this.birdMarineMeals = 0;
    this.carrionSpawnedTotal = 0;
    this.fruitSpawnedTotal = 0;
    this.alarmCallsTotal = 0;
    this.packFlanksTotal = 0;
    this.memoryRecallsTotal = 0;
    this.dangerAvoidsTotal = 0;

    this.initClusters();

    const areaFactor = this.getAreaFactor();
    const abund = Math.min(1.5, this.config.foodAbundance);
    for (let i = 0; i < Math.round(120 * areaFactor * abund); i++) this.spawnFoodByKind('plankton');
    for (let i = 0; i < Math.round(48 * areaFactor * abund); i++) this.spawnFoodByKind('kelp');
    for (let i = 0; i < Math.round(62 * areaFactor * abund); i++) this.spawnFoodByKind('nectar');
    for (let i = 0; i < Math.round(80 * areaFactor * abund); i++) this.spawnFoodByKind('flora');
    for (let i = 0; i < Math.round(42 * areaFactor * abund); i++) this.spawnFoodByKind('fruit');

    this.seedPrimordialLife(48);
    this.speciesTracker.recountPopulations(this.creatures, this.simTime);
    this.recomputeCladeCounts();
    this.recordTelemetryPoint();

    this.chronicle.add(
      this.simTime,
      this.seasonController.state.year,
      this.seasonController.state.id,
      'evolution',
      'Mini-Erde erwacht: Erste Ur-Zellen besiedeln Meeresküsten und Süßwasserseen.',
    );
  }

  resize(width: number, height: number): void {
    const nextW = Math.max(300, width);
    const nextH = Math.max(260, height);
    if (Math.abs(nextW - this.width) < 2 && Math.abs(nextH - this.height) < 2) return;

    const scaleX = nextW / this.width;
    const scaleY = nextH / this.height;
    this.width = nextW;
    this.height = nextH;

    this.worldMap.regenerate(this.width, this.height, this.worldMap.seed);
    this.creatureGrid.resize(this.width, this.height);
    this.foodGrid.resize(this.width, this.height);

    const margin = Math.min(36, Math.min(this.width, this.height) * 0.12);
    for (const cluster of this.clusters) {
      cluster.x = Math.min(this.width - margin, Math.max(margin, cluster.x * scaleX));
      cluster.y = Math.min(this.height - margin, Math.max(margin, cluster.y * scaleY));
    }
    for (const food of this.foods) {
      food.x = Math.min(this.width - 10, Math.max(10, food.x * scaleX));
      food.y = Math.min(this.height - 10, Math.max(10, food.y * scaleY));
      food.biome = this.worldMap.getBiomeAt(food.x, food.y);
    }
    for (const plant of this.floraSystem.plants) {
      plant.x = Math.min(this.width - 14, Math.max(14, plant.x * scaleX));
      plant.y = Math.min(this.height - 14, Math.max(14, plant.y * scaleY));
      plant.biome = this.worldMap.getBiomeAt(plant.x, plant.y);
    }
    for (const dung of this.floraSystem.dungs) {
      dung.x = Math.min(this.width - 10, Math.max(10, dung.x * scaleX));
      dung.y = Math.min(this.height - 10, Math.max(10, dung.y * scaleY));
      dung.biome = this.worldMap.getBiomeAt(dung.x, dung.y);
    }
    for (const nest of this.reproductionSystem.nests) {
      nest.x = Math.min(this.width - 14, Math.max(14, nest.x * scaleX));
      nest.y = Math.min(this.height - 14, Math.max(14, nest.y * scaleY));
      nest.biome = this.worldMap.getBiomeAt(nest.x, nest.y);
    }
    for (const egg of this.reproductionSystem.eggs) {
      egg.x = Math.min(this.width - 14, Math.max(14, egg.x * scaleX));
      egg.y = Math.min(this.height - 14, Math.max(14, egg.y * scaleY));
    }
    for (const c of this.creatures) {
      const pad = c.traits.radius + 6;
      c.x = Math.min(this.width - pad, Math.max(pad, c.x * scaleX));
      c.y = Math.min(this.height - pad, Math.max(pad, c.y * scaleY));
      c.biome = this.worldMap.getBiomeAt(c.x, c.y);
    }
  }

  triggerWorldEvent(kind: Exclude<WorldEventKind, 'none'>): void {
    const ev = this.eventController.triggerEvent(kind, this.width, this.height);
    this.applyWorldEventBurst(ev.kind, ev.epicX, ev.epicY);
    this.events.push({ type: 'world_event', kind: ev.kind, name: ev.name, x: ev.epicX, y: ev.epicY });
    this.chronicle.add(
      this.simTime,
      this.seasonController.state.year,
      this.seasonController.state.id,
      'climate',
      `${ev.name}: ${ev.description}`,
    );
  }

  executeChronicleCommand(rawText: string): void {
    const text = rawText.trim();
    if (!text) return;
    const lower = text.toLowerCase();
    const { year, id: seasonId } = this.seasonController.state;

    if (lower.includes('regen') || lower.includes('monsun')) {
      this.chronicle.add(this.simTime, year, seasonId, 'user', `Befehl: ${text}`);
      this.triggerWorldEvent('monsoon');
      return;
    }
    if (lower.includes('dürre') || lower.includes('hitze') || lower.includes('sonne')) {
      this.chronicle.add(this.simTime, year, seasonId, 'user', `Befehl: ${text}`);
      this.triggerWorldEvent('drought');
      return;
    }
    if (lower.includes('frost') || lower.includes('kälte') || lower.includes('winter')) {
      this.chronicle.add(this.simTime, year, seasonId, 'user', `Befehl: ${text}`);
      this.triggerWorldEvent('cold_snap');
      return;
    }
    if (lower.includes('algen') || lower.includes('plankton')) {
      this.chronicle.add(this.simTime, year, seasonId, 'user', `Befehl: ${text}`);
      this.triggerWorldEvent('algal_bloom');
      return;
    }
    if (lower.includes('meteor') || lower.includes('komet')) {
      this.chronicle.add(this.simTime, year, seasonId, 'user', `Befehl: ${text}`);
      this.triggerWorldEvent('meteor_surge');
      return;
    }
    if (lower.includes('dünger') || lower.includes('kot') || lower.includes('humus')) {
      for (let i = 0; i < 16; i++) {
        const pt = this.worldMap.findRandomPointInBiomes(['grassland', 'valley', 'savanna', 'desert', 'forest'], 60);
        this.floraSystem.addDung(pt.x, pt.y, 18, this.worldMap.getBiomeAt(pt.x, pt.y));
        this.worldMap.addFertility(pt.x, pt.y, 0.24, 28);
      }
      this.avgFertilityCache = this.worldMap.getAverageLandFertility();
      this.chronicle.add(
        this.simTime,
        year,
        seasonId,
        'user',
        `Befehl "${text}": Organischer Dünger an 16 Stellen ausgebracht.`,
      );
      return;
    }
    if (lower.includes('baum') || lower.includes('wald') || lower.includes('pflanz')) {
      const added = this.floraSystem.plantGrovesAtRandom(this.worldMap, 12);
      this.chronicle.add(
        this.simTime,
        year,
        seasonId,
        'user',
        `Befehl "${text}": ${added} neue Bäume & Sträucher gepflanzt.`,
      );
      return;
    }
    if (lower.includes('wasser') || lower.includes('oase') || lower.includes('quelle')) {
      for (const h of this.worldMap.wateringHoles) {
        h.waterLevel = 1.0;
      }
      let addedHole = false;
      for (let t = 0; t < 18; t++) {
        const pt = this.worldMap.findRandomPointInBiomes(['desert', 'savanna', 'grassland', 'valley'], 56);
        const hole = this.worldMap.addWateringHoleAt(pt.x, pt.y);
        if (hole) {
          this.worldMap.addFertility(hole.x, hole.y, 0.28, hole.shoreRadius + 16);
          addedHole = true;
          break;
        }
      }
      this.chronicle.add(
        this.simTime,
        year,
        seasonId,
        'user',
        addedHole
          ? `Befehl "${text}": Wasserstellen aufgefüllt & eine neue Oase geweckt.`
          : `Befehl "${text}": Alle ${this.worldMap.wateringHoles.length} Wasserstellen bis zum Rand gefüllt.`,
      );
      return;
    }

    // Free observer note stored directly in the chronicle log
    this.chronicle.add(this.simTime, year, seasonId, 'user', `Notiz: ${text}`);
  }

  private applyWorldEventBurst(kind: WorldEventKind, epicX: number, epicY: number): void {
    if (kind === 'algal_bloom') {
      for (let i = 0; i < 45; i++) this.spawnFoodByKind('plankton');
    } else if (kind === 'monsoon') {
      for (let i = 0; i < 35; i++) this.spawnFoodByKind('flora');
      for (let i = 0; i < 20; i++) this.spawnFoodByKind('nectar');
      for (let i = 0; i < 15; i++) this.spawnFoodByKind('fruit');
      for (let i = 0; i < 6; i++) {
        const pt = this.worldMap.findRandomPointInBiomes(['savanna', 'grassland', 'valley'], 50);
        this.worldMap.addFertility(pt.x, pt.y, 0.16, 32);
      }
    } else if (kind === 'meteor_surge') {
      for (let i = 0; i < 20; i++) {
        if (this.foods.length >= HARD_FOOD_CAP) break;
        const ang = randomRange(0, Math.PI * 2);
        const dist = randomRange(6, 65);
        const px = Math.min(this.width - 12, Math.max(12, epicX + Math.cos(ang) * dist));
        const py = Math.min(this.height - 12, Math.max(12, epicY + Math.sin(ang) * dist));
        const biome = this.worldMap.getBiomeAt(px, py);
        this.foods.push({
          id: this.nextFoodId++,
          x: px,
          y: py,
          vx: Math.cos(ang) * randomRange(6, 18),
          vy: Math.sin(ang) * randomRange(6, 18),
          energy: 42,
          maxEnergy: 42,
          radius: 2.7,
          age: 0,
          pulseOffset: randomRange(0, Math.PI * 2),
          userScattered: false,
          kind: 'detritus',
          biome,
        });
      }
    }
  }

  private getAreaFactor(): number {
    return Math.max(0.65, Math.min(1.6, (this.width * this.height) / (1280 * 720)));
  }

  private initClusters(): void {
    for (let i = 0; i < 4; i++) {
      const pt = this.worldMap.findRandomPointInBiomes(i < 3 ? SHALLOW_BIOMES : WATER_BIOMES, 140);
      const angle = randomRange(0, Math.PI * 2);
      const speed = randomRange(7, 15);
      this.clusters.push({
        id: this.nextClusterId++,
        x: pt.x,
        y: pt.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: randomRange(85, 135),
        strength: randomRange(0.9, 1.2),
        driftPhase: randomRange(0, Math.PI * 2),
        habitat: 'water',
      });
    }

    for (let i = 0; i < 5; i++) {
      const pt = this.worldMap.findRandomPointInBiomes(FLORA_BIOMES, 140);
      const angle = randomRange(0, Math.PI * 2);
      const speed = randomRange(2, 5);
      this.clusters.push({
        id: this.nextClusterId++,
        x: pt.x,
        y: pt.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: randomRange(75, 125),
        strength: randomRange(0.85, 1.15),
        driftPhase: randomRange(0, Math.PI * 2),
        habitat: 'land',
      });
    }
  }

  private seedPrimordialLife(count: number): void {
    const g0 = createPrimordialGenome(0);
    const g1 = createPrimordialGenome(1);
    const sp0 = this.speciesTracker.registerSpecies(g0, null, 1, this.simTime);
    const sp1 = this.speciesTracker.registerSpecies(g1, null, 1, this.simTime);

    for (let i = 0; i < count; i++) {
      const useSecond = i % 2 === 1;
      const genome = createPrimordialGenome(useSecond ? 1 : 0);
      const species = useSecond ? sp1 : sp0;
      const targetBiomes: readonly BiomeType[] = i % 4 === 0 ? ['lake'] : ['shallow_water'];
      const pt = this.worldMap.findRandomPointInBiomes(targetBiomes, 120);
      this.spawnCreatureAt(genome, species, pt.x, pt.y, 1, null, {
        sex: i % 2 === 0 ? 'F' : 'M',
        maturity: 1.0,
      });
    }
  }

  private spawnCreatureAt(
    genome: Genome,
    species: SpeciesInfo,
    x: number,
    y: number,
    generation: number,
    parentId: number | null,
    opts?: {
      sex?: 'F' | 'M';
      maturity?: number;
      energy?: number;
      heading?: number;
      behavior?: CreatureBehavior;
      nestId?: number | null;
      parentBrain?: CreatureBrainState;
    },
  ): Creature | null {
    if (this.creatures.length >= this.config.maxCreatures) return null;
    const traits = deriveTraits(genome);
    const pad = Math.max(20, traits.radius + 8);
    const cx = Math.min(this.width - pad, Math.max(pad, x));
    const cy = Math.min(this.height - pad, Math.max(pad, y));
    const heading = opts?.heading ?? randomRange(0, Math.PI * 2);
    const initSpeed = traits.maxSpeed * randomRange(0.35, 0.65);
    const biome = this.worldMap.getBiomeAt(cx, cy);
    const initZ =
      traits.bodyPlan === 'microbe'
        ? -2.5
        : traits.bodyPlan === 'fish'
          ? -4.0
          : traits.bodyPlan === 'flier'
            ? 15
            : 0;

    const creature: Creature = {
      id: this.nextCreatureId++,
      parentId,
      speciesId: species.id,
      generation,
      sex: opts?.sex ?? (Math.random() < 0.5 ? 'F' : 'M'),
      maturity: opts?.maturity ?? 1.0,
      x: cx,
      y: cy,
      z: initZ,
      vz: 0,
      vx: Math.cos(heading) * initSpeed,
      vy: Math.sin(heading) * initSpeed,
      heading,
      swimPhase: randomRange(0, Math.PI * 2),
      genome,
      traits,
      bodyPlan: traits.bodyPlan,
      biome,
      patternStyle: species.patternStyle,
      speciesStyle: { ...species.visual },
      brain: createInitialBrain(traits, opts?.parentBrain),
      energy: opts?.energy ?? traits.reproductionThreshold * randomRange(0.6, 0.82),
      age: opts?.maturity !== undefined && opts.maturity < 1 ? 0 : randomRange(0, 3),
      offspringCount: 0,
      reproductionCooldown: randomRange(2.4, 4.8),
      attackCooldown: opts?.maturity !== undefined && opts.maturity < 1 ? 0.6 : 0,
      hurtFlash: 0,
      isHibernating: false,
      isHiding: false,
      climbingTreeId: null,
      carriedItem: null,
      isPlayerControlled: false,
      sprintTimer: 0,
      sprintCooldown: 0,
      inkCooldown: 0,
      drownTimer: 0,
      pheromoneTimer: 0,
      courtshipTimer: 0,
      courtshipPartnerId: null,
      matingWaitTimer: 0,
      pregnantGenome: null,
      pregnantPartnerSpeciesId: null,
      nestId: opts?.nestId ?? null,
      digestionMeter: 0,
      hydration: 1.0,
      biomeFitness: 1.0,
      behavior: opts?.behavior ?? 'wandering',
      targetX: null,
      targetY: null,
      targetKind: null,
      alive: true,
    };

    creature.biomeFitness = this.computeBiomeFitness(creature, biome);
    this.creatures.push(creature);
    this.creatureById.set(creature.id, creature);
    this.recordUnlockedFeatures(creature);
    return creature;
  }

  private recordUnlockedFeatures(c: Creature): void {
    const features = c.traits.activeFeatures;
    for (let i = 0; i < features.length; i++) {
      const fid = features[i];
      if (!this.unlockedGlobalFeatures.has(fid)) {
        this.unlockedGlobalFeatures.add(fid);
        const def = FEATURE_BY_ID.get(fid);
        if (def) {
          if (def.epoch > this.currentEpoch) {
            this.currentEpoch = def.epoch;
          }
          this.events.push({ type: 'milestone', featureName: def.name, epoch: def.epoch });
          this.chronicle.add(
            this.simTime,
            this.seasonController.state.year,
            this.seasonController.state.id,
            'evolution',
            `Epoche ${def.epoch}: Neues Merkmal „${def.name}“ entstanden!`,
          );
        }
      }
    }
    const creatureEpoch = getCreatureEpoch(c.genome);
    if (creatureEpoch > this.currentEpoch) {
      this.currentEpoch = creatureEpoch;
    }
  }

  private spawnFoodByKind(kind: FoodKind): void {
    if (this.foods.length >= HARD_FOOD_CAP) return;

    const targetHabitat = kind === 'plankton' || kind === 'kelp' ? 'water' : 'land';
    const matchingClusters = this.clusters.filter((cl) => cl.habitat === targetHabitat);

    let x = 0;
    let y = 0;
    let found = false;

    if (kind !== 'kelp' && matchingClusters.length > 0 && Math.random() < 0.78) {
      const cl = matchingClusters[Math.floor(Math.random() * matchingClusters.length)];
      for (let t = 0; t < 6; t++) {
        const cx = Math.min(this.width - 14, Math.max(14, cl.x + gaussianRandom() * cl.radius * 0.48));
        const cy = Math.min(this.height - 14, Math.max(14, cl.y + gaussianRandom() * cl.radius * 0.48));
        const biome = this.worldMap.getBiomeAt(cx, cy);
        if (kind === 'plankton' && this.worldMap.isWaterBiome(biome)) {
          x = cx;
          y = cy;
          found = true;
          break;
        }
        if (kind === 'nectar' && NECTAR_BIOMES.includes(biome)) {
          x = cx;
          y = cy;
          found = true;
          break;
        }
        if (kind === 'fruit' && FRUIT_BIOMES.includes(biome)) {
          x = cx;
          y = cy;
          found = true;
          break;
        }
        if (kind === 'flora' && this.worldMap.isLandBiome(biome) && biome !== 'mountain') {
          x = cx;
          y = cy;
          found = true;
          break;
        }
      }
    }

    if (!found) {
      const biomes =
        kind === 'kelp'
          ? SHALLOW_BIOMES
          : kind === 'plankton'
            ? Math.random() < 0.72
              ? SHALLOW_BIOMES
              : WATER_BIOMES
            : kind === 'nectar'
              ? NECTAR_BIOMES
              : kind === 'fruit'
                ? FRUIT_BIOMES
                : FLORA_BIOMES;
      const pt = this.worldMap.findRandomPointInBiomes(biomes, 36);
      x = pt.x;
      y = pt.y;
    }

    const biome = this.worldMap.getBiomeAt(x, y);
    const energy =
      kind === 'fruit'
        ? randomRange(74, 108)
        : kind === 'kelp'
          ? randomRange(48, 72)
          : kind === 'flora'
            ? randomRange(34, 46)
            : kind === 'nectar'
              ? randomRange(26, 36)
              : randomRange(18, 26);

    const radius =
      kind === 'fruit'
        ? randomRange(4.1, 5.5)
        : kind === 'kelp'
          ? randomRange(3.4, 4.6)
          : kind === 'nectar'
            ? randomRange(2.1, 2.8)
            : kind === 'plankton'
              ? randomRange(1.1, 1.7)
              : 2.2 + ((energy - 26) / 22) * 1.2;

    if (kind === 'fruit') this.fruitSpawnedTotal++;
    this.foods.push({
      id: this.nextFoodId++,
      x,
      y,
      vx: kind === 'plankton' ? randomRange(-4, 4) : 0,
      vy: kind === 'plankton' ? randomRange(-4, 4) : 0,
      energy,
      maxEnergy: energy,
      radius,
      age: 0,
      pulseOffset: randomRange(0, Math.PI * 2),
      userScattered: false,
      kind,
      biome,
    });
  }

  scatterFood(x: number, y: number, count = 3, spread = 24): void {
    const centerBiome = this.worldMap.getBiomeAt(x, y);
    const centerKind: FoodKind = this.worldMap.isWaterBiome(centerBiome) ? 'plankton' : 'flora';

    for (let i = 0; i < count; i++) {
      if (this.foods.length >= HARD_FOOD_CAP) break;
      const angle = randomRange(0, Math.PI * 2);
      const dist = Math.abs(gaussianRandom()) * spread * 0.55;
      const px = Math.min(this.width - 12, Math.max(12, x + Math.cos(angle) * dist));
      const py = Math.min(this.height - 12, Math.max(12, y + Math.sin(angle) * dist));
      const biome = this.worldMap.getBiomeAt(px, py);
      const kind: FoodKind = this.worldMap.isWaterBiome(biome)
        ? (biome === 'shallow_water' || biome === 'lake') && Math.random() < 0.3
          ? 'kelp'
          : 'plankton'
        : FRUIT_BIOMES.includes(biome) && Math.random() < 0.25
          ? 'fruit'
          : (biome === 'grassland' || biome === 'valley') && Math.random() < 0.35
            ? 'nectar'
            : 'flora';
      const energy =
        kind === 'fruit'
          ? randomRange(74, 102)
          : kind === 'kelp'
            ? randomRange(48, 68)
            : kind === 'plankton'
              ? randomRange(18, 26)
              : kind === 'nectar'
                ? randomRange(26, 36)
                : randomRange(32, 44);
      const radius =
        kind === 'fruit'
          ? randomRange(4.1, 5.4)
          : kind === 'kelp'
            ? randomRange(3.4, 4.5)
            : kind === 'plankton'
              ? randomRange(1.1, 1.7)
              : kind === 'nectar'
                ? randomRange(2.1, 2.8)
                : 2.3 + ((energy - 30) / 16) * 1.1;

      if (kind === 'fruit') this.fruitSpawnedTotal++;
      this.foods.push({
        id: this.nextFoodId++,
        x: px,
        y: py,
        vx: kind === 'plankton' ? Math.cos(angle) * randomRange(4, 14) : 0,
        vy: kind === 'plankton' ? Math.sin(angle) * randomRange(4, 14) : 0,
        energy,
        maxEnergy: energy,
        radius,
        age: 0,
        pulseOffset: randomRange(0, Math.PI * 2),
        userScattered: true,
        kind,
        biome,
      });
    }

    this.events.push({ type: 'scatter', x, y, kind: centerKind });
  }

  findCreatureAt(x: number, y: number, extraHitRadius = 12): Creature | null {
    let best: Creature | null = null;
    let bestDistSq = Infinity;

    for (let i = 0; i < this.creatures.length; i++) {
      const c = this.creatures[i];
      if (!c.alive) continue;
      const hitRadius = Math.max(c.traits.radius + extraHitRadius, 20);
      const dx = c.x - x;
      const dy = c.y - y;
      const distSq = dx * dx + dy * dy;
      if (distSq <= hitRadius * hitRadius && distSq < bestDistSq) {
        best = c;
        bestDistSq = distSq;
      }
    }
    return best;
  }

  findLivingCreatureBySpecies(speciesId: number): Creature | null {
    for (let i = 0; i < this.creatures.length; i++) {
      const c = this.creatures[i];
      if (c.alive && c.speciesId === speciesId) return c;
    }
    return null;
  }

  getCreatureById(id: number): Creature | undefined {
    return this.creatureById.get(id);
  }

  drainEvents(): SimEvent[] {
    if (this.events.length === 0) return [];
    const copy = this.events.slice();
    this.events.length = 0;
    return copy;
  }

  step(dt: number): void {
    this.simTime += dt;
    const season = this.seasonController.update(this.simTime);
    if (season.id !== this.lastSeasonSeen) {
      this.lastSeasonSeen = season.id;
      this.chronicle.add(
        this.simTime,
        season.year,
        season.id,
        'climate',
        `Jahr ${season.year}: ${seasonLabel(season.id)} beginnt (${Math.round(season.temperatureC)} °C).`,
        8,
      );
    }

    const triggeredEvent = this.eventController.step(dt, this.width, this.height);
    if (triggeredEvent) {
      this.applyWorldEventBurst(triggeredEvent.kind, triggeredEvent.epicX, triggeredEvent.epicY);
      this.events.push({
        type: 'world_event',
        kind: triggeredEvent.kind,
        name: triggeredEvent.name,
        x: triggeredEvent.epicX,
        y: triggeredEvent.epicY,
      });
      this.chronicle.add(
        this.simTime,
        season.year,
        season.id,
        'climate',
        `${triggeredEvent.name}: ${triggeredEvent.description}`,
      );
    }

    this.updateClusters(dt);
    const activeEventKind = this.eventController.activeEvent.kind;
    this.worldMap.updateWateringHoles(dt, activeEventKind, season.id);
    this.floraSystem.step(dt, this.worldMap, season, this.eventController, {
      onSpawnFood: (fx, fy, kind, biome, energy) => {
        if (this.foods.length >= HARD_FOOD_CAP) return;
        const kindCap =
          kind === 'flora'
            ? 230
            : kind === 'nectar'
              ? 160
              : kind === 'kelp'
                ? 115
                : kind === 'fruit'
                  ? 125
                  : kind === 'carrion'
                    ? 75
                    : kind === 'detritus'
                      ? 120
                      : 240;
        let sameKind = 0;
        for (let i = 0; i < this.foods.length; i++) {
          if (this.foods[i].kind === kind) sameKind++;
        }
        if (sameKind >= kindCap) return;
        if (kind === 'fruit') this.fruitSpawnedTotal++;
        this.foods.push({
          id: this.nextFoodId++,
          x: fx,
          y: fy,
          vx: 0,
          vy: 0,
          energy,
          maxEnergy: energy,
          radius:
            kind === 'fruit'
              ? 4.2 + Math.min(1.4, Math.max(0, (energy - 70) / 30))
              : kind === 'kelp'
                ? 3.8
                : kind === 'nectar'
                  ? 2.4
                  : 2.6,
          age: 0,
          pulseOffset: randomRange(0, Math.PI * 2),
          userScattered: false,
          kind,
          biome,
        });
      },
      onSprout: (plant) => {
        this.events.push({ type: 'plant_sprout', x: plant.x, y: plant.y, kind: plant.kind });
        const plantName =
          plant.kind === 'tree'
            ? 'Junger Baum'
            : plant.kind === 'cactus'
              ? 'Wüstenkaktus'
              : plant.kind === 'reed'
                ? 'Sumpfschilf'
                : plant.kind === 'kelp_bed'
                  ? 'Unterwasser-Kelp'
                  : 'Blütenstrauch';
        this.chronicle.add(
          this.simTime,
          season.year,
          season.id,
          'flora',
          `${plantName} sprießt auf fruchtbarem Boden.`,
          18,
        );
      },
      onDeath: (plant) => {
        this.events.push({ type: 'plant_death', x: plant.x, y: plant.y, kind: plant.kind });
        if (plant.kind === 'tree') {
          this.chronicle.add(
            this.simTime,
            season.year,
            season.id,
            'flora',
            'Alter Baum abgestorben — reichert Boden mit Humus an.',
            24,
          );
        }
      },
    });
    this.updateFoodSpawning(dt);
    this.updateFoodMotion(dt);
    this.updatePheromonesAndInk(dt);

    for (let i = 0; i < this.worldMap.wateringHoles.length; i++) {
      this.worldMap.wateringHoles[i].drinkersCount = 0;
    }

    this.creatureGrid.clear();
    for (let i = 0; i < this.creatures.length; i++) {
      const c = this.creatures[i];
      if (c.alive) this.creatureGrid.insert(c);
    }
    this.foodGrid.clear();
    for (let i = 0; i < this.foods.length; i++) {
      const f = this.foods[i];
      if (f.energy > 0) this.foodGrid.insert(f);
    }

    this.recomputeCladeCounts();

    const newOffspring: Creature[] = [];
    const currentCount = this.creatures.length;

    for (let i = 0; i < currentCount; i++) {
      const c = this.creatures[i];
      if (!c.alive) continue;

      c.age += dt;
      c.maturity = Math.min(1, c.maturity + dt / 12);
      if (c.reproductionCooldown > 0) c.reproductionCooldown = Math.max(0, c.reproductionCooldown - dt);
      if (c.attackCooldown > 0) c.attackCooldown = Math.max(0, c.attackCooldown - dt);
      if (c.hurtFlash > 0) c.hurtFlash = Math.max(0, c.hurtFlash - dt);
      if (c.sprintTimer > 0) c.sprintTimer = Math.max(0, c.sprintTimer - dt);
      if (c.sprintCooldown > 0) c.sprintCooldown = Math.max(0, c.sprintCooldown - dt);
      if (c.inkCooldown > 0) c.inkCooldown = Math.max(0, c.inkCooldown - dt);
      if (c.drownTimer > 0) c.drownTimer = Math.max(0, c.drownTimer - dt);
      if (c.pheromoneTimer > 0) c.pheromoneTimer = Math.max(0, c.pheromoneTimer - dt);
      if (c.courtshipTimer > 0) c.courtshipTimer = Math.max(0, c.courtshipTimer - dt);

      if (
        c.bodyPlan === 'land_vertebrate' ||
        c.bodyPlan === 'flier' ||
        (c.bodyPlan === 'amphibian' && !this.worldMap.isWaterBiome(c.biome))
      ) {
        if (activeEventKind === 'monsoon') {
          c.hydration = Math.min(1, c.hydration + 0.08 * dt);
        } else {
          let thirstRate = c.bodyPlan === 'flier' ? 0.022 : c.bodyPlan === 'amphibian' ? 0.021 : 0.026;
          if (c.biome === 'desert') thirstRate *= 1.45;
          else if (c.biome === 'savanna') thirstRate *= 1.22;
          else if (c.biome === 'swamp') thirstRate *= 0.4;
          if (season.id === 'summer') thirstRate *= 1.18;
          else if (season.id === 'winter') thirstRate *= 0.72;
          if (activeEventKind === 'drought') thirstRate *= 1.38;
          if (c.isHibernating) thirstRate *= 0.14;
          if (c.genome.diet < 0.35) thirstRate *= 1.1;
          thirstRate *= c.traits.waterRetentionFactor;
          c.hydration = Math.max(0, c.hydration - thirstRate * dt);
        }
      } else {
        c.hydration = Math.min(1, c.hydration + 0.35 * dt);
      }

      decayBrainMemory(c.brain, dt);
      if (
        c.traits.activeFeatures.includes('photosynthesis_plastids') &&
        season.id !== 'winter' &&
        this.worldMap.isWaterBiome(c.biome)
      ) {
        c.energy = Math.min(c.traits.maxEnergy, c.energy + 1.6 * dt);
      }

      c.biomeFitness = this.computeBiomeFitness(c, c.biome);

      if (c.isPlayerControlled) {
        c.isHibernating = false;
        this.playerController.stepControlledCreature(this, c, dt);
      } else {
        this.updateHibernationState(c);
        if (!c.isHibernating) {
          this.steerAndMoveCreature(c, dt);
        } else {
          c.vx = 0;
          c.vy = 0;
          c.behavior = 'hibernating';
          c.targetX = null;
          c.targetY = null;
          c.targetKind = null;
          c.brain.lastThought = 'Ruhephase (Winterschlaf)';
        }
        this.updateAiAltitude(c, dt);
      }

      this.applyMetabolismAndEnvironment(c, dt);

      if (c.energy <= 0) {
        this.killCreature(c);
        continue;
      }

      if (!c.isHibernating && !c.isPlayerControlled) {
        this.handleFeedingAndPredation(c);
      }

      const cladeCount = this.cladeCountsCache[c.bodyPlan];
      const cladeDominance = currentCount > 28 ? cladeCount / currentCount : 0;
      const canSplitWithBalance =
        currentCount >= 120
          ? cladeDominance < 0.42
          : cladeDominance < 0.4 || (Math.random() < 0.08 && c.energy >= c.traits.maxEnergy * 0.85);
      const canLiveBirthWithBalance = currentCount < 120 || cladeDominance < 0.42;
      const effectiveReproThreshold =
        currentCount > 24 && cladeCount <= 10
          ? c.traits.reproductionThreshold * 0.8
          : c.traits.reproductionThreshold;

      // Live birth for courting species without nests, or facultative self-fertilization fallback
      if (
        c.alive &&
        !c.isHibernating &&
        canLiveBirthWithBalance &&
        c.pregnantGenome !== null &&
        !c.traits.canBuildNest &&
        this.creatures.length + newOffspring.length < this.config.maxCreatures
      ) {
        const child = this.reproduceCreature(c, c.pregnantGenome);
        c.pregnantGenome = null;
        c.pregnantPartnerSpeciesId = null;
        newOffspring.push(child);
      } else if (
        c.alive &&
        !c.isHibernating &&
        canSplitWithBalance &&
        c.maturity >= 0.9 &&
        c.energy >= effectiveReproThreshold &&
        c.age >= 5.2 &&
        c.reproductionCooldown <= 0 &&
        this.creatures.length + newOffspring.length < this.config.maxCreatures
      ) {
        if (!c.traits.canCourt) {
          const child = this.reproduceCreature(c);
          newOffspring.push(child);
        } else if (c.pregnantGenome === null && c.matingWaitTimer >= 16) {
          // Facultative parthenogenesis fallback for isolated pioneers
          const selfGenome = mutateGenome(c.genome, this.config.mutationRate, c.age);
          c.matingWaitTimer = 0;
          if (c.traits.canBuildNest) {
            c.pregnantGenome = selfGenome;
          } else {
            const child = this.reproduceCreature(c, selfGenome);
            newOffspring.push(child);
          }
        }
      }
    }

    if (newOffspring.length > 0) {
      for (let i = 0; i < newOffspring.length; i++) {
        const child = newOffspring[i];
        this.creatures.push(child);
        this.creatureById.set(child.id, child);
      }
    }

    // Incubate eggs in nests and hatch new young
    this.reproductionSystem.step(dt, this.creatures, season, (egg, nest) => {
      if (this.creatures.length >= this.config.maxCreatures) return;
      const traits = deriveTraits(egg.genome);
      if (this.creatures.length >= 120 && this.cladeCountsCache[traits.bodyPlan] / this.creatures.length >= 0.42) {
        return;
      }
      const { species, isNewSpecies } = this.speciesTracker.resolveSpecies(
        egg.speciesId,
        egg.genome,
        (this.speciesTracker.getSpecies(egg.speciesId)?.foundedGeneration ?? 1) + 1,
        this.simTime,
      );
      const hatchCoords = this.findSafeHabitatSpawn(
        egg.x,
        egg.y,
        traits.radius + 5,
        traits.bodyPlan,
        traits.canSwim,
        egg.x,
        egg.y,
      );
      const parentGen = Math.max(
        1,
        this.speciesTracker.getSpecies(egg.speciesId)?.foundedGeneration ?? 1,
      );
      const parentBrain = nest ? this.creatureById.get(nest.ownerId)?.brain : undefined;
      const child = this.spawnCreatureAt(
        egg.genome,
        species,
        hatchCoords.x,
        hatchCoords.y,
        Math.max(parentGen + 1, this.maxGeneration > 2 ? Math.min(this.maxGeneration, parentGen + 2) : 2),
        null,
        {
          maturity: 0.62,
          energy: traits.maxEnergy * 0.42,
          nestId: nest?.id ?? null,
          parentBrain,
        },
      );
      if (child) {
        this.totalBirths++;
        if (child.generation > this.maxGeneration) this.maxGeneration = child.generation;
        this.events.push({
          type: 'hatch',
          x: child.x,
          y: child.y,
          diet: child.genome.diet,
          hueShift: child.genome.hueShift,
          radius: child.traits.radius,
        });
        if (isNewSpecies) {
          this.events.push({ type: 'speciation', speciesName: species.name, x: child.x, y: child.y });
          this.chronicle.add(
            this.simTime,
            season.year,
            season.id,
            'evolution',
            `Neue Art „${species.name}“ aus Gelege geschlüpft!`,
            8,
          );
        } else {
          this.chronicle.add(
            this.simTime,
            season.year,
            season.id,
            'nest',
            `Jungtier (${species.name}) aus Nest geschlüpft.`,
            14,
          );
        }
      }
    });

    this.playerController.tickTimers(this, dt);
    this.sweepDeadEntities();
    this.checkAutoRepopulation(dt);
    this.speciesTracker.recountPopulations(this.creatures, this.simTime);
    this.recomputeCladeCounts();

    this.fertilitySampleTimer += dt;
    if (this.fertilitySampleTimer >= 1.2) {
      this.fertilitySampleTimer = 0;
      this.avgFertilityCache = this.worldMap.getAverageLandFertility();
    }

    this.telemetryTimer += dt;
    if (this.telemetryTimer >= TELEMETRY_INTERVAL) {
      this.telemetryTimer -= TELEMETRY_INTERVAL;
      this.recordTelemetryPoint();
    }
  }

  private computeBiomeFitness(c: Creature, biome: BiomeType): number {
    const plan = c.bodyPlan;
    if (plan === 'microbe' || plan === 'fish') {
      return this.worldMap.isWaterBiome(biome) ? 1.1 : 0.35;
    }
    if (plan === 'insect') {
      if (this.worldMap.isWaterBiome(biome)) return 0.2;
      if (biome === 'desert') return 0.65 + c.traits.desertTolerance * 0.45;
      if (biome === 'swamp' || biome === 'valley' || biome === 'grassland') return 1.1;
      if (biome === 'mountain') return 0.72;
      return 1.0;
    }
    if (plan === 'amphibian') {
      if (biome === 'swamp' || biome === 'lake' || biome === 'shallow_water' || biome === 'beach') return 1.16;
      if (biome === 'desert') return 0.45 + c.traits.desertTolerance * 0.45;
      return 0.9;
    }
    if (plan === 'flier') {
      if (biome === 'forest' || biome === 'valley') return 1.12;
      if (biome === 'desert') return 0.72 + c.traits.desertTolerance * 0.38;
      return 1.0;
    }
    // land_vertebrate
    if (biome === 'desert') return 0.58 + c.traits.desertTolerance * 0.58 - c.genome.insulation * 0.25;
    if (biome === 'swamp') return 0.85 - c.genome.armor * 0.2;
    if (biome === 'mountain') return 0.72 + c.traits.coldTolerance * 0.42;
    if (biome === 'valley' || biome === 'forest' || biome === 'grassland') return 1.08;
    return 1.0;
  }

  private getLocalTempC(c: Creature): number {
    const season = this.seasonController.state;
    const mods = this.eventController.getModifiers();
    if (this.worldMap.isWaterBiome(c.biome)) {
      return season.waterTempC + mods.tempOffsetC * 0.35;
    }
    let biomeDelta = 0;
    if (c.biome === 'mountain') biomeDelta = -8;
    else if (c.biome === 'desert') biomeDelta = 11;
    else if (c.biome === 'savanna') biomeDelta = 5.5;
    else if (c.biome === 'valley') biomeDelta = 1.5;
    else if (c.biome === 'swamp') biomeDelta = 1.0;
    else if (c.biome === 'forest') biomeDelta = -1.5;
    return season.temperatureC + mods.tempOffsetC + biomeDelta;
  }

  private updateHibernationState(c: Creature): void {
    if (!c.traits.canHibernate || this.worldMap.isWaterBiome(c.biome)) {
      c.isHibernating = false;
      return;
    }
    const season = this.seasonController.state;
    const localTemp = this.getLocalTempC(c);

    if (c.isHibernating) {
      if (season.id === 'spring' || localTemp > 6 || c.hurtFlash > 0) {
        c.isHibernating = false;
      }
    } else if (
      (season.id === 'winter' || localTemp < 2) &&
      c.energy < c.traits.maxEnergy * 0.8 &&
      c.hurtFlash <= 0
    ) {
      c.isHibernating = true;
    }
  }

  private updatePheromonesAndInk(dt: number): void {
    let pWrite = 0;
    for (let i = 0; i < this.pheromones.length; i++) {
      const p = this.pheromones[i];
      p.age += dt;
      if (p.age < p.maxAge) {
        this.pheromones[pWrite++] = p;
      }
    }
    this.pheromones.length = pWrite;

    let iWrite = 0;
    for (let i = 0; i < this.inkClouds.length; i++) {
      const ink = this.inkClouds[i];
      ink.age += dt;
      if (ink.age < ink.maxAge) {
        this.inkClouds[iWrite++] = ink;
      }
    }
    this.inkClouds.length = iWrite;
  }

  private updateClusters(dt: number): void {
    const margin = Math.min(60, Math.min(this.width, this.height) * 0.18);
    for (let i = 0; i < this.clusters.length; i++) {
      const cl = this.clusters[i];
      cl.driftPhase += dt * 0.42;
      const turn = Math.sin(cl.driftPhase) * 0.4 * dt;
      const cosT = Math.cos(turn);
      const sinT = Math.sin(turn);
      const nvx = cl.vx * cosT - cl.vy * sinT;
      const nvy = cl.vx * sinT + cl.vy * cosT;
      cl.vx = nvx;
      cl.vy = nvy;

      const nx = cl.x + cl.vx * dt;
      const ny = cl.y + cl.vy * dt;
      const biome = this.worldMap.getBiomeAt(nx, ny);
      const matchesHabitat =
        cl.habitat === 'water'
          ? this.worldMap.isWaterBiome(biome)
          : this.worldMap.isLandBiome(biome) && biome !== 'mountain';

      if (matchesHabitat) {
        cl.x = nx;
        cl.y = ny;
      } else {
        const grad = this.worldMap.getGradientAt(nx, ny);
        const dir = cl.habitat === 'water' ? -1 : 1;
        if (Math.hypot(grad.gx, grad.gy) > 0.001) {
          const speed = Math.hypot(cl.vx, cl.vy);
          const ang = Math.atan2(grad.gy * dir, grad.gx * dir) + randomRange(-0.4, 0.4);
          cl.vx = Math.cos(ang) * speed;
          cl.vy = Math.sin(ang) * speed;
        } else {
          cl.vx = -cl.vx;
          cl.vy = -cl.vy;
        }
      }

      if (cl.x < margin) {
        cl.x = margin;
        cl.vx = Math.abs(cl.vx);
      } else if (cl.x > this.width - margin) {
        cl.x = this.width - margin;
        cl.vx = -Math.abs(cl.vx);
      }
      if (cl.y < margin) {
        cl.y = margin;
        cl.vy = Math.abs(cl.vy);
      } else if (cl.y > this.height - margin) {
        cl.y = this.height - margin;
        cl.vy = -Math.abs(cl.vy);
      }
    }
  }

  private updateFoodSpawning(dt: number): void {
    const areaFactor = this.getAreaFactor();
    const abund = this.config.foodAbundance;
    const season = this.seasonController.state;
    const mods = this.eventController.getModifiers();

    const planktonCap = Math.min(240, Math.round(130 * abund * areaFactor * Math.max(0.6, season.waterGrowthMult)));
    const kelpCap = Math.min(110, Math.round(62 * abund * areaFactor));
    const nectarCap = Math.min(165, Math.round(92 * abund * areaFactor * Math.max(0.35, season.nectarMult)));
    const floraCap = Math.min(240, Math.round(135 * abund * areaFactor * Math.max(0.48, season.landGrowthMult)));
    const fruitCap = Math.min(110, Math.round(60 * abund * areaFactor * Math.max(0.45, season.landGrowthMult)));

    let planktonCount = 0;
    let kelpCount = 0;
    let nectarCount = 0;
    let floraCount = 0;
    let fruitCount = 0;

    for (let i = 0; i < this.foods.length; i++) {
      const f = this.foods[i];
      if (f.kind === 'plankton') planktonCount++;
      else if (f.kind === 'kelp') kelpCount++;
      else if (f.kind === 'nectar') nectarCount++;
      else if (f.kind === 'flora') floraCount++;
      else if (f.kind === 'fruit') fruitCount++;
    }

    if (planktonCount < planktonCap) {
      this.planktonAcc += 6.4 * abund * areaFactor * season.waterGrowthMult * mods.waterFoodMult * dt;
      while (this.planktonAcc >= 1 && planktonCount < planktonCap) {
        this.planktonAcc -= 1;
        this.spawnFoodByKind('plankton');
        planktonCount++;
      }
    } else {
      this.planktonAcc = 0;
    }

    if (kelpCount < kelpCap) {
      this.kelpAcc += 2.6 * abund * areaFactor * season.waterGrowthMult * mods.waterFoodMult * dt;
      while (this.kelpAcc >= 1 && kelpCount < kelpCap) {
        this.kelpAcc -= 1;
        this.spawnFoodByKind('kelp');
        kelpCount++;
      }
    } else {
      this.kelpAcc = 0;
    }

    if (nectarCount < nectarCap) {
      this.nectarAcc += 4.6 * abund * areaFactor * season.nectarMult * mods.nectarFoodMult * dt;
      while (this.nectarAcc >= 1 && nectarCount < nectarCap) {
        this.nectarAcc -= 1;
        this.spawnFoodByKind('nectar');
        nectarCount++;
      }
    } else {
      this.nectarAcc = 0;
    }

    if (floraCount < floraCap) {
      this.floraAcc += 5.8 * abund * areaFactor * season.landGrowthMult * mods.landFoodMult * dt;
      while (this.floraAcc >= 1 && floraCount < floraCap) {
        this.floraAcc -= 1;
        this.spawnFoodByKind('flora');
        floraCount++;
      }
    } else {
      this.floraAcc = 0;
    }

    if (fruitCount < fruitCap) {
      this.fruitAcc += 2.8 * abund * areaFactor * season.landGrowthMult * mods.landFoodMult * dt;
      while (this.fruitAcc >= 1 && fruitCount < fruitCap) {
        this.fruitAcc -= 1;
        this.spawnFoodByKind('fruit');
        fruitCount++;
      }
    } else {
      this.fruitAcc = 0;
    }
  }

  private updateFoodMotion(dt: number): void {
    const damping = Math.exp(-2.2 * dt);
    const winterDecay = this.seasonController.state.id === 'winter';
    for (let i = 0; i < this.foods.length; i++) {
      const f = this.foods[i];
      f.age += dt;
      if (
        !f.userScattered &&
        (((f.kind === 'nectar' || f.kind === 'flora' || f.kind === 'detritus') &&
          (f.age > 115 || (winterDecay && f.kind !== 'detritus' && f.age > 75))) ||
          ((f.kind === 'fruit' || f.kind === 'carrion') && f.age > 85))
      ) {
        f.energy = 0;
        continue;
      }
      if (f.vx !== 0 || f.vy !== 0) {
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        f.vx *= damping;
        f.vy *= damping;

        if (f.x < 10) {
          f.x = 10;
          f.vx = Math.abs(f.vx) * 0.5;
        } else if (f.x > this.width - 10) {
          f.x = this.width - 10;
          f.vx = -Math.abs(f.vx) * 0.5;
        }
        if (f.y < 10) {
          f.y = 10;
          f.vy = Math.abs(f.vy) * 0.5;
        } else if (f.y > this.height - 10) {
          f.y = this.height - 10;
          f.vy = -Math.abs(f.vy) * 0.5;
        }
      }
    }
  }

  private canEnterBiome(c: Creature, elev: number, biome: BiomeType): boolean {
    const plan = c.bodyPlan;
    const isWater = this.worldMap.isWaterBiome(biome);
    if (plan === 'microbe' || plan === 'fish') return isWater;
    if (plan === 'amphibian') return isWater ? elev >= 0.24 : elev <= 0.76;
    if (plan === 'insect') return !isWater && elev <= 0.77; // Strictly non-swimming!
    if (plan === 'land_vertebrate') {
      const maxElev = c.traits.activeFeatures.includes('fur_plumage') ? 0.9 : 0.78;
      return !isWater && elev <= maxElev;
    }
    return true; // flier
  }

  private getTerrainSpeedFactor(c: Creature, biome: BiomeType): number {
    const plan = c.bodyPlan;
    const isWater = this.worldMap.isWaterBiome(biome);
    if (plan === 'flier') {
      return biome === 'mountain' ? 0.92 : 1.0;
    }
    if (plan === 'microbe' || plan === 'fish') {
      if (!isWater) return 0.28;
      return biome === 'lake' ? 1.02 : 1.0;
    }
    if (plan === 'insect') {
      if (isWater) return 0.18; // Drowning flail
      if (biome === 'mountain') return 0.58;
      if (biome === 'swamp') return 0.86;
      if (biome === 'desert') return 0.88 + c.traits.desertTolerance * 0.12;
      if (biome === 'forest') return 0.94;
      return 1.0;
    }
    if (plan === 'amphibian') {
      if (biome === 'mountain') return 0.6;
      if (biome === 'desert') return 0.64 + c.traits.desertTolerance * 0.22;
      if (biome === 'shallow_water' || biome === 'lake' || biome === 'swamp' || biome === 'beach') return 1.05;
      if (biome === 'valley') return 0.96;
      return 0.88;
    }
    // land_vertebrate
    if (isWater) return 0.32;
    if (biome === 'mountain') return c.traits.activeFeatures.includes('fur_plumage') ? 0.84 : 0.58;
    if (biome === 'swamp') return Math.max(0.68, 0.82 - c.genome.armor * 0.16);
    if (biome === 'desert') return 0.78 + c.traits.desertTolerance * 0.22;
    if (biome === 'forest') return 0.88;
    if (biome === 'valley' || biome === 'grassland') return 1.04;
    return 1.0;
  }

  private isFoodAccessible(c: Creature, food: FoodParticle): boolean {
    const plan = c.bodyPlan;
    const isWater = this.worldMap.isWaterBiome(food.biome);
    if (plan === 'microbe') {
      return isWater && (food.kind === 'plankton' || food.kind === 'detritus');
    }
    if (plan === 'fish') {
      return (
        isWater &&
        ((food.kind === 'plankton' && c.traits.radius <= 8.5) ||
          food.kind === 'kelp' ||
          food.kind === 'detritus' ||
          (food.kind === 'carrion' && c.genome.diet >= 0.35))
      );
    }
    if (plan === 'amphibian') {
      return (
        food.kind === 'kelp' ||
        food.kind === 'flora' ||
        food.kind === 'fruit' ||
        food.kind === 'detritus' ||
        (food.kind === 'carrion' && c.genome.diet >= 0.3) ||
        (food.kind === 'plankton' && c.traits.radius < 7.2)
      );
    }
    if (plan === 'insect') {
      return (
        !isWater &&
        (food.kind === 'nectar' || food.kind === 'flora' || food.kind === 'fruit' || food.kind === 'detritus')
      );
    }
    if (plan === 'land_vertebrate') {
      return (
        !isWater &&
        (food.kind === 'flora' ||
          food.kind === 'fruit' ||
          food.kind === 'detritus' ||
          (food.kind === 'carrion' && c.genome.diet >= 0.28))
      );
    }
    // flier: strictly land-sourced food — never marine plankton, kelp, or particles inside water biomes
    if (isWater || this.worldMap.isWaterBiome(this.worldMap.getBiomeAt(food.x, food.y))) {
      return false;
    }
    return (
      food.kind === 'nectar' ||
      food.kind === 'flora' ||
      food.kind === 'fruit' ||
      food.kind === 'detritus' ||
      (food.kind === 'carrion' && c.genome.diet >= 0.35)
    );
  }

  private isInsideInkCloud(x: number, y: number): boolean {
    for (let i = 0; i < this.inkClouds.length; i++) {
      const ink = this.inkClouds[i];
      const dx = ink.x - x;
      const dy = ink.y - y;
      if (dx * dx + dy * dy <= ink.radius * ink.radius) return true;
    }
    return false;
  }

  private canHuntPrey(hunter: Creature, prey: Creature): boolean {
    if (!prey.alive || prey.id === hunter.id || prey.speciesId === hunter.speciesId) return false;
    if (prey.climbingTreeId !== null && hunter.bodyPlan !== 'flier' && hunter.climbingTreeId !== prey.climbingTreeId) {
      return false;
    }
    const hunterRadius = hunter.traits.radius * (0.62 + 0.38 * hunter.maturity);
    const preyRadius = prey.traits.radius * (0.62 + 0.38 * prey.maturity);
    const maxPreyRatio = prey.behavior === 'drinking' || hunter.behavior === 'ambushing' ? 1.04 : 0.85;
    if (preyRadius > hunterRadius * maxPreyRatio) return false;
    if (hunter.bodyPlan !== 'microbe' && preyRadius < hunterRadius * 0.2) return false;

    // Habitat & strict bird marine ban checks
    if (
      (hunter.bodyPlan === 'microbe' || hunter.bodyPlan === 'fish') &&
      prey.bodyPlan !== 'microbe' &&
      prey.bodyPlan !== 'fish' &&
      prey.bodyPlan !== 'amphibian'
    ) {
      return false;
    }
    if (hunter.bodyPlan === 'flier') {
      if (prey.bodyPlan === 'microbe' || prey.bodyPlan === 'fish' || this.worldMap.isWaterBiome(prey.biome)) {
        return false;
      }
    }
    if (prey.bodyPlan === 'flier' && hunter.bodyPlan !== 'flier' && prey.behavior !== 'drinking') {
      return false;
    }
    if (
      (hunter.bodyPlan === 'insect' || hunter.bodyPlan === 'land_vertebrate') &&
      (prey.bodyPlan === 'fish' || prey.bodyPlan === 'microbe')
    ) {
      return false;
    }
    if (hunter.bodyPlan === 'land_vertebrate' && hunterRadius >= 11 && prey.bodyPlan === 'insect') {
      return false;
    }
    // Scarce species refuge unless predator is starving
    if (
      (this.cladeCountsCache[prey.bodyPlan] <= 3 || this.creatures.length < 40) &&
      hunter.energy > hunter.traits.maxEnergy * 0.35
    ) {
      return false;
    }
    return true;
  }

  private steerToDrink(
    c: Creature,
    hole: { x: number; y: number; radius: number; shoreRadius: number; drinkersCount: number },
    dist: number,
    maxSpeed: number,
    dt: number,
  ): { desiredAngle: number; desiredSpeed: number } {
    const dxH = hole.x - c.x;
    const dyH = hole.y - c.y;
    const angleToCenter = Math.atan2(dyH, dxH);

    if (dist <= hole.shoreRadius) {
      const prevHyd = c.hydration;
      c.hydration = Math.min(1, prevHyd + 0.62 * dt);
      hole.drinkersCount++;
      if (prevHyd < 0.58 && c.hydration >= 0.58) {
        this.drinksTotal++;
        rememberFoodSpot(c, hole.x, hole.y, 1.15, 'water');
        this.events.push({ type: 'drink', x: c.x, y: c.y });
      }
      // Pause at water edge rather than walking across pond center
      const desiredAngle = dist < hole.radius * 0.65 ? angleToCenter + Math.PI : angleToCenter;
      return { desiredAngle, desiredSpeed: maxSpeed * 0.22 };
    }

    const urgency = c.hydration < 0.25 ? 0.96 : 0.84;
    return { desiredAngle: angleToCenter, desiredSpeed: maxSpeed * urgency };
  }

  private steerAndMoveCreature(c: Creature, dt: number): void {
    const { visionPx, visionHalfAngle, radius, maxSpeed } = c.traits;
    const plan = c.bodyPlan;
    const cosHalfVision = Math.cos(visionHalfAngle);
    const tactileRadiusSq = radius * 3.8 * (radius * 3.8);
    const fwdX = Math.cos(c.heading);
    const fwdY = Math.sin(c.heading);

    const blinded =
      this.isInsideInkCloud(c.x, c.y) && !c.traits.hasElectroreception && !c.traits.hasEcholocation;
    let effectiveMaxVision = blinded ? visionPx * 0.22 : visionPx;
    if (c.behavior === 'drinking') {
      effectiveMaxVision *= 0.65; // Vulnerable with head lowered drinking
    }

    const wantsMate =
      c.traits.canCourt &&
      c.maturity >= 0.9 &&
      c.reproductionCooldown <= 0 &&
      c.pregnantGenome === null &&
      c.energy >= c.traits.reproductionThreshold * 0.74;
    if (wantsMate) {
      c.matingWaitTimer += dt;
    } else {
      c.matingWaitTimer = 0;
    }

    const neighbors = this.creatureGrid.queryRadius(c.x, c.y, effectiveMaxVision, this.nearbyCreaturesScratch);

    let fleeX = 0;
    let fleeY = 0;
    let nearestThreatX: number | null = null;
    let nearestThreatY: number | null = null;
    let nearestThreatDistSq = Infinity;

    let bestPrey: Creature | null = null;
    let bestPreyScore = Infinity;

    let bestMate: Creature | null = null;
    let bestMateScore = -Infinity;

    let lureX = 0;
    let lureY = 0;

    let sepX = 0;
    let sepY = 0;
    let herdCohX = 0;
    let herdCohY = 0;
    let herdAlignX = 0;
    let herdAlignY = 0;
    let herdCount = 0;

    const canHunt =
      c.traits.activeFeatures.includes('predation_jaws') &&
      c.attackCooldown <= 0 &&
      c.energy < c.traits.reproductionThreshold * 0.96;
    const hasHerding =
      c.traits.activeFeatures.includes('social_herding') || c.traits.activeFeatures.includes('schooling_sync');

    let packAlly: Creature | null = null;
    let packAllyDistSq = Infinity;
    let bestThreatSpeedSq = Infinity;
    let nearestThreatCreature: Creature | null = null;

    for (let i = 0; i < neighbors.length; i++) {
      const other = neighbors[i];
      if (other.id === c.id || !other.alive) continue;

      const dx = other.x - c.x;
      const dy = other.y - c.y;
      const distSq = dx * dx + dy * dy;
      if (distSq < 0.0001) continue;

      const dist = Math.sqrt(distSq);

      const sepThreshold = (radius + other.traits.radius) * 1.4;
      if (dist < sepThreshold) {
        const push = (sepThreshold - dist) / sepThreshold;
        sepX -= (dx / dist) * push;
        sepY -= (dy / dist) * push;
      }

      if (other.speciesId === c.speciesId) {
        if (hasHerding && dist < effectiveMaxVision * 0.65 && dist > sepThreshold * 1.4) {
          herdCohX += dx / dist;
          herdCohY += dy / dist;
          herdAlignX += Math.cos(other.heading);
          herdAlignY += Math.sin(other.heading);
          herdCount++;
        }
        if (dist < 44) {
          shareSocialKnowledge(c, other);
        }
        if (
          canHunt &&
          (c.traits.hasPackTactics || c.brain.tier >= 4) &&
          other.traits.activeFeatures.includes('predation_jaws') &&
          dist < 130 &&
          distSq < packAllyDistSq
        ) {
          packAllyDistSq = distSq;
          packAlly = other;
        }
      }

      if (wantsMate) {
        const mateScore = this.reproductionSystem.scoreMate(c, other, distSq);
        if (mateScore > bestMateScore) {
          bestMateScore = mateScore;
          bestMate = other;
        }
      }

      const inCone = distSq <= tactileRadiusSq || (dx * fwdX + dy * fwdY) / dist >= cosHalfVision;
      if (!inCone) continue;

      // Bioluminescent lure pulls tiny water creatures slightly closer
      if (
        (plan === 'microbe' || (plan === 'fish' && radius < 8.5)) &&
        other.traits.activeFeatures.includes('biolum_lure') &&
        dist < 68
      ) {
        lureX += (dx / dist) * 0.35;
        lureY += (dy / dist) * 0.35;
      }

      // Threat detection (ambushing stalkers are harder to detect; associative avoidance boosts caution)
      const isRememberedPred = c.brain.avoidSpeciesIds.includes(other.speciesId);
      if (
        other.traits.activeFeatures.includes('predation_jaws') &&
        (other.traits.radius > radius * 0.94 || (isRememberedPred && other.traits.radius > radius * 0.78))
      ) {
        const stealthRange = other.behavior === 'ambushing' ? effectiveMaxVision * 0.46 : effectiveMaxVision;
        if (dist <= stealthRange) {
          const cautionMult = isRememberedPred ? 1.6 : 1.0;
          const weight = cautionMult / Math.max(24, distSq * 0.015);
          fleeX -= (dx / dist) * weight;
          fleeY -= (dy / dist) * weight;
          if (distSq < nearestThreatDistSq) {
            nearestThreatDistSq = distSq;
            nearestThreatX = other.x;
            nearestThreatY = other.y;
            nearestThreatCreature = other;
            bestThreatSpeedSq = distSq;
          }
        }
      }

      // Prey selection (electroreception & echolocation pierce camouflage; mimicry deters smart predators)
      if (canHunt && this.canHuntPrey(c, other)) {
        if (c.brain.avoidSpeciesIds.includes(other.speciesId) && c.energy > c.traits.reproductionThreshold * 0.28) {
          continue;
        }
        const camoScale = c.traits.hasElectroreception || c.traits.hasEcholocation ? 0.45 : 1.0;
        const hideMult = other.isHiding ? 0.28 : 1.0;
        const detectRange = effectiveMaxVision * (1 - other.traits.camouflageFactor * camoScale) * hideMult;
        if (dist <= detectRange || distSq <= tactileRadiusSq) {
          const mimicPenalty =
            other.traits.hasMimicry &&
            c.brain.tier >= 3 &&
            !c.traits.hasEcholocation &&
            c.energy > c.traits.reproductionThreshold * 0.35
              ? 2.8
              : 1.0;
          const score =
            dist *
            mimicPenalty *
            (0.75 +
              other.genome.diet * 0.4 +
              other.traits.defenseFactor * 0.65 +
              other.traits.venomFactor * 1.35);
          if (score < bestPreyScore) {
            bestPreyScore = score;
            bestPrey = other;
          }
        }
      }
    }

    let desiredAngle = c.heading;
    let desiredSpeed = maxSpeed * 0.54;
    let behavior: CreatureBehavior = 'wandering';
    let targetX: number | null = null;
    let targetY: number | null = null;
    let targetKind: TargetKind = null;

    // Immediate survival priority: drowning insect or stranded fish
    const currentIsWater = this.worldMap.isWaterBiome(c.biome);
    const guardNest =
      c.traits.hasBroodCare && c.nestId !== null ? this.reproductionSystem.getNestById(c.nestId) : undefined;
    const hasEggsToGuard = guardNest !== undefined && guardNest.eggCount > 0 && guardNest.integrity > 0.2;

    const needsWater =
      (plan === 'land_vertebrate' || plan === 'flier' || (plan === 'amphibian' && !currentIsWater)) &&
      (c.hydration < 0.48 || (c.behavior === 'drinking' && c.hydration < 0.8));
    const wantsAmbush =
      plan === 'land_vertebrate' &&
      c.traits.activeFeatures.includes('predation_jaws') &&
      c.genome.diet >= 0.44 &&
      radius >= 7.0 &&
      c.attackCooldown <= 0 &&
      c.energy < c.traits.reproductionThreshold * 0.94;
    const nearestHoleInfo = needsWater
      ? chooseSmartWateringHole(c, this.worldMap.wateringHoles, (wx, wy) =>
          this.worldMap.isWaterBiome(this.worldMap.getBiomeAt(wx, wy)),
        )
      : null;
    const ambushHoleInfo =
      wantsAmbush && !needsWater ? chooseSmartAmbushHole(c, this.worldMap.wateringHoles) : null;

    if (!c.traits.canSwim && currentIsWater && plan !== 'flier') {
      behavior = 'drowning';
      c.drownTimer = 0.2;
      const grad = this.worldMap.getGradientAt(c.x, c.y);
      desiredAngle = Math.hypot(grad.gx, grad.gy) > 0.0004 ? Math.atan2(grad.gy, grad.gx) : c.heading + Math.PI;
      desiredSpeed = maxSpeed;
      c.brain.lastThought = 'Rettet sich ans Ufer';
    } else if ((plan === 'microbe' || plan === 'fish') && !currentIsWater) {
      behavior = 'fleeing';
      const grad = this.worldMap.getGradientAt(c.x, c.y);
      desiredAngle = Math.hypot(grad.gx, grad.gy) > 0.0004 ? Math.atan2(-grad.gy, -grad.gx) : c.heading + Math.PI;
      desiredSpeed = maxSpeed;
      c.brain.lastThought = 'Zurück ins Wasser';
    } else if (nearestThreatX !== null && nearestThreatY !== null && (fleeX !== 0 || fleeY !== 0)) {
      behavior = 'fleeing';
      targetX = nearestThreatX;
      targetY = nearestThreatY;
      targetKind = 'threat';

      const fleeCmd = computeSmartFleeSteering(
        c,
        nearestThreatX,
        nearestThreatY,
        fleeX,
        fleeY,
        bestThreatSpeedSq,
        dt,
      );
      desiredAngle = fleeCmd.angle;
      desiredSpeed = fleeCmd.speed;
      c.brain.lastThought = fleeCmd.thought;

      if (bestThreatSpeedSq < 115 * 115) {
        rememberDangerSpot(c, nearestThreatX, nearestThreatY, nearestThreatCreature?.speciesId);
      }

      if (c.traits.hasAlarmCalls && c.brain.alarmCooldown <= 0) {
        c.brain.alarmCooldown = 7.5;
        this.alarmCallsTotal++;
        this.events.push({
          type: 'alarm_call',
          x: c.x,
          y: c.y,
          hue: c.speciesStyle.primaryHue,
          radius,
        });
        for (let k = 0; k < neighbors.length; k++) {
          const kin = neighbors[k];
          if (kin.id !== c.id && kin.alive && kin.speciesId === c.speciesId) {
            const dkSq = (kin.x - c.x) * (kin.x - c.x) + (kin.y - c.y) * (kin.y - c.y);
            if (dkSq <= 135 * 135) {
              rememberDangerSpot(kin, nearestThreatX, nearestThreatY, nearestThreatCreature?.speciesId);
            }
          }
        }
      }

      // Ink cloud defensive burst in water
      if (currentIsWater && c.traits.activeFeatures.includes('ink_cloud') && c.inkCooldown <= 0 && this.inkClouds.length < MAX_INK_CLOUDS) {
        c.inkCooldown = 10.0;
        this.inkClouds.push({ x: c.x, y: c.y, radius: 42, age: 0, maxAge: 5.5 });
      }
      // Escape sprint (also triggered by schooling_sync & rapid_reflexes)
      if ((fleeCmd.sprint || (c.traits.canSprint && (herdCount >= 2 || c.traits.activeFeatures.includes('rapid_reflexes')))) && c.sprintCooldown <= 0) {
        c.sprintTimer = 1.4;
        c.sprintCooldown = 7.0;
      }
    } else if (needsWater && c.hydration < 0.28 && nearestHoleInfo !== null) {
      if (nearestHoleInfo.avoidedDanger && c.behavior !== 'drinking') {
        this.dangerAvoidsTotal++;
      }
      behavior = 'drinking';
      targetX = nearestHoleInfo.hole.x;
      targetY = nearestHoleInfo.hole.y;
      targetKind = 'water';
      const drinkCmd = this.steerToDrink(c, nearestHoleInfo.hole, nearestHoleInfo.dist, maxSpeed, dt);
      desiredAngle = drinkCmd.desiredAngle;
      desiredSpeed = drinkCmd.desiredSpeed;
      c.brain.lastThought = nearestHoleInfo.avoidedDanger ? 'Meidet unsichere Oase' : 'Dringender Durst';
    } else if (c.pregnantGenome !== null && c.traits.canBuildNest && c.energy > c.traits.maxEnergy * 0.24) {
      const { nest, isNew } = this.reproductionSystem.findOrCreateNest(c, this.worldMap, this.floraSystem);
      if (isNew) {
        this.events.push({ type: 'nest_built', x: nest.x, y: nest.y, style: nest.style });
        const season = this.seasonController.state;
        const spName = this.speciesTracker.getSpecies(c.speciesId)?.name ?? 'Art';
        const nestLabel =
          nest.style === 'canopy'
            ? 'Baumkronen-Nest'
            : nest.style === 'reed_bed'
              ? 'Schilfgelege'
              : nest.style === 'mound'
                ? 'Insektenbau'
                : nest.style === 'reef'
                  ? 'Riffmulde'
                  : 'Erdhöhle';
        this.chronicle.add(
          this.simTime,
          season.year,
          season.id,
          'nest',
          `${spName} errichtet ${nestLabel}.`,
          16,
        );
      }

      behavior = 'nesting';
      targetX = nest.x;
      targetY = nest.y;
      targetKind = 'nest';
      const dxN = nest.x - c.x;
      const dyN = nest.y - c.y;
      const distN = Math.hypot(dxN, dyN);
      desiredAngle = Math.atan2(dyN, dxN);
      desiredSpeed = maxSpeed * 0.85;
      c.brain.lastThought = 'Baut & versorgt Nest';

      if (distN <= radius + 24) {
        const mods = this.eventController.getModifiers();
        const effMutation = Math.min(0.75, this.config.mutationRate * mods.mutationBoost);
        const laid = this.reproductionSystem.layEggClutch(c, nest, c.pregnantGenome, effMutation);
        c.pregnantGenome = null;
        c.pregnantPartnerSpeciesId = null;
        c.matingWaitTimer = 0;
        c.energy *= 0.6;
        c.offspringCount += laid;
        c.reproductionCooldown = c.bodyPlan === 'insect' ? 4.4 : 5.6;
        if (laid > 0) {
          this.events.push({ type: 'egg_laid', x: nest.x, y: nest.y, count: laid });
          const season = this.seasonController.state;
          const spName = this.speciesTracker.getSpecies(c.speciesId)?.name ?? 'Art';
          this.chronicle.add(
            this.simTime,
            season.year,
            season.id,
            'nest',
            `${spName} legt ${laid} ${laid === 1 ? 'Ei' : 'Eier'} ins Nest.`,
            15,
          );
        }
      }
    } else if (wantsMate && bestMate !== null && bestMateScore > -0.8) {
      behavior = 'courting';
      targetX = bestMate.x;
      targetY = bestMate.y;
      targetKind = 'mate';
      const dxM = bestMate.x - c.x;
      const dyM = bestMate.y - c.y;
      const distM = Math.hypot(dxM, dyM);
      desiredAngle = Math.atan2(dyM, dxM);
      desiredSpeed = maxSpeed * 0.88;
      c.courtshipTimer = Math.max(c.courtshipTimer, 0.45);
      c.courtshipPartnerId = bestMate.id;
      c.brain.lastThought = 'Sucht Partner (Balz)';

      if (distM <= radius + bestMate.traits.radius + 14) {
        const mother = c.sex === 'F' ? c : bestMate;
        const father = mother === c ? bestMate : c;
        if (mother.pregnantGenome === null) {
          const mods = this.eventController.getModifiers();
          const effMutation = Math.min(0.75, this.config.mutationRate * mods.mutationBoost);
          const hybridGenome = crossoverAndMutate(
            mother.genome,
            father.genome,
            effMutation,
            (mother.age + father.age) * 0.5,
          );
          mother.pregnantGenome = hybridGenome;
          mother.pregnantPartnerSpeciesId = father.speciesId;
          mother.matingWaitTimer = 0;
          father.matingWaitTimer = 0;
          mother.reproductionCooldown = mother.bodyPlan === 'insect' ? 3.5 : 4.6;
          father.reproductionCooldown = father.bodyPlan === 'insect' ? 2.6 : 3.6;
          mother.energy -= mother.traits.reproductionThreshold * 0.12;
          father.energy -= father.traits.reproductionThreshold * 0.08;
          mother.courtshipTimer = 1.6;
          father.courtshipTimer = 1.6;
          this.reproductionSystem.courtshipsTotal++;
          const midX = (c.x + bestMate.x) * 0.5;
          const midY = (c.y + bestMate.y) * 0.5;
          this.events.push({ type: 'courtship', x: midX, y: midY, hue: c.genome.hueShift });
          const season = this.seasonController.state;
          const spName = this.speciesTracker.getSpecies(mother.speciesId)?.name ?? 'Art';
          this.chronicle.add(
            this.simTime,
            season.year,
            season.id,
            'behavior',
            `Balztanz geglückt: Paarung bei ${spName}.`,
            16,
          );
        }
      }
    } else if (bestPrey !== null) {
      behavior = 'hunting';
      const distToPrey = Math.hypot(bestPrey.x - c.x, bestPrey.y - c.y);
      const huntCmd = computeSmartHuntSteering(c, bestPrey, packAlly);
      if (huntCmd.usedFlank && c.behavior !== 'hunting') {
        this.packFlanksTotal++;
      }
      desiredAngle = huntCmd.angle;
      desiredSpeed = huntCmd.speed;
      targetX = bestPrey.x;
      targetY = bestPrey.y;
      targetKind = 'prey';
      c.brain.lastThought = huntCmd.thought;

      if (c.behavior === 'ambushing' && distToPrey < 125 && c.sprintCooldown <= 0) {
        c.sprintTimer = Math.max(c.sprintTimer, 1.45);
        c.sprintCooldown = 6.0;
      } else if (c.traits.canSprint && distToPrey < 85 && c.sprintCooldown <= 0) {
        c.sprintTimer = 1.4;
        c.sprintCooldown = 7.0;
      }
    } else if (needsWater && nearestHoleInfo !== null) {
      if (nearestHoleInfo.avoidedDanger && c.behavior !== 'drinking') {
        this.dangerAvoidsTotal++;
      }
      behavior = 'drinking';
      targetX = nearestHoleInfo.hole.x;
      targetY = nearestHoleInfo.hole.y;
      targetKind = 'water';
      const drinkCmd = this.steerToDrink(c, nearestHoleInfo.hole, nearestHoleInfo.dist, maxSpeed, dt);
      desiredAngle = drinkCmd.desiredAngle;
      desiredSpeed = drinkCmd.desiredSpeed;
      c.brain.lastThought = nearestHoleInfo.avoidedDanger ? 'Wählt sichere Oase' : 'Sucht Wasserstelle';
    } else if (wantsAmbush && ambushHoleInfo !== null && ambushHoleInfo.dist < 540) {
      const hole = ambushHoleInfo.hole;
      const distH = ambushHoleInfo.dist;
      const dxH = hole.x - c.x;
      const dyH = hole.y - c.y;
      const angToHole = Math.atan2(dyH, dxH);

      behavior = 'ambushing';
      targetX = hole.x;
      targetY = hole.y;
      targetKind = 'water';
      c.brain.lastThought = ambushHoleInfo.isStrategic
        ? 'Lauert an belebter Oase'
        : 'Lauert an Wasserstelle';

      if (distH > hole.ambushRadius) {
        desiredAngle = angToHole;
        desiredSpeed = maxSpeed * 0.72;
      } else if (distH < hole.radius + 22) {
        desiredAngle = angToHole + Math.PI;
        desiredSpeed = maxSpeed * 0.42;
      } else {
        desiredAngle = angToHole + Math.PI * 0.52;
        desiredSpeed = maxSpeed * 0.26;
      }
    } else if (hasEggsToGuard && guardNest && c.energy >= c.traits.maxEnergy * 0.54) {
      behavior = 'guarding';
      targetX = guardNest.x;
      targetY = guardNest.y;
      targetKind = 'nest';
      c.brain.lastThought = 'Bewacht Gelege';
      const dxG = guardNest.x - c.x;
      const dyG = guardNest.y - c.y;
      const distG = Math.hypot(dxG, dyG);
      if (distG > 18) {
        desiredAngle = Math.atan2(dyG, dxG);
        desiredSpeed = maxSpeed * 0.72;
      } else {
        desiredAngle = Math.atan2(dyG, dxG) + Math.PI * 0.48;
        desiredSpeed = maxSpeed * 0.34;
      }
    } else if (c.genome.diet <= 0.78 || (c.genome.diet >= 0.45 && c.energy < c.traits.reproductionThreshold * 0.72)) {
      const foods = this.foodGrid.queryRadius(c.x, c.y, effectiveMaxVision, this.nearbyFoodScratch);
      let bestFood: FoodParticle | null = null;
      let bestFoodScore = Infinity;

      for (let i = 0; i < foods.length; i++) {
        const f = foods[i];
        if (f.energy <= 0 || !this.isFoodAccessible(c, f)) continue;
        if (c.genome.diet > 0.78 && f.kind !== 'carrion' && f.kind !== 'detritus') continue;
        const dx = f.x - c.x;
        const dy = f.y - c.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 0.0001) {
          bestFood = f;
          break;
        }
        const dist = Math.sqrt(distSq);
        const inCone = distSq <= tactileRadiusSq || (dx * fwdX + dy * fwdY) / dist >= cosHalfVision;
        if (inCone) {
          let pref = 1.0;
          if ((plan === 'insect' || plan === 'flier') && f.kind === 'nectar') pref = 0.65;
          else if (c.traits.radius >= 9.0 && f.kind === 'fruit') pref = 0.55;
          else if (plan === 'fish' && c.traits.radius >= 8.0 && f.kind === 'kelp') pref = 0.65;
          else if (c.genome.diet >= 0.45 && f.kind === 'carrion') pref = 0.6;
          const dangerCost = c.brain.tier >= 3 ? computeDangerAt(c.brain, f.x, f.y) * 55 : 0;
          const score = dist * pref + dangerCost;
          if (score < bestFoodScore) {
            bestFoodScore = score;
            bestFood = f;
          }
        }
      }

      if (bestFood !== null) {
        behavior = 'foraging';
        desiredAngle = Math.atan2(bestFood.y - c.y, bestFood.x - c.x);
        const hunger = 1 - Math.min(1, c.energy / c.traits.reproductionThreshold);
        desiredSpeed = maxSpeed * (0.85 + hunger * 0.15);
        targetX = bestFood.x;
        targetY = bestFood.y;
        targetKind = 'food';
        c.brain.lastThought =
          bestFood.kind === 'fruit' || bestFood.kind === 'carrion'
            ? 'Steuert reiche Nahrung an'
            : 'Nahrungssuche';
      }
    }

    if (behavior === 'wandering') {
      const memSpot = evaluateMemoryForaging(c);
      if (memSpot !== null) {
        behavior = memSpot.kind === 'water' ? 'drinking' : 'foraging';
        desiredAngle = Math.atan2(memSpot.y - c.y, memSpot.x - c.x);
        desiredSpeed = maxSpeed * 0.78;
        targetX = memSpot.x;
        targetY = memSpot.y;
        targetKind = memSpot.kind === 'water' ? 'water' : 'food';
        c.brain.lastThought = memSpot.thought;
        if (c.behavior !== behavior) {
          this.memoryRecallsTotal++;
        }
      } else {
        const drift = (Math.sin(c.age * 1.25 + c.id * 2.17) + (Math.random() - 0.5) * 1.35) * 1.05;
        desiredAngle = c.heading + drift * dt * 2.2;
        desiredSpeed = maxSpeed * 0.56;
        c.brain.lastThought = hasHerding
          ? 'Zieht in Gruppe'
          : c.traits.intelligenceTier >= 3
            ? 'Erkundet Gebiet'
            : 'Folgt Reizen';
      }
    }

    let steerX = Math.cos(desiredAngle) + lureX;
    let steerY = Math.sin(desiredAngle) + lureY;

    if (sepX !== 0 || sepY !== 0) {
      const sepWeight = behavior === 'wandering' ? 0.85 : 0.42;
      steerX += sepX * sepWeight;
      steerY += sepY * sepWeight;
    }

    if (herdCount > 0 && (behavior === 'wandering' || behavior === 'foraging')) {
      steerX += (herdCohX / herdCount) * 0.25 + (herdAlignX / herdCount) * 0.25;
      steerY += (herdCohY / herdCount) * 0.25 + (herdAlignY / herdCount) * 0.25;
    }

    // Pheromone trail following while wandering
    if (behavior === 'wandering' && c.traits.activeFeatures.includes('pheromone_trails')) {
      for (let i = 0; i < this.pheromones.length; i++) {
        const pm = this.pheromones[i];
        if (pm.speciesId !== c.speciesId) continue;
        const dx = pm.x - c.x;
        const dy = pm.y - c.y;
        const dSq = dx * dx + dy * dy;
        if (dSq > 100 && dSq < effectiveMaxVision * effectiveMaxVision) {
          const d = Math.sqrt(dSq);
          steerX += (dx / d) * 0.38;
          steerY += (dy / d) * 0.38;
          break;
        }
      }
    }

    // Seasonal migration bias
    if (behavior === 'wandering' && c.traits.activeFeatures.includes('seasonal_migration')) {
      const season = this.seasonController.state.id;
      const grad = this.worldMap.getGradientAt(c.x, c.y);
      const gl = Math.hypot(grad.gx, grad.gy);
      if (gl > 0.0005) {
        if (season === 'autumn' || season === 'winter') {
          steerX -= (grad.gx / gl) * 0.35; // Downhill toward milder coastal lowlands
          steerY -= (grad.gy / gl) * 0.35;
        } else if (season === 'spring') {
          steerX += (grad.gx / gl) * 0.3; // Inland meadows
          steerY += (grad.gy / gl) * 0.3;
        }
      }
    }

    // Terrain & habitat boundary lookahead steering
    const probeDist = 26;
    const probeX = Math.min(this.width - 4, Math.max(4, c.x + fwdX * probeDist));
    const probeY = Math.min(this.height - 4, Math.max(4, c.y + fwdY * probeDist));
    const currentElev = this.worldMap.getElevationAt(c.x, c.y);
    const probeElev = this.worldMap.getElevationAt(probeX, probeY);
    const probeBiome = this.worldMap.getBiomeAt(probeX, probeY);

    if (!this.canEnterBiome(c, probeElev, probeBiome) || !this.canEnterBiome(c, currentElev, c.biome)) {
      const grad = this.worldMap.getGradientAt(probeX, probeY);
      const gradLen = Math.hypot(grad.gx, grad.gy);
      let pushDir = 0;
      if (plan === 'microbe' || plan === 'fish') {
        pushDir = -1;
      } else if (plan === 'insect' || plan === 'land_vertebrate') {
        pushDir = currentIsWater || this.worldMap.isWaterBiome(probeBiome) ? 1 : -1;
      } else if (plan === 'amphibian') {
        pushDir = currentElev < 0.25 || probeElev < 0.25 ? 1 : -1;
      }

      if (gradLen > 0.0005 && pushDir !== 0) {
        const urgency = !this.canEnterBiome(c, currentElev, c.biome) ? 5.0 : 3.2;
        steerX += (grad.gx / gradLen) * pushDir * urgency;
        steerY += (grad.gy / gradLen) * pushDir * urgency;
      } else if (pushDir !== 0) {
        steerX -= fwdX * 1.8;
        steerY -= fwdY * 1.8;
      }
    }

    // Gentle migration onto green land for amphibious pioneers
    if (plan === 'amphibian' && currentIsWater && behavior === 'wandering') {
      const grad = this.worldMap.getGradientAt(c.x, c.y);
      const gl = Math.hypot(grad.gx, grad.gy);
      if (gl > 0.0005) {
        steerX += (grad.gx / gl) * 0.28;
        steerY += (grad.gy / gl) * 0.28;
      }
    }

    // Return terrestrial birds back inland when drifting out over oceans
    if (plan === 'flier' && this.worldMap.isOceanBiome(c.biome)) {
      const grad = this.worldMap.getGradientAt(c.x, c.y);
      const gl = Math.hypot(grad.gx, grad.gy);
      if (gl > 0.0004) {
        steerX += (grad.gx / gl) * 0.85;
        steerY += (grad.gy / gl) * 0.85;
      }
    }

    // World border steering
    const edgeMargin = 44;
    if (c.x < edgeMargin) steerX += ((edgeMargin - c.x) / edgeMargin) * 2.4;
    else if (c.x > this.width - edgeMargin) steerX -= ((c.x - (this.width - edgeMargin)) / edgeMargin) * 2.4;
    if (c.y < edgeMargin) steerY += ((edgeMargin - c.y) / edgeMargin) * 2.4;
    else if (c.y > this.height - edgeMargin) steerY -= ((c.y - (this.height - edgeMargin)) / edgeMargin) * 2.4;

    if (steerX !== 0 || steerY !== 0) {
      desiredAngle = Math.atan2(steerY, steerX);
    }

    const angleDiff = wrapAngleDiff(desiredAngle, c.heading);
    const maxTurn = c.traits.turnRate * dt;
    if (Math.abs(angleDiff) <= maxTurn) {
      c.heading = desiredAngle;
    } else {
      c.heading += Math.sign(angleDiff) * maxTurn;
    }

    c.biome = this.worldMap.getBiomeAt(c.x, c.y);
    const terrainMult = this.getTerrainSpeedFactor(c, c.biome);
    const sprintMult = c.sprintTimer > 0 ? 1.45 : 1.0;
    const targetSpeed = desiredSpeed * terrainMult * sprintMult;

    const currentSpeed = Math.hypot(c.vx, c.vy);
    const speedDiff = targetSpeed - currentSpeed;
    const maxDelta = c.traits.acceleration * dt;
    const nextSpeed =
      Math.abs(speedDiff) <= maxDelta ? targetSpeed : currentSpeed + Math.sign(speedDiff) * maxDelta;

    const nextX = c.x + Math.cos(c.heading) * nextSpeed * dt;
    const nextY = c.y + Math.sin(c.heading) * nextSpeed * dt;
    const nextBiome = this.worldMap.getBiomeAt(nextX, nextY);
    const nextIsWater = this.worldMap.isWaterBiome(nextBiome);

    // Physical shoreline barriers: insects & land vertebrates refuse to step into water; fish refuse land
    if ((plan === 'microbe' || plan === 'fish') && !nextIsWater) {
      const grad = this.worldMap.getGradientAt(c.x, c.y);
      const gl = Math.hypot(grad.gx, grad.gy);
      const escapeAngle = gl > 0.0004 ? Math.atan2(-grad.gy, -grad.gx) : c.heading + Math.PI;
      c.heading = escapeAngle + randomRange(-0.22, 0.22);
      c.vx = Math.cos(c.heading) * nextSpeed * 0.7;
      c.vy = Math.sin(c.heading) * nextSpeed * 0.7;
      if (!currentIsWater) {
        c.x += Math.cos(escapeAngle) * nextSpeed * dt;
        c.y += Math.sin(escapeAngle) * nextSpeed * dt;
      }
    } else if ((plan === 'insect' || plan === 'land_vertebrate') && nextIsWater) {
      const grad = this.worldMap.getGradientAt(c.x, c.y);
      const gl = Math.hypot(grad.gx, grad.gy);
      const landAngle = gl > 0.0004 ? Math.atan2(grad.gy, grad.gx) : c.heading + Math.PI;
      c.heading = landAngle + randomRange(-0.22, 0.22);
      c.vx = Math.cos(c.heading) * nextSpeed * 0.7;
      c.vy = Math.sin(c.heading) * nextSpeed * 0.7;
      if (currentIsWater) {
        c.x += Math.cos(landAngle) * nextSpeed * dt;
        c.y += Math.sin(landAngle) * nextSpeed * dt;
      }
    } else {
      c.vx = Math.cos(c.heading) * nextSpeed;
      c.vy = Math.sin(c.heading) * nextSpeed;
      c.x = nextX;
      c.y = nextY;
    }

    c.swimPhase += (2.6 + nextSpeed * 0.095) * dt;

    const minBound = radius + 4;
    if (c.x < minBound) {
      c.x = minBound;
      c.vx = Math.abs(c.vx);
      c.heading = Math.atan2(c.vy, c.vx);
    } else if (c.x > this.width - minBound) {
      c.x = this.width - minBound;
      c.vx = -Math.abs(c.vx);
      c.heading = Math.atan2(c.vy, c.vx);
    }
    if (c.y < minBound) {
      c.y = minBound;
      c.vy = Math.abs(c.vy);
      c.heading = Math.atan2(c.vy, c.vx);
    } else if (c.y > this.height - minBound) {
      c.y = this.height - minBound;
      c.vy = -Math.abs(c.vy);
      c.heading = Math.atan2(c.vy, c.vx);
    }

    c.biome = this.worldMap.getBiomeAt(c.x, c.y);
    c.behavior = behavior;
    c.targetX = targetX;
    c.targetY = targetY;
    c.targetKind = targetKind;
  }

  private applyMetabolismAndEnvironment(c: Creature, dt: number): void {
    const { mass, metabolicMultiplier } = c.traits;
    const speedRatio = Math.hypot(c.vx, c.vy) / 100;
    const fitMult = Math.max(0.82, Math.min(1.32, 1 / Math.max(0.45, c.biomeFitness)));
    const metaMass = Math.pow(Math.max(0.05, mass), 0.72);
    let basal =
      (1.05 + metaMass * 1.15 + c.genome.visionRadius * 0.85 + c.genome.wings * 0.22) *
      metabolicMultiplier *
      fitMult *
      c.traits.brainEnergyCost;
    let move = 1.85 * speedRatio * speedRatio * (0.48 + metaMass * 0.55) * metabolicMultiplier;

    if (c.isHibernating) {
      basal *= 0.18;
      move = 0;
    } else if (c.behavior === 'ambushing') {
      move *= 0.55;
    }

    // Thermal climate cost (cold winter stress vs. summer savanna overheating + desert aridity)
    const localTemp = this.getLocalTempC(c);
    let thermalDrain = 0;
    if (!c.isHibernating && localTemp < 4) {
      let chill = (4 - localTemp) * 0.15 * (1 - c.traits.coldTolerance * 0.85);
      if (c.traits.activeFeatures.includes('seasonal_migration')) {
        chill *= 0.55;
      }
      thermalDrain += Math.max(0, chill);
    } else if (localTemp > 26) {
      const heat = (localTemp - 26) * 0.24 * (1 - c.traits.heatTolerance * 0.85);
      thermalDrain += Math.max(0, heat);
    }

    if (!c.isHibernating && c.biome === 'desert') {
      thermalDrain += (1 - c.traits.desertTolerance) * (c.bodyPlan === 'amphibian' ? 4.8 : 2.2);
    }

    // Drowning / suffocation / dehydration physical hazard
    let hazardDrain = 0;
    const inWater = this.worldMap.isWaterBiome(c.biome);
    if (!c.traits.canSwim && inWater && c.bodyPlan !== 'flier') {
      hazardDrain = 26;
    } else if ((c.bodyPlan === 'microbe' || c.bodyPlan === 'fish') && !inWater) {
      hazardDrain = 22;
    }
    if (!c.isHibernating && c.hydration < 0.14) {
      hazardDrain += (0.14 - c.hydration) * 28;
    }

    const aging = c.age > 150 ? (c.age - 150) * 0.16 : 0;
    c.energy -= (basal + move + thermalDrain + hazardDrain + aging) * dt;
  }

  private recordAmbushIfNearWater(hunter: Creature, prey: Creature): void {
    const nearHole = this.worldMap.findNearestWateringHole(prey.x, prey.y);
    if (nearHole && nearHole.dist <= nearHole.hole.ambushRadius + 52) {
      nearHole.hole.ambushesTotal++;
      this.ambushKillsTotal++;
      const season = this.seasonController.state;
      const predName = this.speciesTracker.getSpecies(hunter.speciesId)?.name ?? 'Jäger';
      const preyName = this.speciesTracker.getSpecies(prey.speciesId)?.name ?? 'Beute';
      this.chronicle.add(
        this.simTime,
        season.year,
        season.id,
        'behavior',
        `Hinterhalt an der Wasserstelle: ${predName} erbeutet ${preyName} beim Trinken!`,
        20,
      );
    }
  }

  private handleFeedingAndPredation(c: Creature): void {
    // Food particle consumption (multi-bite feeding; strict carnivores still scavenge carrion/detritus)
    const filterReachBonus = c.traits.activeFeatures.includes('filter_feeding') ? 6 : 0;
    const eatRadius = c.traits.radius + 7 + filterReachBonus;
    const nearbyFoods = this.foodGrid.queryRadius(c.x, c.y, eatRadius, this.nearbyFoodScratch);
    const plantEfficiency = Math.max(0.08, Math.pow(1 - c.genome.diet, 0.78));
    const chitinBiteMult = c.traits.activeFeatures.includes('chitin_mandibles') ? 1.25 : 1.0;
    const biteCap = Math.max(24, 24 + c.traits.mass * 44) * chitinBiteMult;

    for (let i = 0; i < nearbyFoods.length; i++) {
      const f = nearbyFoods[i];
      if (f.energy <= 0 || !this.isFoodAccessible(c, f)) continue;
      if (c.genome.diet >= 0.88 && f.kind !== 'carrion' && f.kind !== 'detritus') continue;

      const dx = f.x - c.x;
      const dy = f.y - c.y;
      const reach = c.traits.radius + f.radius + 3 + (f.kind === 'plankton' ? filterReachBonus : 0);
      if (dx * dx + dy * dy <= reach * reach) {
        if (
          c.bodyPlan === 'flier' &&
          (f.kind === 'plankton' ||
            f.kind === 'kelp' ||
            this.worldMap.isWaterBiome(f.biome) ||
            this.worldMap.isWaterBiome(this.worldMap.getBiomeAt(f.x, f.y)))
        ) {
          this.birdMarineMeals++;
          continue;
        }

        const nectarBonus =
          f.kind === 'nectar'
            ? c.bodyPlan === 'insect'
              ? 1.4
              : c.bodyPlan === 'flier'
                ? 1.3
                : 1.0
            : 1.0;
        const foodEff =
          f.kind === 'carrion'
            ? Math.max(0.65, 0.45 + c.genome.diet * 0.65)
            : f.kind === 'detritus'
              ? Math.max(0.45, plantEfficiency)
              : plantEfficiency;
        const fruitBonus = f.kind === 'fruit' && c.traits.radius >= 8.5 ? 1.15 : 1.0;

        const prevEnergy = f.energy;
        const consumed = Math.min(prevEnergy, biteCap);
        const gained = consumed * foodEff * nectarBonus * fruitBonus;
        c.energy = Math.min(c.traits.maxEnergy, c.energy + gained);

        if (f.kind === 'fruit' || f.kind === 'carrion' || f.kind === 'kelp' || f.kind === 'nectar') {
          const strength = f.kind === 'fruit' || f.kind === 'carrion' ? 1.25 : 0.85;
          rememberFoodSpot(c, f.x, f.y, strength, 'food');
        }

        if (f.kind === 'fruit') {
          c.hydration = Math.min(1, c.hydration + 0.04);
        } else if (f.kind === 'carrion') {
          c.hydration = Math.min(1, c.hydration + 0.1);
        }

        c.digestionMeter += gained;
        if (c.digestionMeter >= 42) {
          c.digestionMeter -= 42;
          if (!this.worldMap.isWaterBiome(c.biome) || c.bodyPlan === 'amphibian') {
            const drop = this.floraSystem.addDung(c.x, c.y, 12 + c.traits.mass * 4, c.biome);
            if (drop) {
              this.events.push({ type: 'dung', x: drop.x, y: drop.y });
            }
          }
        }

        f.energy -= consumed;
        if (f.energy < 8) {
          f.energy = 0;
        } else {
          f.radius = Math.max(1.8, f.radius * Math.sqrt(f.energy / Math.max(1, prevEnergy)));
        }

        this.events.push({
          type: 'eat',
          x: f.x,
          y: f.y,
          diet: c.genome.diet,
          hueShift: c.genome.hueShift,
        });

        // Drop pheromone trail for same-species foragers
        if (
          c.traits.activeFeatures.includes('pheromone_trails') &&
          c.pheromoneTimer <= 0 &&
          this.pheromones.length < MAX_PHEROMONES
        ) {
          c.pheromoneTimer = 2.6;
          this.pheromones.push({
            x: c.x,
            y: c.y,
            speciesId: c.speciesId,
            age: 0,
            maxAge: 14,
            hue: c.genome.hueShift,
          });
        }
      }
    }

    // Decomposer insects & omnivore ground scavengers can consume fresh dung
    if (
      (c.bodyPlan === 'insect' || (c.bodyPlan === 'land_vertebrate' && c.genome.diet < 0.65)) &&
      c.energy < c.traits.maxEnergy * 0.9 &&
      !this.worldMap.isWaterBiome(c.biome)
    ) {
      const dungEnergy = this.floraSystem.consumeFreshDung(c.x, c.y, c.traits.radius + 7, this.worldMap);
      if (dungEnergy > 0) {
        c.energy = Math.min(c.traits.maxEnergy, c.energy + dungEnergy);
        this.events.push({
          type: 'eat',
          x: c.x,
          y: c.y,
          diet: c.genome.diet,
          hueShift: c.genome.hueShift,
        });
      }
    }

    // Opportunistic egg raiding when nests are unguarded
    if (c.genome.diet >= 0.25 && c.attackCooldown <= 0 && c.energy < c.traits.reproductionThreshold * 0.92) {
      const raided = this.reproductionSystem.tryRaidEgg(c, this.creatures);
      if (raided) {
        c.energy = Math.min(c.traits.maxEnergy, c.energy + 28);
        c.attackCooldown = 1.6;
        c.digestionMeter += 16;
        this.events.push({
          type: 'eat',
          x: raided.x,
          y: raided.y,
          diet: c.genome.diet,
          hueShift: c.genome.hueShift,
        });
      }
    }

    // Predation (paused once well-fed to prevent predatory overshoot)
    if (
      c.traits.activeFeatures.includes('predation_jaws') &&
      c.attackCooldown <= 0 &&
      c.energy < c.traits.reproductionThreshold * 0.96
    ) {
      const reachRadius = c.traits.radius + 18;
      const nearbyCreatures = this.creatureGrid.queryRadius(c.x, c.y, reachRadius, this.nearbyCreaturesScratch);

      for (let i = 0; i < nearbyCreatures.length; i++) {
        const prey = nearbyCreatures[i];
        if (!this.canHuntPrey(c, prey)) continue;

        const dx = prey.x - c.x;
        const dy = prey.y - c.y;
        const hitDist = c.traits.radius + prey.traits.radius + 2.5;
        if (dx * dx + dy * dy <= hitDist * hitDist) {
          // Venomous prey counter-effect (mitigated by venom_immunity)
          if (prey.traits.venomFactor > 0.2) {
            c.energy -= 32 * prey.traits.venomFactor * c.traits.venomResistance;
            c.hurtFlash = 0.35;
            if (prey.traits.venomFactor > 0.25) {
              rememberDangerSpot(c, prey.x, prey.y, prey.speciesId);
            }
          }
          // Horned / spiny prey counter-defense
          if (prey.traits.hornCounterFactor > 0.2 && prey.traits.radius >= c.traits.radius * 0.62) {
            c.energy -= 28 * prey.traits.hornCounterFactor;
            c.hurtFlash = 0.35;
          }

          // Armored prey survival check (tool_baiting cracks shells 35% more effectively)
          const effectiveDefense = c.traits.hasToolBaiting ? prey.traits.defenseFactor * 0.65 : prey.traits.defenseFactor;
          if (effectiveDefense > 0.2 && prey.traits.radius > c.traits.radius * 0.58) {
            const biteDamage = (46 + c.traits.mass * 26) * (1 - effectiveDefense);
            prey.energy -= biteDamage;
            prey.isHibernating = false;
            prey.hurtFlash = 0.35;
            c.energy = Math.min(c.traits.maxEnergy, c.energy + biteDamage * 0.52);
            c.attackCooldown = 3.0;

            if (prey.energy <= 0) {
              prey.alive = false;
              this.totalDeaths++;
              c.hydration = Math.min(1, c.hydration + 0.18);
              this.recordAmbushIfNearWater(c, prey);
              this.events.push({
                type: 'predation',
                x: prey.x,
                y: prey.y,
                attackerDiet: c.genome.diet,
                attackerHueShift: c.genome.hueShift,
                preyDiet: prey.genome.diet,
                preyHueShift: prey.genome.hueShift,
                radius: prey.traits.radius,
              });
            } else {
              rememberDangerSpot(prey, c.x, c.y, c.speciesId);
              const d = Math.max(1, Math.hypot(dx, dy));
              prey.vx = (dx / d) * prey.traits.maxSpeed;
              prey.vy = (dy / d) * prey.traits.maxSpeed;
              prey.heading = Math.atan2(dy, dx);
            }
            break;
          }

          prey.alive = false;
          this.totalDeaths++;
          c.hydration = Math.min(1, c.hydration + 0.18);
          this.recordAmbushIfNearWater(c, prey);
          const gain =
            (54 + prey.traits.mass * 54 + Math.max(0, prey.energy) * 0.45) *
            (0.45 + c.genome.diet * 0.8);
          c.energy = Math.min(c.traits.maxEnergy, c.energy + gain);
          c.digestionMeter += 28;
          if (c.digestionMeter >= 42 && !this.worldMap.isWaterBiome(c.biome)) {
            c.digestionMeter -= 42;
            const drop = this.floraSystem.addDung(c.x, c.y, 14 + c.traits.mass * 4, c.biome);
            if (drop) this.events.push({ type: 'dung', x: drop.x, y: drop.y });
          }
          c.attackCooldown = 3.2;
          this.events.push({
            type: 'predation',
            x: prey.x,
            y: prey.y,
            attackerDiet: c.genome.diet,
            attackerHueShift: c.genome.hueShift,
            preyDiet: prey.genome.diet,
            preyHueShift: prey.genome.hueShift,
            radius: prey.traits.radius,
          });
          break;
        }
      }
    }
  }

  private findSafeHabitatSpawn(
    x: number,
    y: number,
    minBound: number,
    bodyPlan: BodyPlan,
    canSwim: boolean,
    fallbackX: number,
    fallbackY: number,
  ): { x: number; y: number } {
    let cx = Math.min(this.width - minBound, Math.max(minBound, x));
    let cy = Math.min(this.height - minBound, Math.max(minBound, y));

    const isWaterOnly = bodyPlan === 'microbe' || bodyPlan === 'fish';
    const isLandOnly = !canSwim && bodyPlan !== 'flier';

    if (isWaterOnly) {
      for (let step = 0; step < 5; step++) {
        if (this.worldMap.isWaterBiome(this.worldMap.getBiomeAt(cx, cy))) break;
        const grad = this.worldMap.getGradientAt(cx, cy);
        const gl = Math.hypot(grad.gx, grad.gy);
        if (gl <= 0.0004) break;
        cx = Math.min(this.width - minBound, Math.max(minBound, cx - (grad.gx / gl) * 10));
        cy = Math.min(this.height - minBound, Math.max(minBound, cy - (grad.gy / gl) * 10));
      }
      if (!this.worldMap.isWaterBiome(this.worldMap.getBiomeAt(cx, cy))) {
        if (this.worldMap.isWaterBiome(this.worldMap.getBiomeAt(fallbackX, fallbackY))) {
          cx = fallbackX;
          cy = fallbackY;
        } else {
          const safeWater = this.worldMap.findRandomPointInBiomes(SHALLOW_BIOMES, 40);
          cx = safeWater.x;
          cy = safeWater.y;
        }
      }
    } else if (isLandOnly) {
      for (let step = 0; step < 5; step++) {
        if (!this.worldMap.isWaterBiome(this.worldMap.getBiomeAt(cx, cy))) break;
        const grad = this.worldMap.getGradientAt(cx, cy);
        const gl = Math.hypot(grad.gx, grad.gy);
        if (gl <= 0.0004) break;
        cx = Math.min(this.width - minBound, Math.max(minBound, cx + (grad.gx / gl) * 10));
        cy = Math.min(this.height - minBound, Math.max(minBound, cy + (grad.gy / gl) * 10));
      }
      if (this.worldMap.isWaterBiome(this.worldMap.getBiomeAt(cx, cy))) {
        if (!this.worldMap.isWaterBiome(this.worldMap.getBiomeAt(fallbackX, fallbackY))) {
          cx = fallbackX;
          cy = fallbackY;
        } else {
          const safeLand = this.worldMap.findRandomPointInBiomes(FLORA_BIOMES, 40);
          cx = safeLand.x;
          cy = safeLand.y;
        }
      }
    }

    return { x: cx, y: cy };
  }

  private reproduceCreature(parent: Creature, overrideGenome?: Genome): Creature {
    const childEnergy = parent.energy * 0.43;
    parent.energy = parent.energy * 0.49;
    parent.offspringCount++;
    parent.reproductionCooldown = parent.bodyPlan === 'insect' ? 3.2 : 4.2;

    const mods = this.eventController.getModifiers();
    const effMutation = Math.min(0.75, this.config.mutationRate * mods.mutationBoost);
    const childGenome = overrideGenome ?? mutateGenome(parent.genome, effMutation, parent.age);
    const childTraits = deriveTraits(childGenome);
    const childGeneration = parent.generation + 1;
    if (childGeneration > this.maxGeneration) {
      this.maxGeneration = childGeneration;
    }
    this.totalBirths++;

    const { species, isNewSpecies } = this.speciesTracker.resolveSpecies(
      parent.speciesId,
      childGenome,
      childGeneration,
      this.simTime,
    );

    const splitAngle = parent.heading + Math.PI + randomRange(-0.55, 0.55);
    const offset = parent.traits.radius + childTraits.radius + 3;
    const minBound = childTraits.radius + 5;
    const rawX = parent.x + Math.cos(splitAngle) * offset;
    const rawY = parent.y + Math.sin(splitAngle) * offset;

    const safePos = this.findSafeHabitatSpawn(
      rawX,
      rawY,
      minBound,
      childTraits.bodyPlan,
      childTraits.canSwim,
      parent.x,
      parent.y,
    );
    const cx = safePos.x;
    const cy = safePos.y;
    const isLandOnly = !childTraits.canSwim && childTraits.bodyPlan !== 'flier';
    const childBiome = this.worldMap.getBiomeAt(cx, cy);
    const initBehavior: CreatureBehavior =
      isLandOnly && this.worldMap.isWaterBiome(childBiome) ? 'drowning' : 'wandering';

    if (isNewSpecies) {
      this.events.push({ type: 'speciation', speciesName: species.name, x: cx, y: cy });
      const season = this.seasonController.state;
      this.chronicle.add(
        this.simTime,
        season.year,
        season.id,
        'evolution',
        `Neue Art „${species.name}“ entstanden!`,
        8,
      );
    }

    this.events.push({
      type: 'birth',
      x: cx,
      y: cy,
      diet: childGenome.diet,
      hueShift: childGenome.hueShift,
      radius: childTraits.radius,
    });

    const childInitZ =
      childTraits.bodyPlan === 'microbe'
        ? -2.5
        : childTraits.bodyPlan === 'fish'
          ? -4.0
          : childTraits.bodyPlan === 'flier'
            ? 15
            : 0;
    const child: Creature = {
      id: this.nextCreatureId++,
      parentId: parent.id,
      speciesId: species.id,
      generation: childGeneration,
      sex: Math.random() < 0.5 ? 'F' : 'M',
      maturity: 0.62,
      x: cx,
      y: cy,
      z: childInitZ,
      vz: 0,
      vx: Math.cos(splitAngle) * childTraits.maxSpeed * 0.45,
      vy: Math.sin(splitAngle) * childTraits.maxSpeed * 0.45,
      heading: splitAngle,
      swimPhase: randomRange(0, Math.PI * 2),
      genome: childGenome,
      traits: childTraits,
      bodyPlan: childTraits.bodyPlan,
      biome: childBiome,
      patternStyle: species.patternStyle,
      speciesStyle: { ...species.visual },
      brain: createInitialBrain(childTraits, parent.brain),
      energy: childEnergy,
      age: 0,
      offspringCount: 0,
      reproductionCooldown: childTraits.bodyPlan === 'insect' ? 3.2 : 4.2,
      attackCooldown: 0.4,
      hurtFlash: 0,
      isHibernating: false,
      isHiding: false,
      climbingTreeId: null,
      carriedItem: null,
      isPlayerControlled: false,
      sprintTimer: 0,
      sprintCooldown: 0,
      inkCooldown: 0,
      drownTimer: 0,
      pheromoneTimer: 0,
      courtshipTimer: 0,
      courtshipPartnerId: null,
      matingWaitTimer: 0,
      pregnantGenome: null,
      pregnantPartnerSpeciesId: null,
      nestId: null,
      digestionMeter: 0,
      hydration: 1.0,
      biomeFitness: 1.0,
      behavior: initBehavior,
      targetX: null,
      targetY: null,
      targetKind: null,
      alive: true,
    };

    child.biomeFitness = this.computeBiomeFitness(child, childBiome);
    this.recordUnlockedFeatures(child);
    return child;
  }

  private killCreature(c: Creature): void {
    c.alive = false;
    c.isPlayerControlled = false;
    c.climbingTreeId = null;
    c.isHiding = false;
    if (c.carriedItem && this.foods.length < HARD_FOOD_CAP) {
      this.foods.push({
        id: this.nextFoodId++,
        x: c.x,
        y: c.y,
        vx: 0,
        vy: 0,
        energy: c.carriedItem.energy,
        maxEnergy: c.carriedItem.energy,
        radius: 2.8,
        age: 0,
        pulseOffset: randomRange(0, Math.PI * 2),
        userScattered: false,
        kind: c.carriedItem.kind,
        biome: c.biome,
      });
      c.carriedItem = null;
    }
    this.totalDeaths++;
    this.events.push({
      type: 'death',
      x: c.x,
      y: c.y,
      diet: c.genome.diet,
      hueShift: c.genome.hueShift,
      radius: c.traits.radius,
    });

    if (this.foods.length < HARD_FOOD_CAP) {
      const biome = this.worldMap.getBiomeAt(c.x, c.y);
      const isLargeCarcass = c.traits.radius >= 6.5;
      const energy = isLargeCarcass
        ? Math.min(240, 58 + c.traits.mass * 55)
        : 22 + c.traits.mass * 16;
      const radius = isLargeCarcass
        ? Math.min(6.8, Math.max(3.4, 3.0 + c.traits.radius * 0.24))
        : 2.1;
      const kind: FoodKind = isLargeCarcass ? 'carrion' : 'detritus';
      if (isLargeCarcass) this.carrionSpawnedTotal++;

      this.foods.push({
        id: this.nextFoodId++,
        x: c.x,
        y: c.y,
        vx: isLargeCarcass ? 0 : randomRange(-2, 2),
        vy: isLargeCarcass ? 0 : randomRange(-2, 2),
        energy,
        maxEnergy: energy,
        radius,
        age: 0,
        pulseOffset: randomRange(0, Math.PI * 2),
        userScattered: false,
        kind,
        biome,
      });
    }
  }

  private sweepDeadEntities(): void {
    let writeIdx = 0;
    for (let i = 0; i < this.creatures.length; i++) {
      const c = this.creatures[i];
      if (c.alive) {
        this.creatures[writeIdx++] = c;
      } else {
        this.creatureById.delete(c.id);
      }
    }
    this.creatures.length = writeIdx;

    let foodWriteIdx = 0;
    for (let i = 0; i < this.foods.length; i++) {
      const f = this.foods[i];
      if (f.energy > 0) {
        this.foods[foodWriteIdx++] = f;
      }
    }
    this.foods.length = foodWriteIdx;
  }

  private checkAutoRepopulation(dt: number): void {
    if (!this.config.autoRepopulate) {
      this.preyFreeTimer = 0;
      return;
    }

    if (this.creatures.length === 0) {
      this.seedPrimordialLife(24);
      this.repopulationCount++;
      this.lastRepopulationTime = this.simTime;
      this.preyFreeTimer = 0;
      this.events.push({ type: 'repopulate', count: 24 });
      return;
    }

    let herbAndOmni = 0;
    for (let i = 0; i < this.creatures.length; i++) {
      if (classifyDiet(this.creatures[i].genome.diet) !== 'predator') {
        herbAndOmni++;
      }
    }

    if (herbAndOmni === 0) {
      this.preyFreeTimer += dt;
      if (this.preyFreeTimer >= 8.0) {
        this.seedPrimordialLife(14);
        this.repopulationCount++;
        this.lastRepopulationTime = this.simTime;
        this.preyFreeTimer = 0;
        this.events.push({ type: 'repopulate', count: 14 });
      }
    } else {
      this.preyFreeTimer = 0;
    }
  }

  private recomputeCladeCounts(): void {
    const counts = this.cladeCountsCache;
    counts.microbe = 0;
    counts.fish = 0;
    counts.amphibian = 0;
    counts.insect = 0;
    counts.land_vertebrate = 0;
    counts.flier = 0;

    for (let i = 0; i < this.creatures.length; i++) {
      counts[this.creatures[i].bodyPlan]++;
    }
  }

  private recordTelemetryPoint(): void {
    let herbivores = 0;
    let omnivores = 0;
    let predators = 0;
    let speedSum = 0;
    let sizeSum = 0;
    let complexitySum = 0;
    let intelSum = 0;

    const n = this.creatures.length;
    for (let i = 0; i < n; i++) {
      const c = this.creatures[i];
      const cat = classifyDiet(c.genome.diet);
      if (cat === 'herbivore') herbivores++;
      else if (cat === 'omnivore') omnivores++;
      else predators++;
      speedSum += c.traits.maxSpeed;
      sizeSum += c.traits.radius;
      complexitySum += c.genome.complexity;
      intelSum += c.traits.intelligenceScore;
    }

    const activeSpeciesCount = this.speciesTracker.getActiveSpecies().length;

    this.telemetryHistory.push({
      simTime: this.simTime,
      population: n,
      herbivores,
      omnivores,
      predators,
      avgSpeed: n > 0 ? speedSum / n : 0,
      avgSize: n > 0 ? sizeSum / n : 0,
      maxGeneration: this.maxGeneration,
      speciesCount: activeSpeciesCount,
      avgComplexity: n > 0 ? complexitySum / n : 0,
      avgIntelligence: n > 0 ? intelSum / n : 0,
    });

    if (this.telemetryHistory.length > MAX_TELEMETRY_POINTS) {
      this.telemetryHistory.shift();
    }
    this.telemetryVersion++;
  }

  private updateAiAltitude(c: Creature, dt: number): void {
    const plan = c.bodyPlan;
    const inWater = this.worldMap.isWaterBiome(c.biome);
    if (c.climbingTreeId !== null) {
      const tree = this.floraSystem.plants.find((p) => p.id === c.climbingTreeId && p.kind === 'tree');
      if (tree) {
        c.z += (treeCanopyHeight(tree) - c.z) * Math.min(1, dt * 6);
        c.vz = 0;
        return;
      }
      c.climbingTreeId = null;
    }

    if (plan === 'flier') {
      const targetZ =
        c.behavior === 'drinking' || c.behavior === 'nesting' || c.isHibernating
          ? 1.4
          : 15 + Math.sin(this.simTime * 1.1 + c.id * 0.7) * 5;
      c.z += (targetZ - c.z) * Math.min(1, dt * 2.5);
      c.vz = 0;
    } else if (plan === 'microbe') {
      const targetZ = inWater ? -2.2 - ((c.id % 5) * 0.65) : 0;
      c.z += (targetZ - c.z) * Math.min(1, dt * 3);
      c.vz = 0;
    } else if (plan === 'fish') {
      const targetZ = inWater ? -3.4 - ((c.id % 6) * 0.9) : 0;
      c.z += (targetZ - c.z) * Math.min(1, dt * 3);
      c.vz = 0;
    } else if (plan === 'amphibian' && inWater) {
      c.z += (-1.2 - c.z) * Math.min(1, dt * 3);
      c.vz = 0;
    } else {
      c.z += (0 - c.z) * Math.min(1, dt * 6);
      c.vz = 0;
    }
  }

  emitAbilityFx(x: number, y: number, z: number, label: string, color: string): void {
    this.events.push({ type: 'ability_fx', x, y, z, label, color });
  }

  triggerInkBurst(c: Creature): void {
    if (this.inkClouds.length < MAX_INK_CLOUDS) {
      this.inkClouds.push({ x: c.x, y: c.y, radius: 44, age: 0, maxAge: 5.5 });
    }
  }

  clampAndMovePlayer(c: Creature, dirX: number, dirY: number, speedScale: number, dt: number): void {
    const plan = c.bodyPlan;
    const terrainMult = this.getTerrainSpeedFactor(c, c.biome);
    const sprintMult = c.sprintTimer > 0 ? 1.45 : 1.0;
    const targetSpeed = c.traits.maxSpeed * speedScale * terrainMult * sprintMult;

    if (speedScale > 0.05 && (dirX !== 0 || dirY !== 0)) {
      const desiredAngle = Math.atan2(dirY, dirX);
      const diff = wrapAngleDiff(desiredAngle, c.heading);
      const maxTurn = c.traits.turnRate * 1.35 * dt;
      c.heading = Math.abs(diff) <= maxTurn ? desiredAngle : c.heading + Math.sign(diff) * maxTurn;
    }

    const desiredVx = Math.cos(c.heading) * targetSpeed;
    const desiredVy = Math.sin(c.heading) * targetSpeed;
    const blend = Math.min(1, dt * 10);
    c.vx += (desiredVx - c.vx) * blend;
    c.vy += (desiredVy - c.vy) * blend;

    const nextX = c.x + c.vx * dt;
    const nextY = c.y + c.vy * dt;
    const nextBiome = this.worldMap.getBiomeAt(nextX, nextY);
    const nextIsWater = this.worldMap.isWaterBiome(nextBiome);

    if ((plan === 'microbe' || plan === 'fish') && !nextIsWater) {
      c.vx *= 0.2;
      c.vy *= 0.2;
    } else if ((plan === 'insect' || plan === 'land_vertebrate') && nextIsWater && c.z <= 2) {
      // Stop dry land animals at the coastline unless flying
      c.vx *= 0.25;
      c.vy *= 0.25;
    } else {
      c.x = nextX;
      c.y = nextY;
    }

    const pad = Math.max(18, c.traits.radius + 6);
    c.x = Math.min(this.width - pad, Math.max(pad, c.x));
    c.y = Math.min(this.height - pad, Math.max(pad, c.y));
    c.biome = this.worldMap.getBiomeAt(c.x, c.y);
  }

  playerEatNearby(c: Creature): { ok: boolean; energyGain?: number; message: string } {
    if (c.climbingTreeId !== null) {
      const tree = this.floraSystem.plants.find((p) => p.id === c.climbingTreeId && p.kind === 'tree');
      if (tree && tree.growth >= 0.35 && c.genome.diet < 0.85) {
        const eff = Math.max(0.2, Math.pow(1 - c.genome.diet, 0.72));
        const gain = 26 * eff;
        c.energy = Math.min(c.traits.maxEnergy, c.energy + gain);
        c.hydration = Math.min(1, c.hydration + 0.05);
        this.events.push({ type: 'eat', x: c.x, y: c.y, diet: c.genome.diet, hueShift: c.genome.hueShift });
        return { ok: true, energyGain: gain, message: `Baumfrucht in der Krone gepflückt (+${Math.round(gain)}E)!` };
      }
    }

    const reach = c.traits.radius + 20;
    const reachSq = reach * reach;
    let bestFood: FoodParticle | null = null;
    let bestDistSq = reachSq;
    for (let i = 0; i < this.foods.length; i++) {
      const f = this.foods[i];
      if (f.energy <= 0) continue;
      if (Math.abs(f.x - c.x) > reach || Math.abs(f.y - c.y) > reach) continue;
      if (!this.isFoodAccessible(c, f)) continue;
      if (
        c.bodyPlan === 'flier' &&
        (f.kind === 'plankton' ||
          f.kind === 'kelp' ||
          this.worldMap.isWaterBiome(f.biome) ||
          this.worldMap.isWaterBiome(this.worldMap.getBiomeAt(f.x, f.y)))
      ) {
        continue;
      }
      const dSq = (f.x - c.x) ** 2 + (f.y - c.y) ** 2;
      if (dSq <= bestDistSq) {
        bestDistSq = dSq;
        bestFood = f;
      }
    }

    if (!bestFood) {
      return { ok: false, message: 'Keine passende Nahrung in Reichweite.' };
    }

    const eff =
      bestFood.kind === 'carrion'
        ? Math.max(0.65, 0.45 + c.genome.diet * 0.65)
        : Math.max(0.18, Math.pow(1 - c.genome.diet, 0.75));
    const take = Math.min(bestFood.energy, 48 + c.traits.mass * 24);
    const gained = take * eff;
    c.energy = Math.min(c.traits.maxEnergy, c.energy + gained);
    bestFood.energy -= take;
    if (bestFood.energy < 6) bestFood.energy = 0;
    this.events.push({ type: 'eat', x: bestFood.x, y: bestFood.y, diet: c.genome.diet, hueShift: c.genome.hueShift });
    rememberFoodSpot(c, bestFood.x, bestFood.y, 1.0, 'food');
    return { ok: true, energyGain: gained, message: `Nahrung (${bestFood.kind}) gefressen (+${Math.round(gained)}E)!` };
  }

  playerPickupOrDrop(
    c: Creature,
    grip: GripInfo,
  ): { ok: boolean; pickedUp?: boolean; message: string } {
    if (c.carriedItem) {
      const dropX = Math.min(this.width - 14, Math.max(14, c.x + Math.cos(c.heading) * (c.traits.radius + 7)));
      const dropY = Math.min(this.height - 14, Math.max(14, c.y + Math.sin(c.heading) * (c.traits.radius + 7)));
      const biome = this.worldMap.getBiomeAt(dropX, dropY);
      this.foods.push({
        id: this.nextFoodId++,
        x: dropX,
        y: dropY,
        vx: 0,
        vy: 0,
        energy: c.carriedItem.energy,
        maxEnergy: c.carriedItem.energy,
        radius: 3.1,
        age: 0,
        pulseOffset: randomRange(0, Math.PI * 2),
        userScattered: true,
        kind: c.carriedItem.kind,
        biome,
      });
      const kind = c.carriedItem.kind;
      c.carriedItem = null;
      return { ok: true, pickedUp: false, message: `${kind} mit ${grip.label} abgelegt.` };
    }

    const reach = c.traits.radius + 22;
    const reachSq = reach * reach;
    let best: FoodParticle | null = null;
    let bestDistSq = reachSq;
    for (let i = 0; i < this.foods.length; i++) {
      const f = this.foods[i];
      if (f.energy <= 4) continue;
      if (Math.abs(f.x - c.x) > reach || Math.abs(f.y - c.y) > reach) continue;
      if (
        c.bodyPlan === 'flier' &&
        (f.kind === 'plankton' ||
          f.kind === 'kelp' ||
          this.worldMap.isWaterBiome(f.biome) ||
          this.worldMap.isWaterBiome(this.worldMap.getBiomeAt(f.x, f.y)))
      ) {
        continue;
      }
      const dSq = (f.x - c.x) ** 2 + (f.y - c.y) ** 2;
      if (dSq <= bestDistSq) {
        bestDistSq = dSq;
        best = f;
      }
    }

    if (!best) {
      return { ok: false, message: 'Kein passendes Objekt zum Aufheben in Reichweite.' };
    }

    const maxCarry = grip.canCarryHeavy ? 140 : 48;
    const taken = Math.min(best.energy, maxCarry);
    best.energy -= taken;
    if (best.energy < 6) best.energy = 0;
    c.carriedItem = { kind: best.kind, energy: taken };
    return { ok: true, pickedUp: true, message: `${best.kind} mit ${grip.label} aufgehoben!` };
  }

  playerBiteNearby(c: Creature): { ok: boolean; hit?: boolean; killed?: boolean; message: string } {
    const reach = c.traits.radius + 26;
    const reachSq = reach * reach;
    let best: Creature | null = null;
    let bestDistSq = reachSq;

    for (let i = 0; i < this.creatures.length; i++) {
      const other = this.creatures[i];
      if (!other.alive || other.id === c.id || other.speciesId === c.speciesId) continue;
      if (Math.abs(other.x - c.x) > reach || Math.abs(other.y - c.y) > reach) continue;
      if (c.bodyPlan === 'flier' && (other.bodyPlan === 'microbe' || other.bodyPlan === 'fish')) continue;
      if (other.climbingTreeId !== null && c.bodyPlan !== 'flier' && c.climbingTreeId !== other.climbingTreeId) continue;
      const dSq = (other.x - c.x) ** 2 + (other.y - c.y) ** 2;
      if (dSq <= bestDistSq) {
        bestDistSq = dSq;
        best = other;
      }
    }

    c.vx += Math.cos(c.heading) * 38;
    c.vy += Math.sin(c.heading) * 38;
    c.attackCooldown = 1.4;

    if (!best) {
      return { ok: true, hit: false, message: 'Schnappstoß ins Leere.' };
    }

    const dmg = (44 + c.traits.mass * 24) * (1 - best.traits.defenseFactor * (c.traits.hasToolBaiting ? 0.65 : 1));
    best.energy -= dmg;
    best.hurtFlash = 0.35;
    best.isHibernating = false;
    c.energy = Math.min(c.traits.maxEnergy, c.energy + dmg * 0.45);

    if (best.energy <= 0) {
      best.alive = false;
      this.totalDeaths++;
      c.hydration = Math.min(1, c.hydration + 0.18);
      this.recordAmbushIfNearWater(c, best);
      this.events.push({
        type: 'predation',
        x: best.x,
        y: best.y,
        attackerDiet: c.genome.diet,
        attackerHueShift: c.genome.hueShift,
        preyDiet: best.genome.diet,
        preyHueShift: best.genome.hueShift,
        radius: best.traits.radius,
      });
      return { ok: true, hit: true, killed: true, message: 'Beute erfolgreich erlegt!' };
    }

    rememberDangerSpot(best, c.x, c.y, c.speciesId);
    return { ok: true, hit: true, killed: false, message: `Beute gebissen (-${Math.round(dmg)} Energie)!` };
  }

  playerMateOrDivide(c: Creature): { ok: boolean; message: string } {
    if (c.bodyPlan === 'microbe') {
      if (c.energy < c.traits.reproductionThreshold * 0.72) {
        return { ok: false, message: 'Noch zu wenig Energie für Zellteilung.' };
      }
      if (this.creatures.length >= this.config.maxCreatures) {
        return { ok: false, message: 'Maximale Population erreicht.' };
      }
      const child = this.reproduceCreature(c);
      this.creatures.push(child);
      this.creatureById.set(child.id, child);
      return { ok: true, message: 'Zellteilung erfolgreich — Nachkomme geboren!' };
    }

    const nearby = this.creatureGrid.queryRadius(c.x, c.y, 72, this.nearbyCreaturesScratch);
    let partner: Creature | null = null;
    let bestScore = -Infinity;
    for (let i = 0; i < nearby.length; i++) {
      const other = nearby[i];
      if (!other.alive || other.id === c.id) continue;
      if (other.bodyPlan !== c.bodyPlan) continue;
      if (other.speciesId === c.speciesId || geneticDistance(c.genome, other.genome) < 0.48) {
        const s = other.speciesId === c.speciesId ? 10 : 1;
        if (s > bestScore) {
          bestScore = s;
          partner = other;
        }
      }
    }

    if (!partner) {
      return { ok: false, message: 'Kein passender Paarungspartner in der Nähe (72px).' };
    }

    const effMutation = Math.min(0.75, this.config.mutationRate);
    const hybrid = crossoverAndMutate(c.genome, partner.genome, effMutation, (c.age + partner.age) * 0.5);
    c.courtshipTimer = 1.6;
    partner.courtshipTimer = 1.6;
    this.reproductionSystem.courtshipsTotal++;
    this.events.push({ type: 'courtship', x: (c.x + partner.x) * 0.5, y: (c.y + partner.y) * 0.5, hue: c.genome.hueShift });

    if (c.traits.canBuildNest) {
      c.pregnantGenome = hybrid;
      c.pregnantPartnerSpeciesId = partner.speciesId;
      return { ok: true, message: 'Paarung erfolgreich — Gelege bereit für Nestbau (N)!' };
    }

    if (this.creatures.length < this.config.maxCreatures) {
      const child = this.reproduceCreature(c, hybrid);
      this.creatures.push(child);
      this.creatureById.set(child.id, child);
      return { ok: true, message: 'Paarung geglückt — Jungtier geboren!' };
    }
    return { ok: true, message: 'Balz & Paarung erfolgreich!' };
  }

  playerBuildNest(c: Creature): { ok: boolean; message: string } {
    const { nest, isNew } = this.reproductionSystem.findOrCreateNest(c, this.worldMap, this.floraSystem);
    if (c.climbingTreeId !== null) {
      nest.style = 'canopy';
      nest.plantId = c.climbingTreeId;
    }
    if (isNew) {
      this.events.push({ type: 'nest_built', x: nest.x, y: nest.y, style: nest.style });
    }
    const eggGenome = c.pregnantGenome ?? mutateGenome(c.genome, this.config.mutationRate, c.age);
    const laid = this.reproductionSystem.layEggClutch(c, nest, eggGenome, this.config.mutationRate);
    c.pregnantGenome = null;
    if (laid > 0) {
      c.offspringCount += laid;
      this.events.push({ type: 'egg_laid', x: nest.x, y: nest.y, count: laid });
      return { ok: true, message: `Nest errichtet und ${laid} Ei(er) hineingelegt!` };
    }
    return { ok: true, message: isNew ? 'Neues Nest gebaut!' : 'Nest instand gesetzt!' };
  }

  playerDrinkNearby(c: Creature): { ok: boolean; message: string } {
    const nearHole = this.worldMap.findNearestWateringHole(c.x, c.y);
    const nearLake =
      this.worldMap.isWaterBiome(c.biome) ||
      c.biome === 'beach' ||
      c.biome === 'swamp';
    if ((!nearHole || nearHole.dist > nearHole.hole.shoreRadius + 16) && !nearLake) {
      return { ok: false, message: 'Keine Wasserstelle oder See in Trinkreichweite.' };
    }
    c.hydration = 1.0;
    this.drinksTotal++;
    if (nearHole) {
      rememberFoodSpot(c, nearHole.hole.x, nearHole.hole.y, 1.2, 'water');
    }
    this.events.push({ type: 'drink', x: c.x, y: c.y });
    return { ok: true, message: 'Wasser getrunken (Hydration 100%)!' };
  }

  playerAlarmCall(c: Creature): { ok: boolean; message: string } {
    this.alarmCallsTotal++;
    this.events.push({
      type: 'alarm_call',
      x: c.x,
      y: c.y,
      hue: c.speciesStyle.primaryHue,
      radius: c.traits.radius,
    });
    let alerted = 0;
    const nearby = this.creatureGrid.queryRadius(c.x, c.y, 150, this.nearbyCreaturesScratch);
    for (let i = 0; i < nearby.length; i++) {
      const other = nearby[i];
      if (!other.alive || other.id === c.id) continue;
      if (other.speciesId === c.speciesId) {
        rememberDangerSpot(other, c.x, c.y);
        alerted++;
      }
    }
    return { ok: true, message: `Warnruf ausgestoßen (${alerted} Artgenossen gewarnt)!` };
  }

  getStats(): SimulationStats {
    let herbivores = 0;
    let omnivores = 0;
    let predators = 0;
    let speedSum = 0;
    let sizeSum = 0;
    let complexitySum = 0;
    let intelSum = 0;
    let currentGenSum = 0;

    const n = this.creatures.length;
    for (let i = 0; i < n; i++) {
      const c = this.creatures[i];
      const cat = classifyDiet(c.genome.diet);
      if (cat === 'herbivore') herbivores++;
      else if (cat === 'omnivore') omnivores++;
      else predators++;
      speedSum += c.traits.maxSpeed;
      sizeSum += c.traits.radius;
      complexitySum += c.genome.complexity;
      intelSum += c.traits.intelligenceScore;
      currentGenSum += c.generation;
    }

    return {
      simTime: this.simTime,
      generation: n > 0 ? Math.max(1, Math.round(currentGenSum / n)) : this.maxGeneration,
      maxGeneration: this.maxGeneration,
      population: n,
      herbivores,
      omnivores,
      predators,
      foodCount: this.foods.length,
      plantCount: this.floraSystem.plants.length,
      treeCount: this.floraSystem.getTreeCount(),
      dungCount: this.floraSystem.dungs.length,
      nestCount: this.reproductionSystem.nests.length,
      eggCount: this.reproductionSystem.eggs.length,
      avgFertility: this.avgFertilityCache,
      wateringHoleCount: this.worldMap.wateringHoles.length,
      drinksTotal: this.drinksTotal,
      ambushKillsTotal: this.ambushKillsTotal,
      courtshipsTotal: this.reproductionSystem.courtshipsTotal,
      hatchesTotal: this.reproductionSystem.hatchesTotal,
      totalBirths: this.totalBirths,
      totalDeaths: this.totalDeaths,
      avgSpeed: n > 0 ? speedSum / n : 0,
      avgSize: n > 0 ? sizeSum / n : 0,
      avgComplexity: n > 0 ? complexitySum / n : 0,
      avgIntelligence: n > 0 ? intelSum / n : 0,
      alarmCallsTotal: this.alarmCallsTotal,
      packFlanksTotal: this.packFlanksTotal,
      memoryRecallsTotal: this.memoryRecallsTotal,
      dangerAvoidsTotal: this.dangerAvoidsTotal,
      speciesCount: this.speciesTracker.getActiveSpecies().length,
      totalSpeciesEver: this.speciesTracker.getTotalCount(),
      currentEpoch: this.currentEpoch,
      unlockedFeatures: Array.from(this.unlockedGlobalFeatures),
      cladeCounts: { ...this.cladeCountsCache },
      season: { ...this.seasonController.state },
      activeEvent: { ...this.eventController.activeEvent },
      repopulationCount: this.repopulationCount,
      lastRepopulationTime: this.lastRepopulationTime,
    };
  }
}
