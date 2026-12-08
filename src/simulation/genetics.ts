import { FEATURE_BY_ID, getBodyPlan, getExpressedFeatures } from './evolutionCatalog.ts';
import type { Creature, DerivedTraits, EvolutionStage, Genome, IntelligenceTier } from './types.ts';

export type DietCategory = 'herbivore' | 'omnivore' | 'predator';

export function clamp01(value: number): number {
  if (value < 0) return 0;
  if (value > 1) return 1;
  return value;
}

function clampRange(value: number, min: number, max: number): number {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

export function randomRange(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

/** Standard normal sample via Box-Muller transform */
export function gaussianRandom(): number {
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

export function deriveTraits(genome: Genome): DerivedTraits {
  const bodyPlan = getBodyPlan(genome);
  const activeFeatures = getExpressedFeatures(genome);
  const segmentCount =
    bodyPlan === 'microbe'
      ? 1
      : bodyPlan === 'insect'
        ? 3
        : Math.min(5, 2 + Math.floor(genome.segmentation * 3.5));

  // Realistic clade size hierarchy: microscopic single cells -> insects/fliers -> large vertebrates
  let rawRadius: number;
  if (bodyPlan === 'microbe') {
    rawRadius = 1.8 + genome.size * 1.4; // 1.8 - 3.2 px
  } else if (bodyPlan === 'insect') {
    rawRadius = 3.2 + genome.size * 3.2; // 3.2 - 6.4 px
  } else if (bodyPlan === 'flier') {
    rawRadius = 4.2 + genome.size * 4.0; // 4.2 - 8.2 px
  } else if (bodyPlan === 'fish') {
    rawRadius = 4.4 + genome.size * 9.4; // 4.4 - 13.8 px
  } else if (bodyPlan === 'amphibian') {
    rawRadius = 5.0 + genome.size * 7.6; // 5.0 - 12.6 px
  } else {
    rawRadius = 6.6 + genome.size * 12.6; // 6.6 - 19.2 px
  }
  const radius = rawRadius;

  const mass =
    Math.pow(radius / 8.0, 1.85) *
    (1 + (segmentCount - 1) * 0.04) *
    (bodyPlan === 'flier' ? 0.72 : bodyPlan === 'insect' ? 0.76 : 1.0);

  const armorPenalty = 1 - genome.armor * 0.26;
  const limbBonus =
    bodyPlan === 'microbe'
      ? 0.62
      : bodyPlan === 'insect'
        ? 1.12 + genome.limbs * 0.1
        : 1 + genome.limbs * 0.14;
  const wingBonus = bodyPlan === 'flier' ? 1.18 + genome.wings * 0.14 : 1.0;
  const streamlineMult = activeFeatures.includes('streamlined_body') ? 1.1 : 1.0;
  const ciliaMult = activeFeatures.includes('cilia_propulsion') ? 1.12 : 1.0;
  const maxSpeed = (48 + genome.speed * 134) * armorPenalty * limbBonus * wingBonus * streamlineMult;

  const eyeVisionBonus = genome.eyeLevel >= 0.2 ? genome.eyeLevel * 44 : 0;
  const lateralBonus = activeFeatures.includes('lateral_line') ? 26 : 0;
  const hasElectroreception = activeFeatures.includes('electroreception');
  const hasEcholocation = activeFeatures.includes('echolocation');
  const sensoryFeatureBonus = (hasElectroreception ? 20 : 0) + (hasEcholocation ? 32 : 0);
  const visionPx = 58 + genome.visionRadius * 145 + eyeVisionBonus + lateralBonus + sensoryFeatureBonus;
  const compoundVisionBonus = activeFeatures.includes('compound_eyes') ? 0.08 : 0;
  const visionHalfAngle = Math.min(0.49, 0.25 + (1 - genome.diet) * 0.16 + compoundVisionBonus) * Math.PI;

  // Clade-specific metabolic trade-offs so no single body plan dominates
  let cladeCostFactor = 1.0;
  if (bodyPlan === 'insect') cladeCostFactor = 0.81;
  else if (bodyPlan === 'microbe') cladeCostFactor = 0.72;
  else if (bodyPlan === 'fish') cladeCostFactor = 0.86;
  else if (bodyPlan === 'amphibian') cladeCostFactor = 0.86;
  else if (bodyPlan === 'land_vertebrate') cladeCostFactor = 0.86;
  else if (bodyPlan === 'flier') cladeCostFactor = 0.9;

  const canCourt = activeFeatures.includes('courtship_mating');
  const canBuildNest = activeFeatures.includes('nest_building');
  const hasBroodCare = activeFeatures.includes('brood_care');
  const hasDesertAdapt = activeFeatures.includes('desert_adaptation');
  const isWarmBlooded = activeFeatures.includes('warm_blooded');
  const hasGillsRam = activeFeatures.includes('gills_ram');

  const displayBurn = canCourt ? 1 + genome.display * 0.08 : 1.0;
  const warmBloodBurn = isWarmBlooded ? 1.14 : 1.0;
  const gillsMult = hasGillsRam ? 0.88 : 1.0;
  const metabolicMultiplier =
    (1.12 - genome.efficiency * 0.56) *
    (1 + genome.armor * 0.12) *
    cladeCostFactor *
    displayBurn *
    warmBloodBurn *
    gillsMult;

  const acceleration =
    (210 + genome.speed * 180) *
    (1.12 - genome.efficiency * 0.34) *
    armorPenalty *
    ciliaMult *
    (bodyPlan === 'insect' ? 1.15 : 1.0);
  const reflexTurnBonus = activeFeatures.includes('rapid_reflexes') ? 1.18 : 1.0;
  const turnRate =
    (3.4 + (1 - genome.size) * 2.4) *
    (1.1 - genome.efficiency * 0.26) *
    reflexTurnBonus *
    (bodyPlan === 'insect' ? 1.25 : 1.0);

  const fatMult = activeFeatures.includes('fat_reserves') ? 1.35 : 1.0;
  const boneMult = bodyPlan === 'flier' ? 0.94 : bodyPlan === 'insect' ? 0.92 : 1.0;
  const baseEnergy = bodyPlan === 'microbe' ? 76 : 104;
  const maxEnergy = (baseEnergy + Math.pow(mass, 0.85) * 90) * (1 + genome.segmentation * 0.2) * fatMult * boneMult;
  const reproFactor = bodyPlan === 'insect' || bodyPlan === 'microbe' ? 0.56 : 0.58;
  const reproductionThreshold = maxEnergy * reproFactor;

  const defenseFactor = activeFeatures.includes('armor_shell') ? genome.armor * 0.62 : 0;
  const baseCamo = activeFeatures.includes('camouflage_patterns') ? genome.pattern * 0.38 : 0;
  const chromaCamo = activeFeatures.includes('chromatophores') ? 0.14 : 0;
  const burrowCamo = activeFeatures.includes('burrow_shelter') ? 0.1 : 0;
  const displayVisibilityLoss = canCourt ? genome.display * 0.14 : 0;
  const camouflageFactor = Math.min(0.68, Math.max(0, baseCamo + chromaCamo + burrowCamo - displayVisibilityLoss));
  const venomFactor = activeFeatures.includes('venom_glands') ? genome.venom * 0.65 : 0;
  const spinyCounter = activeFeatures.includes('spiny_fins') ? 0.36 : 0;
  const hornCounterFactor = (activeFeatures.includes('horns_antlers') ? genome.horns * 0.65 : 0) + spinyCounter;

  const hasInsulation = activeFeatures.includes('fur_plumage');
  const warmColdBonus = isWarmBlooded ? 0.26 : 0;
  const coldTolerance = Math.min(
    0.98,
    (hasInsulation ? 0.35 + genome.insulation * 0.65 : bodyPlan === 'fish' ? 0.65 : 0.14 + genome.fatStorage * 0.25) +
      warmColdBonus,
  );
  const heatTolerance = hasDesertAdapt
    ? Math.min(0.98, 0.72 + genome.aridityTolerance * 0.28)
    : hasInsulation
      ? Math.max(0.15, 0.85 - genome.insulation * 0.65)
      : 0.78;
  const burrowDesertBonus = activeFeatures.includes('burrow_shelter') ? 0.14 : 0;
  const desertTolerance = Math.min(
    0.98,
    (hasDesertAdapt ? 0.55 + genome.aridityTolerance * 0.45 : genome.aridityTolerance * 0.32) + burrowDesertBonus,
  );

  const canHibernate =
    activeFeatures.includes('hibernation') ||
    activeFeatures.includes('spore_cyst') ||
    (bodyPlan === 'insect' && genome.fatStorage >= 0.2);
  const canSprint = activeFeatures.includes('ambush_sprint');
  const canSwim = bodyPlan === 'microbe' || bodyPlan === 'fish' || bodyPlan === 'amphibian';

  const neuralBonus =
    (activeFeatures.includes('nerve_net') ? 0.04 : 0) +
    (activeFeatures.includes('ganglia_brain') ? 0.06 : 0) +
    (activeFeatures.includes('spatial_memory') ? 0.07 : 0) +
    (activeFeatures.includes('associative_learning') ? 0.08 : 0) +
    (activeFeatures.includes('social_learning') ? 0.05 : 0) +
    (activeFeatures.includes('tool_baiting') ? 0.06 : 0);
  const intelligenceScore = clamp01(genome.intelligence * 0.72 + neuralBonus);
  const intelligenceTier: IntelligenceTier =
    intelligenceScore >= 0.84
      ? 5
      : intelligenceScore >= 0.66
        ? 4
        : intelligenceScore >= 0.44
          ? 3
          : intelligenceScore >= 0.22
            ? 2
            : 1;
  const memoryCapacity = intelligenceTier === 1 ? 0 : intelligenceTier === 2 ? 1 : intelligenceTier;
  const brainEnergyCost = 1 + Math.pow(genome.intelligence, 1.45) * 0.18 * (1 - genome.efficiency * 0.28);
  const waterRetentionFactor = activeFeatures.includes('water_retention') ? 0.78 : 1.0;
  const venomResistance = activeFeatures.includes('venom_immunity') ? 0.45 : 1.0;

  return {
    bodyPlan,
    radius,
    mass,
    maxSpeed,
    acceleration,
    turnRate,
    visionPx,
    visionHalfAngle,
    metabolicMultiplier,
    maxEnergy,
    reproductionThreshold,
    segmentCount,
    defenseFactor,
    camouflageFactor,
    venomFactor,
    hornCounterFactor,
    coldTolerance,
    heatTolerance,
    desertTolerance,
    canHibernate,
    canSprint,
    canSwim,
    canCourt,
    canBuildNest,
    hasBroodCare,
    intelligenceScore,
    intelligenceTier,
    memoryCapacity,
    brainEnergyCost,
    waterRetentionFactor,
    venomResistance,
    hasMimicry: activeFeatures.includes('warning_mimicry'),
    hasElectroreception,
    hasEcholocation,
    hasAlarmCalls: activeFeatures.includes('alarm_calls'),
    hasPackTactics: activeFeatures.includes('pack_tactics'),
    hasSocialLearning: activeFeatures.includes('social_learning'),
    hasDeceptiveFeint: activeFeatures.includes('deceptive_feint'),
    hasToolBaiting: activeFeatures.includes('tool_baiting'),
    activeFeatures,
  };
}

export function createPrimordialGenome(variant: 0 | 1): Genome {
  return {
    speed: variant === 0 ? randomRange(0.28, 0.56) : randomRange(0.32, 0.62),
    size: variant === 0 ? randomRange(0.16, 0.34) : randomRange(0.22, 0.40),
    visionRadius: randomRange(0.28, 0.58),
    efficiency: randomRange(0.46, 0.78),
    diet: variant === 0 ? randomRange(0.04, 0.16) : randomRange(0.14, 0.26),
    complexity: randomRange(0.03, 0.08),
    segmentation: randomRange(0.0, 0.04),
    limbs: randomRange(0.0, 0.03),
    landAdaptation: randomRange(0.0, 0.04),
    exoskeleton: 0.0,
    eyeLevel: randomRange(0.02, 0.08),
    armor: 0.0,
    pattern: randomRange(0.02, 0.08),
    wings: 0.0,
    venom: 0.0,
    horns: 0.0,
    insulation: 0.0,
    fatStorage: randomRange(0.05, 0.15),
    sociality: randomRange(0.08, 0.22),
    hueShift: variant === 0 ? randomRange(0.36, 0.52) : randomRange(0.50, 0.68),
    display: randomRange(0.06, 0.18),
    parentalCare: randomRange(0.04, 0.14),
    aridityTolerance: randomRange(0.12, 0.28),
    intelligence: randomRange(0.03, 0.14),
    curiosity: randomRange(0.18, 0.52),
    reflexes: randomRange(0.15, 0.42),
    vocal: randomRange(0.0, 0.12),
    metabolismType: randomRange(0.12, 0.36),
    stealth: randomRange(0.12, 0.36),
  };
}

function mutateValue(value: number, sigma: number, min: number, max: number): number {
  return clampRange(value + gaussianRandom() * sigma, min, max);
}

export function mutateGenome(parent: Genome, mutationRate: number, parentAge = 8): Genome {
  const macro = Math.random() < 0.06 ? 1.85 : 1.0;
  const coreSigma = mutationRate * 0.36 * macro;

  // Gradual upward pressure early on, while ~42% of microbes remain in the persistent microbial tier
  let complexity: number;
  if (parent.complexity < 0.18 && Math.random() < 0.42) {
    complexity = clampRange(parent.complexity + gaussianRandom() * 0.02, 0.04, 0.16);
  } else {
    const earlyPush = parent.complexity < 0.55 ? 0.036 : 0.008;
    const complexityDrift =
      (earlyPush + Math.min(0.015, parentAge * 0.0004)) * (0.75 + mutationRate * 3.5);
    const complexitySigma = (0.024 + mutationRate * 0.18) * macro;
    complexity = clampRange(
      parent.complexity + complexityDrift + gaussianRandom() * complexitySigma,
      0.02,
      1.0,
    );
  }

  // Core morphological traits (Cope's rule gradual size radiation in terrestrial tetrapods)
  const sizeBias =
    complexity >= 0.44 && parent.landAdaptation >= 0.48 && parent.exoskeleton < 0.34 && parent.wings < 0.32
      ? 0.028 * (0.75 + mutationRate * 2.2)
      : 0;
  let size = mutateValue(parent.size + sizeBias, coreSigma, 0.05, 0.96);
  const speed = mutateValue(parent.speed, coreSigma, 0.05, 0.96);
  const visionRadius = mutateValue(parent.visionRadius, coreSigma, 0.05, 0.96);
  const efficiency = mutateValue(parent.efficiency, coreSigma, 0.05, 0.96);

  const gateCheck: Genome = {
    ...parent,
    complexity,
    size,
    speed,
    visionRadius,
    efficiency,
  };

  const eyesUnlocked = FEATURE_BY_ID.get('eyes_sensory')?.isUnlockedFor(gateCheck) ?? false;
  const multiUnlocked = FEATURE_BY_ID.get('multicellular')?.isUnlockedFor(gateCheck) ?? false;

  const eyeLevel = eyesUnlocked
    ? clampRange(parent.eyeLevel + 0.055 + gaussianRandom() * (0.05 + mutationRate * 0.25), 0.05, 1.0)
    : clampRange(parent.eyeLevel * 0.9 + randomRange(0, 0.03), 0, 0.14);

  const segmentation =
    complexity < 0.18
      ? clampRange(parent.segmentation * 0.85, 0, 0.14)
      : multiUnlocked
        ? clampRange(parent.segmentation + 0.058 + gaussianRandom() * (0.05 + mutationRate * 0.25), 0.04, 1.0)
        : clampRange(parent.segmentation * 0.9 + randomRange(0, 0.02), 0, 0.14);

  gateCheck.eyeLevel = eyeLevel;
  gateCheck.segmentation = segmentation;

  const jawsUnlocked = FEATURE_BY_ID.get('predation_jaws')?.isUnlockedFor(gateCheck) ?? false;
  const finsUnlocked = FEATURE_BY_ID.get('fins_tail')?.isUnlockedFor(gateCheck) ?? false;
  const armorUnlocked = FEATURE_BY_ID.get('armor_shell')?.isUnlockedFor(gateCheck) ?? false;
  const patternUnlocked = FEATURE_BY_ID.get('camouflage_patterns')?.isUnlockedFor(gateCheck) ?? false;
  const venomUnlocked = FEATURE_BY_ID.get('venom_glands')?.isUnlockedFor(gateCheck) ?? false;
  const fatUnlocked = FEATURE_BY_ID.get('fat_reserves')?.isUnlockedFor(gateCheck) ?? false;

  const limbs = finsUnlocked
    ? clampRange(parent.limbs + 0.056 + gaussianRandom() * (0.05 + mutationRate * 0.26), 0.04, 1.0)
    : clampRange(parent.limbs * 0.9 + randomRange(0, 0.02), 0, 0.14);

  gateCheck.limbs = limbs;

  // Clade branching on landAdaptation: majority of fish stay fish! Only ~16% pioneer onto land.
  const landUnlocked = FEATURE_BY_ID.get('amphibious_limbs')?.isUnlockedFor(gateCheck) ?? false;
  let landAdaptation = parent.landAdaptation;
  if (!landUnlocked) {
    landAdaptation = clampRange(parent.landAdaptation * 0.92 + randomRange(0, 0.02), 0, 0.16);
  } else if (parent.landAdaptation < 0.25) {
    if (Math.random() < 0.21) {
      landAdaptation = clampRange(parent.landAdaptation + randomRange(0.14, 0.26), 0.02, 1.0);
    } else {
      landAdaptation = clampRange(parent.landAdaptation + gaussianRandom() * 0.04, 0.0, 0.23);
    }
  } else if (parent.landAdaptation < 0.58) {
    const roll = Math.random();
    if (roll < 0.38) {
      landAdaptation = clampRange(parent.landAdaptation + randomRange(0.12, 0.24), 0.02, 1.0);
    } else if (roll < 0.46) {
      landAdaptation = clampRange(parent.landAdaptation - randomRange(0.12, 0.2), 0.02, 1.0);
    } else {
      landAdaptation = clampRange(parent.landAdaptation + gaussianRandom() * (0.05 + mutationRate * 0.22), 0.24, 0.62);
    }
  } else {
    landAdaptation = clampRange(
      parent.landAdaptation + gaussianRandom() * (0.045 + mutationRate * 0.22),
      0.45,
      1.0,
    );
  }

  gateCheck.landAdaptation = landAdaptation;

  // Insect exoskeleton branch: ~16% of small land pioneers diverge into 6-legged insects
  const insectPioneerEligible = complexity >= 0.4 && landAdaptation >= 0.42 && size <= 0.52;
  let exoskeleton = parent.exoskeleton;
  if (!insectPioneerEligible) {
    exoskeleton = clampRange(parent.exoskeleton * 0.9, 0, 0.25);
  } else if (parent.exoskeleton < 0.36) {
    if (Math.random() < 0.16) {
      exoskeleton = randomRange(0.42, 0.68);
      if (size > 0.45) {
        size = randomRange(0.26, 0.42);
        gateCheck.size = size;
      }
    } else {
      exoskeleton = clampRange(parent.exoskeleton + gaussianRandom() * 0.04, 0, 0.28);
    }
  } else {
    exoskeleton = clampRange(parent.exoskeleton + gaussianRandom() * (0.05 + mutationRate * 0.2), 0.36, 1.0);
  }
  gateCheck.exoskeleton = exoskeleton;

  // Armor: only non-insects invest in heavy armor plates (insects use exoskeleton)
  let armor =
    armorUnlocked && exoskeleton < 0.36
      ? clampRange(parent.armor + gaussianRandom() * (0.055 + mutationRate * 0.28) + (Math.random() < 0.3 ? 0.05 : -0.01), 0.0, 1.0)
      : clampRange(parent.armor * 0.85, 0.0, 0.2);
  gateCheck.armor = armor;

  // Lightweight flight branch: ~22% of light unarmored non-insect land animals sprout feathered wings
  const wingsPioneerEligible =
    complexity >= 0.62 &&
    landAdaptation >= 0.42 &&
    exoskeleton < 0.36 &&
    size <= 0.56 &&
    armor <= 0.34;
  let wings = 0.0;
  if (wingsPioneerEligible) {
    if (parent.wings < 0.34) {
      if (Math.random() < 0.22) {
        wings = randomRange(0.4, 0.64);
        size = randomRange(0.26, 0.43);
        armor = Math.min(armor, 0.18);
        gateCheck.size = size;
        gateCheck.armor = armor;
      } else {
        wings = clampRange(parent.wings + gaussianRandom() * 0.04, 0, 0.25);
      }
    } else {
      wings = clampRange(parent.wings + gaussianRandom() * (0.05 + mutationRate * 0.22), 0.28, 1.0);
    }
  } else if (exoskeleton >= 0.36 && complexity >= 0.52) {
    // Winged insects retain insectoid chitin flight without switching to avian fliers
    wings = clampRange(parent.wings + gaussianRandom() * 0.08 + 0.03, 0, 0.85);
  }

  const pattern = patternUnlocked
    ? clampRange(parent.pattern + 0.045 + gaussianRandom() * (0.05 + mutationRate * 0.25), 0.04, 1.0)
    : clampRange(parent.pattern * 0.92 + randomRange(0, 0.03), 0, 0.18);

  const venom = venomUnlocked
    ? clampRange(parent.venom + (Math.random() < 0.3 ? 0.09 : -0.01) + gaussianRandom() * (0.05 + mutationRate * 0.24), 0, 1)
    : 0.0;

  const fatStorage = fatUnlocked
    ? clampRange(parent.fatStorage + 0.045 + gaussianRandom() * (0.05 + mutationRate * 0.24), 0, 1)
    : clampRange(parent.fatStorage + gaussianRandom() * 0.03, 0, 0.28);

  const furUnlocked = FEATURE_BY_ID.get('fur_plumage')?.isUnlockedFor(gateCheck) ?? false;
  const insulation = furUnlocked
    ? clampRange(parent.insulation + 0.018 + gaussianRandom() * (0.055 + mutationRate * 0.24), 0, 1)
    : clampRange(parent.insulation * 0.9, 0, 0.2);

  const hornsUnlocked = FEATURE_BY_ID.get('horns_antlers')?.isUnlockedFor(gateCheck) ?? false;
  const horns = hornsUnlocked
    ? clampRange(parent.horns + (Math.random() < 0.32 ? 0.09 : -0.01) + gaussianRandom() * (0.05 + mutationRate * 0.24), 0, 1)
    : 0.0;

  const sociality = clampRange(
    parent.sociality + (complexity >= 0.5 ? 0.03 : 0) + gaussianRandom() * (0.05 + mutationRate * 0.24),
    0,
    1,
  );

  const maxDiet = jawsUnlocked ? 1.0 : 0.38;
  const isTerresVertebrate =
    complexity >= 0.46 && landAdaptation >= 0.52 && exoskeleton < 0.34 && wings < 0.32 && size >= 0.34;
  let diet: number;
  if (jawsUnlocked && isTerresVertebrate && parent.diet < 0.45 && Math.random() < 0.11) {
    diet = randomRange(0.56, 0.82);
  } else if (isTerresVertebrate && parent.diet > 0.55 && Math.random() < 0.11) {
    diet = randomRange(0.1, 0.28);
  } else {
    const dietDrift =
      jawsUnlocked && parent.diet < 0.5 && Math.random() < 0.12
        ? 0.08
        : parent.diet > 0.62 && Math.random() < 0.08
          ? -0.05
          : 0;
    diet = clampRange(parent.diet + dietDrift + gaussianRandom() * (coreSigma * 0.95), 0.0, maxDiet);
  }

  const hueShift = clampRange(parent.hueShift + gaussianRandom() * (0.03 + mutationRate * 0.16), 0.0, 1.0);

  const courtshipUnlocked = FEATURE_BY_ID.get('courtship_mating')?.isUnlockedFor(gateCheck) ?? false;
  const display = courtshipUnlocked
    ? clampRange(parent.display + 0.044 + gaussianRandom() * (0.055 + mutationRate * 0.24), 0.06, 1.0)
    : clampRange(parent.display * 0.92 + randomRange(0, 0.02), 0, 0.24);

  const nestUnlocked = complexity >= 0.42 && (limbs >= 0.22 || exoskeleton >= 0.36);
  const parentalCare = nestUnlocked
    ? clampRange(parent.parentalCare + 0.048 + gaussianRandom() * (0.055 + mutationRate * 0.26), 0.06, 1.0)
    : clampRange(parent.parentalCare * 0.92 + randomRange(0, 0.02), 0, 0.24);

  const desertUnlocked = complexity >= 0.4 && landAdaptation >= 0.42;
  const aridityTolerance = desertUnlocked
    ? clampRange(
        parent.aridityTolerance +
          (insulation < 0.38 ? 0.038 : -0.01) +
          gaussianRandom() * (0.055 + mutationRate * 0.25),
        0.05,
        1.0,
      )
    : clampRange(parent.aridityTolerance + gaussianRandom() * 0.03, 0.05, 0.38);

  // Terra Viva 4.0 cognition, reflexes, vocal, warm-bloodedness & stealth genes
  let intelligence: number;
  if (complexity < 0.22) {
    intelligence = clampRange(parent.intelligence + gaussianRandom() * 0.03 + 0.008, 0.02, 0.24);
  } else if (exoskeleton >= 0.36) {
    intelligence = clampRange(
      parent.intelligence + (Math.random() < 0.28 ? 0.025 : -0.015) + gaussianRandom() * 0.04,
      0.05,
      0.62,
    );
  } else {
    const branchRoll = Math.random();
    const iqDrift =
      branchRoll < 0.44 ? 0.036 + mutationRate * 0.18 : branchRoll > 0.72 ? -0.03 : 0.004;
    intelligence = clampRange(
      parent.intelligence + iqDrift + gaussianRandom() * (0.05 + mutationRate * 0.24),
      0.04,
      1.0,
    );
  }

  const curiosity =
    complexity >= 0.2
      ? clampRange(parent.curiosity + 0.02 + gaussianRandom() * (0.055 + mutationRate * 0.24), 0.05, 1.0)
      : clampRange(parent.curiosity + gaussianRandom() * 0.04, 0.08, 0.58);

  const reflexes =
    complexity >= 0.22
      ? clampRange(parent.reflexes + 0.024 + gaussianRandom() * (0.055 + mutationRate * 0.24), 0.08, 1.0)
      : clampRange(parent.reflexes + gaussianRandom() * 0.04, 0.1, 0.52);

  const vocal =
    complexity >= 0.32
      ? clampRange(parent.vocal + 0.045 + gaussianRandom() * (0.055 + mutationRate * 0.24), 0.02, 1.0)
      : clampRange(parent.vocal + gaussianRandom() * 0.03, 0.0, 0.26);

  const metabolismType =
    complexity >= 0.38 && landAdaptation >= 0.4
      ? clampRange(parent.metabolismType + 0.03 + gaussianRandom() * (0.05 + mutationRate * 0.24), 0.08, 1.0)
      : clampRange(parent.metabolismType + gaussianRandom() * 0.03, 0.08, 0.42);

  const stealth =
    complexity >= 0.2
      ? clampRange(parent.stealth + 0.022 + gaussianRandom() * (0.055 + mutationRate * 0.24), 0.05, 1.0)
      : clampRange(parent.stealth + gaussianRandom() * 0.04, 0.08, 0.42);

  return {
    speed,
    size,
    visionRadius,
    efficiency,
    diet,
    complexity,
    segmentation,
    limbs,
    landAdaptation,
    exoskeleton,
    eyeLevel,
    armor,
    pattern,
    wings,
    venom,
    horns,
    insulation,
    fatStorage,
    sociality,
    hueShift,
    display,
    parentalCare,
    aridityTolerance,
    intelligence,
    curiosity,
    reflexes,
    vocal,
    metabolismType,
    stealth,
  };
}

function blendGene(a: number, b: number): number {
  const w = 0.25 + Math.random() * 0.5;
  return a * w + b * (1 - w);
}

export function crossoverAndMutate(
  parentA: Genome,
  parentB: Genome,
  mutationRate: number,
  parentAge = 10,
): Genome {
  const blended: Genome = {
    speed: blendGene(parentA.speed, parentB.speed),
    size: blendGene(parentA.size, parentB.size),
    visionRadius: blendGene(parentA.visionRadius, parentB.visionRadius),
    efficiency: blendGene(parentA.efficiency, parentB.efficiency),
    diet:
      Math.abs(parentA.diet - parentB.diet) > 0.24
        ? Math.random() < 0.5
          ? parentA.diet
          : parentB.diet
        : blendGene(parentA.diet, parentB.diet),
    complexity: Math.max(parentA.complexity, parentB.complexity) * 0.65 + Math.min(parentA.complexity, parentB.complexity) * 0.35,
    segmentation: blendGene(parentA.segmentation, parentB.segmentation),
    limbs: blendGene(parentA.limbs, parentB.limbs),
    landAdaptation: blendGene(parentA.landAdaptation, parentB.landAdaptation),
    exoskeleton: Math.random() < 0.5 ? parentA.exoskeleton : parentB.exoskeleton,
    eyeLevel: blendGene(parentA.eyeLevel, parentB.eyeLevel),
    armor: blendGene(parentA.armor, parentB.armor),
    pattern: blendGene(parentA.pattern, parentB.pattern),
    wings: Math.random() < 0.5 ? parentA.wings : parentB.wings,
    venom: blendGene(parentA.venom, parentB.venom),
    horns: blendGene(parentA.horns, parentB.horns),
    insulation: blendGene(parentA.insulation, parentB.insulation),
    fatStorage: blendGene(parentA.fatStorage, parentB.fatStorage),
    sociality: blendGene(parentA.sociality, parentB.sociality),
    hueShift: blendGene(parentA.hueShift, parentB.hueShift),
    display: blendGene(parentA.display, parentB.display),
    parentalCare: blendGene(parentA.parentalCare, parentB.parentalCare),
    aridityTolerance: blendGene(parentA.aridityTolerance, parentB.aridityTolerance),
    intelligence: blendGene(parentA.intelligence, parentB.intelligence),
    curiosity: blendGene(parentA.curiosity, parentB.curiosity),
    reflexes: blendGene(parentA.reflexes, parentB.reflexes),
    vocal: blendGene(parentA.vocal, parentB.vocal),
    metabolismType: blendGene(parentA.metabolismType, parentB.metabolismType),
    stealth: blendGene(parentA.stealth, parentB.stealth),
  };

  return mutateGenome(blended, mutationRate * 0.9, parentAge);
}

export function classifyDiet(diet: number): DietCategory {
  if (diet < 0.36) return 'herbivore';
  if (diet <= 0.64) return 'omnivore';
  return 'predator';
}

export function geneticDistance(a: Genome, b: Genome): number {
  const ds = (a.speed - b.speed) * 0.7;
  const dz = (a.size - b.size) * 1.1;
  const dd = (a.diet - b.diet) * 1.8;
  const dl = (a.landAdaptation - b.landAdaptation) * 1.8;
  const de = (a.exoskeleton - b.exoskeleton) * 1.9;
  const dw = (a.wings - b.wings) * 2.1;
  const da = (a.armor - b.armor) * 1.1;
  const dm = (a.segmentation - b.segmentation) * 0.9;
  const dh = (a.hueShift - b.hueShift) * 1.2;
  const dDis = (a.display - b.display) * 0.45;
  const dPar = (a.parentalCare - b.parentalCare) * 0.45;
  const dAr = (a.aridityTolerance - b.aridityTolerance) * 0.55;
  const dIntel = (a.intelligence - b.intelligence) * 0.8;
  const dStealth = (a.stealth - b.stealth) * 0.5;
  return Math.sqrt(
    ds * ds +
      dz * dz +
      dd * dd +
      dl * dl +
      de * de +
      dw * dw +
      da * da +
      dm * dm +
      dh * dh +
      dDis * dDis +
      dPar * dPar +
      dAr * dAr +
      dIntel * dIntel +
      dStealth * dStealth,
  );
}

export function getCreatureEvolutionStage(c: Creature): EvolutionStage {
  switch (c.bodyPlan) {
    case 'microbe':
      return 1;
    case 'fish':
      return 2;
    case 'amphibian':
    case 'insect':
      return 3;
    case 'land_vertebrate':
    case 'flier':
      return c.genome.complexity >= 0.82 && c.genome.intelligence >= 0.62 ? 5 : 4;
  }
}

export function createStageGenome(stage: EvolutionStage, altVariant = false): Genome {
  const base = createPrimordialGenome(altVariant ? 1 : 0);

  if (stage === 1) {
    return {
      ...base,
      speed: 0.44,
      size: 0.24,
      visionRadius: 0.42,
      efficiency: 0.68,
      diet: altVariant ? 0.24 : 0.12,
      complexity: 0.08,
      intelligence: 0.08,
      stealth: 0.28,
    };
  }

  if (stage === 2) {
    return {
      ...base,
      speed: 0.58,
      size: altVariant ? 0.28 : 0.44,
      visionRadius: 0.58,
      efficiency: 0.64,
      diet: altVariant ? 0.18 : 0.56,
      complexity: 0.3,
      segmentation: 0.44,
      limbs: 0.28,
      landAdaptation: 0.08,
      eyeLevel: 0.48,
      stealth: 0.38,
      intelligence: 0.26,
      curiosity: 0.42,
      reflexes: 0.48,
      hueShift: altVariant ? 0.54 : 0.06,
    };
  }

  if (stage === 3) {
    if (altVariant) {
      // Fliegendes Insekt (Chitin-Mandibeln)
      return {
        ...base,
        speed: 0.62,
        size: 0.34,
        visionRadius: 0.62,
        efficiency: 0.68,
        diet: 0.24,
        complexity: 0.48,
        segmentation: 0.52,
        limbs: 0.52,
        landAdaptation: 0.62,
        exoskeleton: 0.58,
        eyeLevel: 0.56,
        wings: 0.46,
        stealth: 0.46,
        intelligence: 0.34,
        curiosity: 0.48,
        reflexes: 0.56,
        hueShift: 0.14,
      };
    }
    // Küsten-Amphibie (Pfoten & Klauen)
    return {
      ...base,
      speed: 0.54,
      size: 0.46,
      visionRadius: 0.6,
      efficiency: 0.64,
      diet: 0.5,
      complexity: 0.48,
      segmentation: 0.32,
      limbs: 0.46,
      landAdaptation: 0.44,
      exoskeleton: 0.04,
      eyeLevel: 0.54,
      stealth: 0.44,
      vocal: 0.4,
      intelligence: 0.42,
      curiosity: 0.52,
      reflexes: 0.52,
      parentalCare: 0.36,
      hueShift: 0.34,
    };
  }

  if (stage === 4) {
    if (altVariant) {
      // Flugtier / Greifvogel (Schnabel)
      return {
        ...base,
        speed: 0.76,
        size: 0.38,
        visionRadius: 0.76,
        efficiency: 0.62,
        diet: 0.54,
        complexity: 0.74,
        segmentation: 0.28,
        limbs: 0.42,
        landAdaptation: 0.74,
        exoskeleton: 0.05,
        eyeLevel: 0.76,
        armor: 0.08,
        wings: 0.68,
        insulation: 0.48,
        fatStorage: 0.38,
        sociality: 0.52,
        display: 0.55,
        parentalCare: 0.62,
        aridityTolerance: 0.48,
        intelligence: 0.44,
        curiosity: 0.6,
        reflexes: 0.68,
        vocal: 0.55,
        metabolismType: 0.7,
        stealth: 0.36,
        hueShift: 0.58,
      };
    }
    // Großes Landtier (Pfoten & Klauen — hält Intelligenz < 0.48 für klares Stufe-4-Profil)
    return {
      ...base,
      speed: 0.64,
      size: 0.74,
      visionRadius: 0.7,
      efficiency: 0.64,
      diet: 0.62,
      complexity: 0.72,
      segmentation: 0.28,
      limbs: 0.54,
      landAdaptation: 0.82,
      exoskeleton: 0.04,
      eyeLevel: 0.72,
      armor: 0.28,
      pattern: 0.45,
      horns: 0.42,
      insulation: 0.46,
      fatStorage: 0.48,
      sociality: 0.48,
      display: 0.52,
      parentalCare: 0.56,
      aridityTolerance: 0.54,
      intelligence: 0.42,
      curiosity: 0.54,
      reflexes: 0.6,
      vocal: 0.5,
      metabolismType: 0.64,
      stealth: 0.42,
      hueShift: 0.08,
    };
  }

  // Stage 5: Hochentwickelte Greifhand-Spezies (Werkzeugnutzer, Rudel, Kognition Stufe 5)
  return {
    ...base,
    speed: 0.68,
    size: 0.68,
    visionRadius: 0.78,
    efficiency: 0.68,
    diet: 0.58,
    complexity: 0.92,
    segmentation: 0.34,
    limbs: 0.78,
    landAdaptation: 0.88,
    exoskeleton: 0.02,
    eyeLevel: 0.84,
    armor: 0.22,
    pattern: 0.54,
    horns: 0.28,
    insulation: 0.52,
    fatStorage: 0.52,
    sociality: 0.74,
    display: 0.62,
    parentalCare: 0.74,
    aridityTolerance: 0.62,
    intelligence: 0.86,
    curiosity: 0.8,
    reflexes: 0.76,
    vocal: 0.72,
    metabolismType: 0.72,
    stealth: 0.56,
    hueShift: altVariant ? 0.76 : 0.44,
  };
}

