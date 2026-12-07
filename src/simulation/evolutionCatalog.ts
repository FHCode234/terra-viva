import type { BodyPlan, EvolutionFeatureDef, EvolutionFeatureId, Genome } from './types.ts';

export const EPOCH_NAMES: Record<1 | 2 | 3 | 4 | 5, string> = {
  1: 'Epoche I · Ursuppe',
  2: 'Epoche II · Mehrzeller',
  3: 'Epoche III · Meeresfauna',
  4: 'Epoche IV · Landgang & Insekten',
  5: 'Epoche V · Klima & Artenvielfalt',
};

export function getBodyPlan(g: Genome): BodyPlan {
  // Lightweight birds / gliders (physically constrained to light, unarmored, non-chitinous bodies)
  if (
    g.complexity >= 0.64 &&
    g.wings >= 0.34 &&
    g.landAdaptation >= 0.42 &&
    g.exoskeleton < 0.36 &&
    g.size <= 0.46 &&
    g.armor <= 0.24
  ) {
    return 'flier';
  }
  // Small chitinous arthropods on land (tracheal size limit, cannot swim)
  if (g.complexity >= 0.40 && g.landAdaptation >= 0.42 && g.exoskeleton >= 0.36 && g.size <= 0.48) {
    return 'insect';
  }
  // Terrestrial tetrapods (reptiles & mammals)
  if (g.complexity >= 0.46 && g.limbs >= 0.28 && g.landAdaptation >= 0.60) {
    return 'land_vertebrate';
  }
  // Amphibious shoreline dwellers
  if (g.complexity >= 0.40 && g.limbs >= 0.26 && g.landAdaptation >= 0.28) {
    return 'amphibian';
  }
  // Multicellular marine fish & sea fauna
  if (g.complexity >= 0.18 && (g.segmentation >= 0.20 || g.limbs >= 0.20)) {
    return 'fish';
  }
  return 'microbe';
}

export const EVOLUTION_FEATURES: readonly EvolutionFeatureDef[] = [
  // Epoche 1
  {
    id: 'cell_nucleus',
    name: 'Zellkern & Geißel',
    shortLabel: 'Zellkern',
    description: 'Einfache Einzeller mit Geißelantrieb in Küstengewässern.',
    category: 'morphology',
    epoch: 1,
    minComplexity: 0,
    isUnlockedFor: () => true,
    isExpressed: () => true,
  },
  {
    id: 'chemoreception',
    name: 'Chemorezeption',
    shortLabel: 'Chemosinn',
    description: 'Erspürt Nährstoffkonzentrationen über gelöste Moleküle.',
    category: 'sensory',
    epoch: 1,
    minComplexity: 0.08,
    isUnlockedFor: (g) => g.complexity >= 0.08,
    isExpressed: (g) => g.complexity >= 0.08 && g.visionRadius >= 0.3,
  },
  {
    id: 'photosynthesis_plastids',
    name: 'Photosynthese-Plastiden',
    shortLabel: 'Plastiden',
    description: 'Einzeller gewinnen im Sonnenlicht sanfte Grundenergie zusätzlich zum Plankton.',
    category: 'climate',
    epoch: 1,
    minComplexity: 0.06,
    isUnlockedFor: (g) => g.complexity >= 0.06,
    isExpressed: (g) => getBodyPlan(g) === 'microbe' && g.diet < 0.35 && g.efficiency >= 0.45,
  },
  {
    id: 'cilia_propulsion',
    name: 'Wimpernkranz-Antrieb',
    shortLabel: 'Wimpern',
    description: 'Feine Wimpernhaare erhöhen Beschleunigung und Wendigkeit im Wasser.',
    category: 'locomotion',
    epoch: 1,
    minComplexity: 0.09,
    isUnlockedFor: (g) => g.complexity >= 0.09,
    isExpressed: (g) => g.complexity >= 0.09 && g.speed >= 0.36,
  },
  {
    id: 'spore_cyst',
    name: 'Dauersporen-Zyste',
    shortLabel: 'Spore',
    description: 'Schützt Mikroorganismen in kargen oder kalten Phasen vor Energieverlust.',
    category: 'climate',
    epoch: 1,
    minComplexity: 0.11,
    isUnlockedFor: (g) => g.complexity >= 0.11,
    isExpressed: (g) => g.complexity >= 0.11 && g.fatStorage >= 0.22,
  },
  {
    id: 'nerve_net',
    name: 'Diffuses Nervennetz',
    shortLabel: 'Nervennetz',
    description: 'Erste neuronale Reizleitung ermöglicht gerichtete Flucht- und Suchreflexe.',
    category: 'cognition',
    epoch: 1,
    minComplexity: 0.12,
    requires: ['chemoreception'],
    isUnlockedFor: (g) => g.complexity >= 0.12,
    isExpressed: (g) => g.complexity >= 0.12 && g.intelligence >= 0.08,
  },

  // Epoche 2
  {
    id: 'eyes_sensory',
    name: 'Augen & Sinnesfühler',
    shortLabel: 'Augen',
    description: 'Lichtempfindliche Augenpaare und Fühler für gezielte Navigation.',
    category: 'sensory',
    epoch: 2,
    minComplexity: 0.14,
    isUnlockedFor: (g) => g.complexity >= 0.14,
    isExpressed: (g) => g.complexity >= 0.14 && g.eyeLevel >= 0.2,
  },
  {
    id: 'multicellular',
    name: 'Mehrzelliger Körperbau',
    shortLabel: 'Mehrzeller',
    description: 'Gegliederte Körpersegmente ermöglichen größere Organismen.',
    category: 'morphology',
    epoch: 2,
    minComplexity: 0.16,
    isUnlockedFor: (g) => g.complexity >= 0.16,
    isExpressed: (g) => g.complexity >= 0.16 && g.segmentation >= 0.2,
  },
  {
    id: 'ganglia_brain',
    name: 'Ganglien-Zentralhirn',
    shortLabel: 'Ganglien',
    description: 'Bündelt Nervenknoten am Kopf für vorausschauende Zielverfolgung.',
    category: 'cognition',
    epoch: 2,
    minComplexity: 0.18,
    requires: ['nerve_net'],
    isUnlockedFor: (g) => g.complexity >= 0.18 && g.intelligence >= 0.1,
    isExpressed: (g) => g.complexity >= 0.18 && g.intelligence >= 0.16,
  },
  {
    id: 'streamlined_body',
    name: 'Stromlinien-Rumpf',
    shortLabel: 'Stromlinie',
    description: 'Reduziert Strömungs- und Luftwiderstand für +10% Spitzentempo.',
    category: 'locomotion',
    epoch: 2,
    minComplexity: 0.2,
    requires: ['multicellular'],
    isUnlockedFor: (g) => g.complexity >= 0.2 && g.segmentation >= 0.2,
    isExpressed: (g) => g.complexity >= 0.2 && g.segmentation >= 0.2 && g.speed >= 0.46,
  },
  {
    id: 'gills_ram',
    name: 'Kiemenatmung',
    shortLabel: 'Kiemen',
    description: 'Effizienter Sauerstoffaustausch im Wasser senkt Schwimmkosten.',
    category: 'morphology',
    epoch: 2,
    minComplexity: 0.21,
    requires: ['multicellular'],
    isUnlockedFor: (g) => g.complexity >= 0.21 && g.segmentation >= 0.2 && g.landAdaptation < 0.32,
    isExpressed: (g) =>
      g.complexity >= 0.21 && g.segmentation >= 0.2 && g.landAdaptation < 0.32 && g.speed >= 0.42,
  },
  {
    id: 'filter_feeding',
    name: 'Filter-Barten',
    shortLabel: 'Filtermaul',
    description: 'Größere Fangreichweite beim Einsammeln von feinem Plankton im Wasser.',
    category: 'morphology',
    epoch: 2,
    minComplexity: 0.19,
    requires: ['multicellular'],
    isUnlockedFor: (g) => g.complexity >= 0.19 && g.segmentation >= 0.2 && g.diet < 0.32,
    isExpressed: (g) =>
      g.complexity >= 0.19 && g.segmentation >= 0.2 && g.diet < 0.3 && g.landAdaptation < 0.32,
  },
  {
    id: 'chromatophores',
    name: 'Chromatophoren-Haut',
    shortLabel: 'Farbwechsel',
    description: 'Dynamische Pigmentzellen erschweren Räubern die Zielerfassung.',
    category: 'combat',
    epoch: 2,
    minComplexity: 0.23,
    requires: ['eyes_sensory'],
    isUnlockedFor: (g) => g.complexity >= 0.23 && g.eyeLevel >= 0.2,
    isExpressed: (g) => g.complexity >= 0.23 && g.pattern >= 0.25 && g.stealth >= 0.28,
  },
  {
    id: 'swim_bladder',
    name: 'Schwimmblase',
    shortLabel: 'Schwimmblase',
    description: 'Spart 26% Bewegungsenergie durch neutralen Auftrieb im Wasser.',
    category: 'locomotion',
    epoch: 2,
    minComplexity: 0.22,
    requires: ['multicellular'],
    isUnlockedFor: (g) => g.complexity >= 0.22 && g.segmentation >= 0.2 && g.landAdaptation < 0.28,
    isExpressed: (g) =>
      g.complexity >= 0.22 &&
      g.segmentation >= 0.2 &&
      g.landAdaptation < 0.28 &&
      g.efficiency >= 0.45,
  },
  {
    id: 'lateral_line',
    name: 'Seitenlinienorgan',
    shortLabel: 'Seitenlinie',
    description: 'Nimmt Strömungen und Beutebewegungen im Wasser präzise wahr.',
    category: 'sensory',
    epoch: 2,
    minComplexity: 0.24,
    requires: ['eyes_sensory'],
    isUnlockedFor: (g) => g.complexity >= 0.24 && g.eyeLevel >= 0.2 && g.landAdaptation < 0.3,
    isExpressed: (g) =>
      g.complexity >= 0.24 && g.eyeLevel >= 0.2 && g.landAdaptation < 0.3 && g.visionRadius >= 0.42,
  },

  // Epoche 3
  {
    id: 'fins_tail',
    name: 'Flossen & Schwanzruder',
    shortLabel: 'Flossen',
    description: 'Hydrodynamische Flossenpaare für wendiges Schwimmen.',
    category: 'locomotion',
    epoch: 3,
    minComplexity: 0.26,
    requires: ['multicellular'],
    isUnlockedFor: (g) => g.complexity >= 0.26 && g.segmentation >= 0.2,
    isExpressed: (g) => g.complexity >= 0.26 && g.segmentation >= 0.2 && g.limbs >= 0.2,
  },
  {
    id: 'predation_jaws',
    name: 'Kiefer & Jagdinstinkt',
    shortLabel: 'Kiefer',
    description: 'Spezialisierte Kiefer ermöglichen aktive Verfolgungsjagd.',
    category: 'combat',
    epoch: 3,
    minComplexity: 0.28,
    requires: ['eyes_sensory'],
    isUnlockedFor: (g) => g.complexity >= 0.28 && g.eyeLevel >= 0.2,
    isExpressed: (g) => g.complexity >= 0.28 && g.eyeLevel >= 0.2 && g.diet >= 0.48,
  },
  {
    id: 'armor_shell',
    name: 'Rücken- & Schuppenpanzer',
    shortLabel: 'Panzer',
    description: 'Schützende Platten dämpfen Bisse, kosten aber Wendigkeit und Auftrieb.',
    category: 'combat',
    epoch: 3,
    minComplexity: 0.32,
    requires: ['multicellular'],
    isUnlockedFor: (g) => g.complexity >= 0.32 && g.segmentation >= 0.2,
    isExpressed: (g) => g.complexity >= 0.32 && g.segmentation >= 0.2 && g.armor >= 0.26,
  },
  {
    id: 'ink_cloud',
    name: 'Tintenwolke',
    shortLabel: 'Tinte',
    description: 'Verwirrt verfolgende Meeresräuber auf der Flucht.',
    category: 'combat',
    epoch: 3,
    minComplexity: 0.34,
    requires: ['fins_tail'],
    isUnlockedFor: (g) =>
      g.complexity >= 0.34 && g.segmentation >= 0.2 && g.limbs >= 0.2 && g.landAdaptation < 0.28,
    isExpressed: (g) =>
      g.complexity >= 0.34 &&
      g.segmentation >= 0.2 &&
      g.limbs >= 0.2 &&
      g.landAdaptation < 0.28 &&
      g.diet < 0.45 &&
      g.pattern >= 0.32,
  },
  {
    id: 'biolum_lure',
    name: 'Tiefsee-Locklicht',
    shortLabel: 'Locklicht',
    description: 'Leuchtender Köder lockt kleine Beute im Ozean an.',
    category: 'behavior',
    epoch: 3,
    minComplexity: 0.36,
    requires: ['predation_jaws'],
    isUnlockedFor: (g) => g.complexity >= 0.36 && g.eyeLevel >= 0.2 && g.landAdaptation < 0.28,
    isExpressed: (g) =>
      g.complexity >= 0.36 &&
      g.eyeLevel >= 0.2 &&
      g.landAdaptation < 0.28 &&
      g.diet >= 0.55 &&
      g.speed < 0.65,
  },
  {
    id: 'courtship_mating',
    name: 'Balz & Paarung',
    shortLabel: 'Paarung',
    description: 'Zwei Geschlechter finden über Balzschmuck zueinander und rekombinieren ihr Erbgut.',
    category: 'behavior',
    epoch: 3,
    minComplexity: 0.3,
    requires: ['eyes_sensory'],
    isUnlockedFor: (g) => g.complexity >= 0.3 && g.eyeLevel >= 0.2,
    isExpressed: (g) =>
      g.complexity >= 0.3 &&
      g.eyeLevel >= 0.2 &&
      g.display >= 0.28 &&
      getBodyPlan(g) !== 'microbe',
  },
  {
    id: 'electroreception',
    name: 'Elektrorezeption',
    shortLabel: 'Elektrosinn',
    description: 'Durchschaut Tintenwolken und Tarneffekte unter Wasser über elektrische Felder.',
    category: 'sensory',
    epoch: 3,
    minComplexity: 0.28,
    requires: ['lateral_line'],
    isUnlockedFor: (g) => g.complexity >= 0.28 && g.landAdaptation < 0.36,
    isExpressed: (g) =>
      g.complexity >= 0.28 &&
      g.landAdaptation < 0.36 &&
      g.visionRadius >= 0.45 &&
      g.intelligence >= 0.22,
  },
  {
    id: 'spiny_fins',
    name: 'Stachelstrahlen',
    shortLabel: 'Stacheln',
    description: 'Scharfe Rückenstacheln fügen angreifenden Wasserräubern Gegenverletzungen zu.',
    category: 'combat',
    epoch: 3,
    minComplexity: 0.3,
    requires: ['fins_tail'],
    isUnlockedFor: (g) => g.complexity >= 0.3 && g.segmentation >= 0.2 && g.landAdaptation < 0.35,
    isExpressed: (g) => g.complexity >= 0.3 && g.landAdaptation < 0.35 && g.armor >= 0.22,
  },
  {
    id: 'schooling_sync',
    name: 'Schwarmsynchronisation',
    shortLabel: 'Schwarm',
    description: 'Koordinierte Schwarmmanöver verwirren Jäger und senken deren Trefferquote.',
    category: 'behavior',
    epoch: 3,
    minComplexity: 0.31,
    requires: ['ganglia_brain'],
    isUnlockedFor: (g) => g.complexity >= 0.31 && g.eyeLevel >= 0.2 && g.sociality >= 0.28,
    isExpressed: (g) =>
      g.complexity >= 0.31 && g.sociality >= 0.36 && g.intelligence >= 0.24 && g.diet < 0.55,
  },
  {
    id: 'spatial_memory',
    name: 'Raumgedächtnis',
    shortLabel: 'Gedächtnis',
    description: 'Merkt sich reiche Futterplätze, sichere Oasen und gefährliche Hinterhaltorte.',
    category: 'cognition',
    epoch: 3,
    minComplexity: 0.32,
    requires: ['ganglia_brain'],
    isUnlockedFor: (g) => g.complexity >= 0.32 && g.intelligence >= 0.24,
    isExpressed: (g) => g.complexity >= 0.32 && g.intelligence >= 0.28,
  },
  {
    id: 'venom_immunity',
    name: 'Giftresistenz',
    shortLabel: 'Immun',
    description: 'Mildert Schaden durch Giftdrüsen und Nesselzellen von Beute um 55%.',
    category: 'combat',
    epoch: 3,
    minComplexity: 0.35,
    requires: ['multicellular'],
    isUnlockedFor: (g) => g.complexity >= 0.35 && g.segmentation >= 0.2,
    isExpressed: (g) => g.complexity >= 0.35 && g.diet >= 0.4 && g.efficiency >= 0.48,
  },
  {
    id: 'rapid_reflexes',
    name: 'Blitzreflexe',
    shortLabel: 'Reflexe',
    description: 'Ermöglicht schlagartige Haken-Ausweichmanöver und +18% Drehgeschwindigkeit.',
    category: 'cognition',
    epoch: 3,
    minComplexity: 0.33,
    requires: ['nerve_net'],
    isUnlockedFor: (g) => g.complexity >= 0.33 && g.reflexes >= 0.36,
    isExpressed: (g) => g.complexity >= 0.33 && g.reflexes >= 0.46,
  },

  // Epoche 4
  {
    id: 'amphibious_limbs',
    name: 'Gliedmaßen & Landgang',
    shortLabel: 'Landgang',
    description: 'Laufbeine und Luftatmung erschließen Strände und Kontinente.',
    category: 'locomotion',
    epoch: 4,
    minComplexity: 0.4,
    requires: ['fins_tail'],
    isUnlockedFor: (g) => g.complexity >= 0.4 && g.segmentation >= 0.2 && g.limbs >= 0.24,
    isExpressed: (g) =>
      g.complexity >= 0.4 && g.segmentation >= 0.2 && g.limbs >= 0.26 && g.landAdaptation >= 0.28,
  },
  {
    id: 'exoskeleton',
    name: 'Chitin-Exoskelett (6 Beine)',
    shortLabel: 'Insektenbau',
    description: 'Leichter Chitinpanzer für kleine, flinke Land-Insekten (können nicht schwimmen).',
    category: 'morphology',
    epoch: 4,
    minComplexity: 0.4,
    requires: ['amphibious_limbs'],
    isUnlockedFor: (g) =>
      g.complexity >= 0.4 && g.landAdaptation >= 0.42 && g.size <= 0.48,
    isExpressed: (g) => getBodyPlan(g) === 'insect',
  },
  {
    id: 'desert_adaptation',
    name: 'Wüstenanpassung',
    shortLabel: 'Wüstenfest',
    description: 'Wassersparende Haut und Hitzetoleranz für dürre Sandwüsten.',
    category: 'climate',
    epoch: 4,
    minComplexity: 0.42,
    requires: ['amphibious_limbs'],
    isUnlockedFor: (g) => g.complexity >= 0.42 && g.landAdaptation >= 0.45,
    isExpressed: (g) =>
      g.complexity >= 0.42 &&
      g.landAdaptation >= 0.45 &&
      g.aridityTolerance >= 0.54 &&
      g.insulation <= 0.42,
  },
  {
    id: 'venom_glands',
    name: 'Giftdrüsen & Warnfarbe',
    shortLabel: 'Gift',
    description: 'Schädigt Angreifer bei Kontakt; typisch für Amphibien und Insekten.',
    category: 'combat',
    epoch: 4,
    minComplexity: 0.44,
    requires: ['multicellular'],
    isUnlockedFor: (g) => g.complexity >= 0.44 && g.segmentation >= 0.2,
    isExpressed: (g) => g.complexity >= 0.44 && g.segmentation >= 0.2 && g.venom >= 0.35,
  },
  {
    id: 'nest_building',
    name: 'Nestbau & Eiablage',
    shortLabel: 'Nestbau',
    description: 'Tiere errichten Erdhöhlen, Schilflager, Hügel oder Baumkronen-Nester für Gelege.',
    category: 'behavior',
    epoch: 4,
    minComplexity: 0.44,
    requires: ['courtship_mating'],
    isUnlockedFor: (g) =>
      g.complexity >= 0.44 && (g.limbs >= 0.22 || g.exoskeleton >= 0.36),
    isExpressed: (g) =>
      g.complexity >= 0.44 &&
      g.display >= 0.28 &&
      g.parentalCare >= 0.3 &&
      (g.limbs >= 0.22 || g.exoskeleton >= 0.36),
  },
  {
    id: 'camouflage_patterns',
    name: 'Tarnung & Musterung',
    shortLabel: 'Musterung',
    description: 'Streifen, Flecken oder Winkel senken die Sichtbarkeit für Jäger.',
    category: 'morphology',
    epoch: 4,
    minComplexity: 0.44,
    requires: ['multicellular'],
    isUnlockedFor: (g) => g.complexity >= 0.44 && g.segmentation >= 0.2,
    isExpressed: (g) => g.complexity >= 0.44 && g.segmentation >= 0.2 && g.pattern >= 0.28,
  },
  {
    id: 'fat_reserves',
    name: 'Energiespeicher',
    shortLabel: 'Fettreserven',
    description: 'Erhöht maximale Energiereserven um 35% für karge Wintermonate.',
    category: 'climate',
    epoch: 4,
    minComplexity: 0.46,
    requires: ['multicellular'],
    isUnlockedFor: (g) => g.complexity >= 0.46 && g.segmentation >= 0.2,
    isExpressed: (g) => g.complexity >= 0.46 && g.segmentation >= 0.2 && g.fatStorage >= 0.35,
  },
  {
    id: 'pheromone_trails',
    name: 'Pheromonspuren',
    shortLabel: 'Pheromone',
    description: 'Duftspuren führen Artgenossen zu ergiebigen Nektar- und Pflanzenquellen.',
    category: 'behavior',
    epoch: 4,
    minComplexity: 0.48,
    requires: ['chemoreception'],
    isUnlockedFor: (g) => g.complexity >= 0.48 && g.landAdaptation >= 0.35,
    isExpressed: (g) =>
      g.complexity >= 0.48 && g.landAdaptation >= 0.35 && g.sociality >= 0.32,
  },
  {
    id: 'brood_care',
    name: 'Brutpflege & Nestschutz',
    shortLabel: 'Brutpflege',
    description: 'Eltern bewachen ihr Gelege vor Nesträubern und beschleunigen das Schlüpfen.',
    category: 'behavior',
    epoch: 4,
    minComplexity: 0.49,
    requires: ['nest_building'],
    isUnlockedFor: (g) =>
      g.complexity >= 0.49 && g.parentalCare >= 0.3 && (g.limbs >= 0.22 || g.exoskeleton >= 0.36),
    isExpressed: (g) =>
      g.complexity >= 0.49 &&
      g.display >= 0.28 &&
      g.parentalCare >= 0.52 &&
      g.sociality >= 0.24,
  },
  {
    id: 'compound_eyes',
    name: 'Facettenaugen',
    shortLabel: 'Facetten',
    description: 'Erweitern das Sichtfeld von Insekten für flinkes Ausweichen.',
    category: 'sensory',
    epoch: 4,
    minComplexity: 0.4,
    requires: ['exoskeleton', 'eyes_sensory'],
    isUnlockedFor: (g) => g.complexity >= 0.4 && g.exoskeleton >= 0.36,
    isExpressed: (g) => getBodyPlan(g) === 'insect' && g.eyeLevel >= 0.3,
  },
  {
    id: 'chitin_mandibles',
    name: 'Chitin-Mandibeln',
    shortLabel: 'Mandibeln',
    description: 'Kräftige Beißwerkzeuge zerkleinern Früchte und hartes Laub um 25% schneller.',
    category: 'combat',
    epoch: 4,
    minComplexity: 0.42,
    requires: ['exoskeleton'],
    isUnlockedFor: (g) => g.complexity >= 0.42 && g.exoskeleton >= 0.36,
    isExpressed: (g) => getBodyPlan(g) === 'insect' && g.diet >= 0.32,
  },
  {
    id: 'burrow_shelter',
    name: 'Erdbau & Deckung',
    shortLabel: 'Erdbau',
    description: 'Nutzt Mulden und Deckung, um Wüstenhitze und Entdeckung zu verringern.',
    category: 'climate',
    epoch: 4,
    minComplexity: 0.43,
    requires: ['amphibious_limbs'],
    isUnlockedFor: (g) => g.complexity >= 0.43 && g.landAdaptation >= 0.45,
    isExpressed: (g) => g.complexity >= 0.43 && g.landAdaptation >= 0.45 && g.stealth >= 0.36,
  },
  {
    id: 'associative_learning',
    name: 'Assoziatives Lernen',
    shortLabel: 'Lernen',
    description: 'Merkt sich gefährliche Räuberarten und meidet frühere Überfall-Oasen.',
    category: 'cognition',
    epoch: 4,
    minComplexity: 0.45,
    requires: ['spatial_memory'],
    isUnlockedFor: (g) => g.complexity >= 0.45 && g.intelligence >= 0.38,
    isExpressed: (g) => g.complexity >= 0.45 && g.intelligence >= 0.44,
  },
  {
    id: 'warning_mimicry',
    name: 'Schutz-Mimikry',
    shortLabel: 'Mimikry',
    description: 'Ungiftige Arten tragen auffällige Warnstreifen und schrecken klügere Räuber ab.',
    category: 'combat',
    epoch: 4,
    minComplexity: 0.46,
    requires: ['camouflage_patterns'],
    isUnlockedFor: (g) => g.complexity >= 0.46 && g.diet < 0.48,
    isExpressed: (g) =>
      g.complexity >= 0.46 &&
      g.diet < 0.45 &&
      g.venom < 0.35 &&
      g.pattern >= 0.36 &&
      g.intelligence >= 0.32,
  },
  {
    id: 'water_retention',
    name: 'Nieren-Wassersparer',
    shortLabel: 'Wassersparer',
    description: 'Reduziert Wasserverlust an Land um 32% und verlängert Streifzüge zwischen Oasen.',
    category: 'climate',
    epoch: 4,
    minComplexity: 0.44,
    requires: ['amphibious_limbs'],
    isUnlockedFor: (g) => g.complexity >= 0.44 && g.landAdaptation >= 0.48,
    isExpressed: (g) => g.complexity >= 0.44 && g.landAdaptation >= 0.48 && g.aridityTolerance >= 0.42,
  },

  // Epoche 5
  {
    id: 'fur_plumage',
    name: 'Fell & Gefieder',
    shortLabel: 'Isolation',
    description: 'Schützt vor Winterfrost und kalten Gebirgen, überhitzt jedoch in heißen Savannen.',
    category: 'climate',
    epoch: 5,
    minComplexity: 0.52,
    requires: ['amphibious_limbs'],
    isUnlockedFor: (g) => g.complexity >= 0.52 && g.landAdaptation >= 0.44,
    isExpressed: (g) =>
      g.complexity >= 0.52 && g.landAdaptation >= 0.44 && g.insulation >= 0.35,
  },
  {
    id: 'hibernation',
    name: 'Winterschlaf',
    shortLabel: 'Winterschlaf',
    description: 'Senkt den Energieverbrauch bei Frost um 82% bis zum Frühling.',
    category: 'climate',
    epoch: 5,
    minComplexity: 0.5,
    requires: ['fat_reserves'],
    isUnlockedFor: (g) =>
      g.complexity >= 0.5 && g.landAdaptation >= 0.35 && g.fatStorage >= 0.3,
    isExpressed: (g) =>
      g.complexity >= 0.5 &&
      g.landAdaptation >= 0.35 &&
      g.fatStorage >= 0.34,
  },
  {
    id: 'horns_antlers',
    name: 'Hörner & Geweih',
    shortLabel: 'Geweih',
    description: 'Wehrhafte Pflanzenfresser fügen angreifenden Jägern Gegenschaden zu.',
    category: 'combat',
    epoch: 5,
    minComplexity: 0.56,
    requires: ['amphibious_limbs'],
    isUnlockedFor: (g) =>
      g.complexity >= 0.56 && g.landAdaptation >= 0.52 && g.exoskeleton < 0.36 && g.size >= 0.4,
    isExpressed: (g) =>
      g.complexity >= 0.56 &&
      g.landAdaptation >= 0.52 &&
      g.exoskeleton < 0.36 &&
      g.size >= 0.4 &&
      g.horns >= 0.36,
  },
  {
    id: 'ambush_sprint',
    name: 'Lauer- & Fluchtsprint',
    shortLabel: 'Sprint',
    description: 'Kurzer 1,45x Geschwindigkeitsschub bei Jagd oder Flucht.',
    category: 'locomotion',
    epoch: 5,
    minComplexity: 0.58,
    requires: ['amphibious_limbs'],
    isUnlockedFor: (g) => g.complexity >= 0.58 && g.limbs >= 0.32,
    isExpressed: (g) => g.complexity >= 0.58 && g.limbs >= 0.32 && g.speed >= 0.56,
  },
  {
    id: 'social_herding',
    name: 'Schwarm- & Herdeninstinkt',
    shortLabel: 'Herde',
    description: 'Koordinierte Gruppenbewegung erschwert einzelne Räuberangriffe.',
    category: 'behavior',
    epoch: 5,
    minComplexity: 0.6,
    requires: ['eyes_sensory', 'multicellular'],
    isUnlockedFor: (g) => g.complexity >= 0.6 && g.eyeLevel >= 0.2 && g.segmentation >= 0.2,
    isExpressed: (g) =>
      g.complexity >= 0.6 && g.eyeLevel >= 0.2 && g.sociality >= 0.44 && g.diet < 0.62,
  },
  {
    id: 'wings_gliding',
    name: 'Flügel & Flugfähigkeit',
    shortLabel: 'Flügel',
    description: 'Nur bei leichtem, ungepanzertem Körperbau möglich; hoher Energiebedarf im Flug.',
    category: 'locomotion',
    epoch: 5,
    minComplexity: 0.64,
    requires: ['amphibious_limbs'],
    isUnlockedFor: (g) =>
      g.complexity >= 0.64 &&
      g.landAdaptation >= 0.42 &&
      g.size <= 0.46 &&
      g.armor <= 0.24,
    isExpressed: (g) => getBodyPlan(g) === 'flier',
  },
  {
    id: 'seasonal_migration',
    name: 'Jahreszeiten-Zug',
    shortLabel: 'Migration',
    description: 'Zieht im Herbst Richtung wärmerer Küsten und im Frühling zurück ins Landesinnere.',
    category: 'behavior',
    epoch: 5,
    minComplexity: 0.66,
    requires: ['wings_gliding'],
    isUnlockedFor: (g) => g.complexity >= 0.66 && (getBodyPlan(g) === 'flier' || g.sociality >= 0.45),
    isExpressed: (g) =>
      g.complexity >= 0.66 &&
      g.visionRadius >= 0.42 &&
      (getBodyPlan(g) === 'flier' || g.sociality >= 0.55),
  },
  {
    id: 'warm_blooded',
    name: 'Endothermie (Warmblüter)',
    shortLabel: 'Warmblut',
    description: 'Stabile Körpertemperatur schützt im Winter und Gebirge, kostet aber mehr Grundenergie.',
    category: 'climate',
    epoch: 5,
    minComplexity: 0.54,
    requires: ['fur_plumage'],
    isUnlockedFor: (g) => g.complexity >= 0.54 && g.landAdaptation >= 0.48,
    isExpressed: (g) => g.complexity >= 0.54 && g.landAdaptation >= 0.48 && g.metabolismType >= 0.46,
  },
  {
    id: 'echolocation',
    name: 'Echoortung',
    shortLabel: 'Sonar',
    description: 'Hochfrequenzlaute orten Beute und Feinde selbst durch Tarnung und Trübung hindurch.',
    category: 'sensory',
    epoch: 5,
    minComplexity: 0.56,
    requires: ['eyes_sensory', 'spatial_memory'],
    isUnlockedFor: (g) =>
      g.complexity >= 0.56 &&
      (getBodyPlan(g) === 'flier' || getBodyPlan(g) === 'fish' || g.landAdaptation >= 0.52),
    isExpressed: (g) => g.complexity >= 0.56 && g.vocal >= 0.44 && g.visionRadius >= 0.48,
  },
  {
    id: 'alarm_calls',
    name: 'Soziale Warnrufe',
    shortLabel: 'Warnruf',
    description: 'Warnt Artgenossen im Umkreis vor Räubern und prägt Gefahrenorte in deren Gedächtnis ein.',
    category: 'cognition',
    epoch: 5,
    minComplexity: 0.52,
    requires: ['associative_learning'],
    isUnlockedFor: (g) => g.complexity >= 0.52 && g.sociality >= 0.32 && g.vocal >= 0.34,
    isExpressed: (g) =>
      g.complexity >= 0.52 && g.sociality >= 0.34 && g.vocal >= 0.38 && g.intelligence >= 0.46,
  },
  {
    id: 'pack_tactics',
    name: 'Koordinierte Rudeljagd',
    shortLabel: 'Rudel',
    description: 'Zwei oder mehr Jäger derselben Art umzingeln Beute koordiniert von zwei Flanken.',
    category: 'cognition',
    epoch: 5,
    minComplexity: 0.56,
    requires: ['associative_learning', 'predation_jaws'],
    isUnlockedFor: (g) => g.complexity >= 0.56 && g.diet >= 0.46 && g.intelligence >= 0.5,
    isExpressed: (g) =>
      g.complexity >= 0.56 && g.diet >= 0.48 && g.sociality >= 0.32 && g.intelligence >= 0.54,
  },
  {
    id: 'social_learning',
    name: 'Kulturelles Lernen',
    shortLabel: 'Weitergabe',
    description: 'Jungtiere erben die besten Futter- und Oasenplätze der Eltern; Herden tauschen Wissen.',
    category: 'cognition',
    epoch: 5,
    minComplexity: 0.62,
    requires: ['associative_learning', 'brood_care'],
    isUnlockedFor: (g) => g.complexity >= 0.62 && g.parentalCare >= 0.34 && g.intelligence >= 0.6,
    isExpressed: (g) => g.complexity >= 0.62 && g.parentalCare >= 0.38 && g.intelligence >= 0.66,
  },
  {
    id: 'deceptive_feint',
    name: 'Täuschungsmanöver',
    shortLabel: 'Finte',
    description: 'Schlägt im letzten Moment scharfe Haken gegen schnellere Verfolger.',
    category: 'cognition',
    epoch: 5,
    minComplexity: 0.58,
    requires: ['rapid_reflexes', 'associative_learning'],
    isUnlockedFor: (g) => g.complexity >= 0.58 && g.reflexes >= 0.46 && g.intelligence >= 0.54,
    isExpressed: (g) => g.complexity >= 0.58 && g.stealth >= 0.44 && g.intelligence >= 0.6,
  },
  {
    id: 'tool_baiting',
    name: 'Werkzeug & Köderlist',
    shortLabel: 'Werkzeug',
    description: 'Höchste Kognition: knackt gepanzerte Schalen um 35% effektiver und meidet Fallen.',
    category: 'cognition',
    epoch: 5,
    minComplexity: 0.68,
    requires: ['associative_learning'],
    isUnlockedFor: (g) => g.complexity >= 0.68 && g.intelligence >= 0.72,
    isExpressed: (g) =>
      g.complexity >= 0.68 &&
      g.curiosity >= 0.48 &&
      g.intelligence >= 0.78 &&
      getBodyPlan(g) !== 'microbe',
  },
];

export const FEATURE_BY_ID: ReadonlyMap<EvolutionFeatureId, EvolutionFeatureDef> = new Map(
  EVOLUTION_FEATURES.map((def) => [def.id, def]),
);

export function getExpressedFeatures(g: Genome): EvolutionFeatureId[] {
  const result: EvolutionFeatureId[] = [];
  for (let i = 0; i < EVOLUTION_FEATURES.length; i++) {
    const def = EVOLUTION_FEATURES[i];
    if (def.isExpressed(g)) {
      result.push(def.id);
    }
  }
  return result;
}

export function getCreatureEpoch(g: Genome): 1 | 2 | 3 | 4 | 5 {
  if (g.complexity >= 0.54 || getBodyPlan(g) === 'flier') return 5;
  if (g.complexity >= 0.40 || g.landAdaptation >= 0.28) return 4;
  if (g.complexity >= 0.26 || g.limbs >= 0.22 || g.armor >= 0.26) return 3;
  if (g.complexity >= 0.14 || g.segmentation >= 0.20 || g.eyeLevel >= 0.20) return 2;
  return 1;
}
