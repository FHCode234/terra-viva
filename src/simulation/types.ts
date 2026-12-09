export type BiomeType =
  | 'deep_ocean'
  | 'shallow_water'
  | 'lake'
  | 'beach'
  | 'swamp'
  | 'valley'
  | 'grassland'
  | 'forest'
  | 'savanna'
  | 'desert'
  | 'mountain';

export type BodyPlan =
  | 'microbe'
  | 'fish'
  | 'amphibian'
  | 'insect'
  | 'land_vertebrate'
  | 'flier';

export type SeasonId = 'spring' | 'summer' | 'autumn' | 'winter';

export type WorldEventKind =
  | 'none'
  | 'algal_bloom'
  | 'monsoon'
  | 'drought'
  | 'cold_snap'
  | 'meteor_surge';

export interface ActiveWorldEvent {
  kind: WorldEventKind;
  name: string;
  description: string;
  remainingSec: number;
  durationSec: number;
  epicX: number;
  epicY: number;
}

export interface SeasonState {
  id: SeasonId;
  year: number;
  yearProgress: number;
  seasonProgress: number;
  temperatureC: number;
  waterTempC: number;
  landGrowthMult: number;
  waterGrowthMult: number;
  nectarMult: number;
  snowCoverage: number;
}

export type FeatureCategory =
  | 'morphology'
  | 'locomotion'
  | 'sensory'
  | 'combat'
  | 'climate'
  | 'behavior'
  | 'cognition';

export type EvolutionFeatureId =
  | 'cell_nucleus'
  | 'chemoreception'
  | 'photosynthesis_plastids'
  | 'cilia_propulsion'
  | 'spore_cyst'
  | 'nerve_net'
  | 'multicellular'
  | 'eyes_sensory'
  | 'ganglia_brain'
  | 'streamlined_body'
  | 'gills_ram'
  | 'filter_feeding'
  | 'chromatophores'
  | 'swim_bladder'
  | 'lateral_line'
  | 'fins_tail'
  | 'predation_jaws'
  | 'armor_shell'
  | 'ink_cloud'
  | 'biolum_lure'
  | 'courtship_mating'
  | 'electroreception'
  | 'spiny_fins'
  | 'schooling_sync'
  | 'spatial_memory'
  | 'venom_immunity'
  | 'rapid_reflexes'
  | 'amphibious_limbs'
  | 'exoskeleton'
  | 'venom_glands'
  | 'camouflage_patterns'
  | 'fat_reserves'
  | 'pheromone_trails'
  | 'nest_building'
  | 'brood_care'
  | 'desert_adaptation'
  | 'compound_eyes'
  | 'chitin_mandibles'
  | 'burrow_shelter'
  | 'associative_learning'
  | 'warning_mimicry'
  | 'water_retention'
  | 'fur_plumage'
  | 'hibernation'
  | 'horns_antlers'
  | 'ambush_sprint'
  | 'social_herding'
  | 'wings_gliding'
  | 'seasonal_migration'
  | 'warm_blooded'
  | 'echolocation'
  | 'alarm_calls'
  | 'pack_tactics'
  | 'social_learning'
  | 'deceptive_feint'
  | 'tool_baiting';

export type IntelligenceTier = 1 | 2 | 3 | 4 | 5;
export type PatternStyle = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type CrestStyle = 0 | 1 | 2 | 3;
export type TailStyle = 0 | 1 | 2;

export interface MemorySpot {
  x: number;
  y: number;
  strength: number;
  age: number;
  kind: 'food' | 'water';
}

export interface DangerSpot {
  x: number;
  y: number;
  severity: number;
  age: number;
  attackerSpeciesId?: number;
}

export interface CreatureBrainState {
  tier: IntelligenceTier;
  foodSpots: MemorySpot[];
  dangerSpots: DangerSpot[];
  avoidSpeciesIds: number[];
  lastThought: string;
  feintTimer: number;
  alarmCooldown: number;
  shareCooldown: number;
  packFlankSide: -1 | 1;
  jinkSign: -1 | 1;
  jinkTimer: number;
}

export interface SpeciesVisualStyle {
  primaryHue: number;
  accentHue: number;
  saturation: number;
  lightness: number;
  patternStyle: PatternStyle;
  crestStyle: CrestStyle;
  tailStyle: TailStyle;
  bodyAspect: number;
  emblem: string;
}

export interface Genome {
  // Core survival genes [0, 1]
  speed: number;
  size: number;
  visionRadius: number;
  efficiency: number;
  diet: number;

  // Gradual evolutionary & biomechanical clade genes [0, 1]
  complexity: number;
  segmentation: number;
  limbs: number;
  landAdaptation: number;
  exoskeleton: number;
  eyeLevel: number;
  armor: number;
  pattern: number;
  wings: number;
  venom: number;
  horns: number;
  insulation: number;
  fatStorage: number;
  sociality: number;
  hueShift: number;

  // Terra Viva 3.0 social, reproductive & environmental genes [0, 1]
  display: number;
  parentalCare: number;
  aridityTolerance: number;

  // Terra Viva 4.0 cognition, sensory, metabolism & stealth genes [0, 1]
  intelligence: number;
  curiosity: number;
  reflexes: number;
  vocal: number;
  metabolismType: number;
  stealth: number;
}

export interface EvolutionFeatureDef {
  id: EvolutionFeatureId;
  name: string;
  shortLabel: string;
  description: string;
  category: FeatureCategory;
  epoch: 1 | 2 | 3 | 4 | 5;
  minComplexity: number;
  requires?: readonly EvolutionFeatureId[];
  isUnlockedFor: (g: Genome) => boolean;
  isExpressed: (g: Genome) => boolean;
}

export interface DerivedTraits {
  bodyPlan: BodyPlan;
  radius: number;
  mass: number;
  maxSpeed: number;
  acceleration: number;
  turnRate: number;
  visionPx: number;
  visionHalfAngle: number;
  metabolicMultiplier: number;
  maxEnergy: number;
  reproductionThreshold: number;
  segmentCount: number;
  defenseFactor: number;
  camouflageFactor: number;
  venomFactor: number;
  hornCounterFactor: number;
  coldTolerance: number;
  heatTolerance: number;
  desertTolerance: number;
  canHibernate: boolean;
  canSprint: boolean;
  canSwim: boolean;
  canCourt: boolean;
  canBuildNest: boolean;
  hasBroodCare: boolean;
  intelligenceScore: number;
  intelligenceTier: IntelligenceTier;
  memoryCapacity: number;
  brainEnergyCost: number;
  waterRetentionFactor: number;
  venomResistance: number;
  hasMimicry: boolean;
  hasElectroreception: boolean;
  hasEcholocation: boolean;
  hasAlarmCalls: boolean;
  hasPackTactics: boolean;
  hasSocialLearning: boolean;
  hasDeceptiveFeint: boolean;
  hasToolBaiting: boolean;
  activeFeatures: EvolutionFeatureId[];
}

export type GripMode = 'membrane' | 'mouth' | 'mandibles' | 'paws' | 'hands';

export type EvolutionStage = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
export type PlayHabitat = 'land' | 'water' | 'air' | 'amphibian';
export type PlayerTargetRelation = 'prey' | 'predator' | 'neutral';
export type AbilityCategory = 'survival' | 'combat' | 'movement' | 'world' | 'social';

export type WorldInteractableKind =
  | 'shelter_cave'
  | 'berry_grove'
  | 'fallen_log'
  | 'mineral_spring'
  | 'tool_stones';

export interface WorldInteractable {
  id: number;
  kind: WorldInteractableKind;
  x: number;
  y: number;
  radius: number;
  biome: BiomeType;
  charges: number;
  maxCharges: number;
  regenTimer: number;
  cooldownSec: number;
}

export type FoodKind =
  | 'plankton'
  | 'kelp'
  | 'nectar'
  | 'berries'
  | 'flora'
  | 'fruit'
  | 'canopy_leaves'
  | 'detritus'
  | 'carrion';

export type CarriedItemKind = FoodKind | 'stick' | 'stone';

export interface CarriedItem {
  kind: CarriedItemKind;
  energy: number;
}

export type CreatureBehavior =
  | 'foraging'
  | 'hunting'
  | 'fleeing'
  | 'wandering'
  | 'hibernating'
  | 'drowning'
  | 'courting'
  | 'nesting'
  | 'guarding'
  | 'drinking'
  | 'ambushing'
  | 'climbing'
  | 'hiding';

export type TargetKind = 'food' | 'prey' | 'threat' | 'mate' | 'nest' | 'water' | null;

export interface Creature {
  id: number;
  parentId: number | null;
  speciesId: number;
  generation: number;
  sex: 'F' | 'M';
  maturity: number;
  x: number;
  y: number;
  z: number;
  vz: number;
  vx: number;
  vy: number;
  heading: number;
  swimPhase: number;
  genome: Genome;
  traits: DerivedTraits;
  bodyPlan: BodyPlan;
  biome: BiomeType;
  patternStyle: PatternStyle;
  speciesStyle: SpeciesVisualStyle;
  brain: CreatureBrainState;
  energy: number;
  age: number;
  offspringCount: number;
  reproductionCooldown: number;
  attackCooldown: number;
  hurtFlash: number;
  isHibernating: boolean;
  isHiding: boolean;
  climbingTreeId: number | null;
  shelteredInId: number | null;
  carriedItem: CarriedItem | null;
  isPlayerControlled: boolean;
  sprintTimer: number;
  sprintCooldown: number;
  inkCooldown: number;
  drownTimer: number;
  pheromoneTimer: number;
  courtshipTimer: number;
  courtshipPartnerId: number | null;
  matingWaitTimer: number;
  pregnantGenome: Genome | null;
  pregnantPartnerSpeciesId: number | null;
  nestId: number | null;
  digestionMeter: number;
  hydration: number;
  biomeFitness: number;
  behavior: CreatureBehavior;
  targetX: number | null;
  targetY: number | null;
  targetKind: TargetKind;
  evolutionStage: EvolutionStage;
  stunTimer: number;
  evadeTimer: number;
  attackWindupTimer: number;
  alive: boolean;
}

export interface FoodParticle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  energy: number;
  maxEnergy: number;
  radius: number;
  age: number;
  pulseOffset: number;
  userScattered: boolean;
  kind: FoodKind;
  biome: BiomeType;
}

export interface WateringHole {
  id: number;
  x: number;
  y: number;
  radius: number;
  shoreRadius: number;
  ambushRadius: number;
  biome: BiomeType;
  waterLevel: number;
  drinkersCount: number;
  ambushesTotal: number;
}

export interface NutrientCluster {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  strength: number;
  driftPhase: number;
  habitat: 'water' | 'land';
}

export interface PheromoneMark {
  x: number;
  y: number;
  speciesId: number;
  age: number;
  maxAge: number;
  hue: number;
}

export interface InkCloud {
  x: number;
  y: number;
  radius: number;
  age: number;
  maxAge: number;
}

export type PlantKind = 'tree' | 'bush' | 'reed' | 'cactus' | 'kelp_bed';

export type PlantStage = 'seedling' | 'sapling' | 'mature' | 'old' | 'dying';

export interface PlantEntity {
  id: number;
  kind: PlantKind;
  x: number;
  y: number;
  biome: BiomeType;
  stage: PlantStage;
  growth: number;
  maxRadius: number;
  age: number;
  maxAge: number;
  health: number;
  seedCooldown: number;
  fruitCooldown: number;
  hueOffset: number;
  foliageDensity: number;
}

export interface DungDrop {
  id: number;
  x: number;
  y: number;
  nutrients: number;
  age: number;
  maxAge: number;
  radius: number;
  biome: BiomeType;
  consumed: boolean;
}

export type NestStyle = 'canopy' | 'burrow' | 'reed_bed' | 'mound' | 'reef';

export interface Nest {
  id: number;
  speciesId: number;
  ownerId: number;
  bodyPlan: BodyPlan;
  style: NestStyle;
  x: number;
  y: number;
  biome: BiomeType;
  plantId: number | null;
  integrity: number;
  age: number;
  maxAge: number;
  eggCount: number;
}

export interface Egg {
  id: number;
  nestId: number | null;
  speciesId: number;
  parentCreatureId?: number | null;
  parentSpeciesId: number | null;
  genome: Genome;
  bodyPlan: BodyPlan;
  x: number;
  y: number;
  incubation: number;
  duration: number;
  hue: number;
  radius: number;
  alive: boolean;
}

export type ChronicleCategory = 'evolution' | 'flora' | 'behavior' | 'climate' | 'nest' | 'user';

export interface ChronicleEntry {
  id: number;
  simTime: number;
  year: number;
  seasonId: SeasonId;
  category: ChronicleCategory;
  text: string;
}

export interface SpeciesInfo {
  id: number;
  name: string;
  parentSpeciesId: number | null;
  founderGenome: Genome;
  bodyPlan: BodyPlan;
  colorDiet: number;
  hueShift: number;
  patternStyle: PatternStyle;
  visual: SpeciesVisualStyle;
  foundedGeneration: number;
  foundedTime: number;
  extinctTime: number | null;
  population: number;
  peakPopulation: number;
  epoch: 1 | 2 | 3 | 4 | 5;
  keyTrait: string;
  avgIntelligence: number;
  extinct: boolean;
}

export type SimEvent =
  | { type: 'birth'; x: number; y: number; diet: number; hueShift: number; radius: number }
  | {
      type: 'predation';
      x: number;
      y: number;
      attackerDiet: number;
      attackerHueShift: number;
      preyDiet: number;
      preyHueShift: number;
      radius: number;
    }
  | { type: 'eat'; x: number; y: number; diet: number; hueShift: number }
  | { type: 'death'; x: number; y: number; diet: number; hueShift: number; radius: number }
  | { type: 'scatter'; x: number; y: number; kind: FoodKind }
  | { type: 'repopulate'; count: number }
  | { type: 'speciation'; speciesName: string; x: number; y: number }
  | { type: 'milestone'; featureName: string; epoch: number }
  | { type: 'world_event'; kind: WorldEventKind; name: string; x: number; y: number }
  | { type: 'courtship'; x: number; y: number; hue: number }
  | { type: 'nest_built'; x: number; y: number; style: NestStyle }
  | { type: 'egg_laid'; x: number; y: number; count: number }
  | { type: 'hatch'; x: number; y: number; diet: number; hueShift: number; radius: number }
  | { type: 'dung'; x: number; y: number }
  | { type: 'drink'; x: number; y: number }
  | { type: 'alarm_call'; x: number; y: number; hue: number; radius: number }
  | { type: 'plant_sprout'; x: number; y: number; kind: PlantKind }
  | { type: 'plant_death'; x: number; y: number; kind: PlantKind }
  | { type: 'ability_fx'; x: number; y: number; z: number; label: string; color: string };

export interface SimConfig {
  mutationRate: number;
  foodAbundance: number;
  autoRepopulate: boolean;
  maxCreatures: number;
  baseMaxFood: number;
}

export interface TelemetryPoint {
  simTime: number;
  population: number;
  herbivores: number;
  omnivores: number;
  predators: number;
  avgSpeed: number;
  avgSize: number;
  maxGeneration: number;
  speciesCount: number;
  avgComplexity: number;
  avgIntelligence: number;
}

export interface SimulationStats {
  simTime: number;
  generation: number;
  maxGeneration: number;
  population: number;
  herbivores: number;
  omnivores: number;
  predators: number;
  foodCount: number;
  plantCount: number;
  treeCount: number;
  dungCount: number;
  nestCount: number;
  eggCount: number;
  avgFertility: number;
  wateringHoleCount: number;
  drinksTotal: number;
  ambushKillsTotal: number;
  courtshipsTotal: number;
  hatchesTotal: number;
  totalBirths: number;
  totalDeaths: number;
  avgSpeed: number;
  avgSize: number;
  avgComplexity: number;
  avgIntelligence: number;
  alarmCallsTotal: number;
  packFlanksTotal: number;
  memoryRecallsTotal: number;
  dangerAvoidsTotal: number;
  speciesCount: number;
  totalSpeciesEver: number;
  currentEpoch: 1 | 2 | 3 | 4 | 5;
  unlockedFeatures: EvolutionFeatureId[];
  cladeCounts: Record<BodyPlan, number>;
  season: SeasonState;
  activeEvent: ActiveWorldEvent;
  repopulationCount: number;
  lastRepopulationTime: number;
}
