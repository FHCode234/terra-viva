import type { EcosystemSimulation } from './ecosystem.ts';
import { treeCanopyHeight } from './height3d.ts';
import type { AbilityCategory, CarriedItemKind, Creature, GripMode } from './types.ts';

export function foodKindLabel(kind: CarriedItemKind): string {
  switch (kind) {
    case 'plankton':
      return 'Plankton';
    case 'kelp':
      return 'Seetang';
    case 'nectar':
      return 'Blütennektar';
    case 'berries':
      return 'Beeren & Samen';
    case 'flora':
      return 'Gräser & Blätter';
    case 'fruit':
      return 'Baumfrucht';
    case 'canopy_leaves':
      return 'Baumkronen-Laub';
    case 'detritus':
      return 'Organik-Reste';
    case 'carrion':
      return 'Aas';
    case 'stick':
      return 'Nist-Zweig';
    case 'stone':
      return 'Werkzeug-Stein';
  }
}

export interface GripInfo {
  mode: GripMode;
  label: string;
  shortLabel: string;
  canCarry: boolean;
  canCarryHeavy: boolean;
  canUseTools: boolean;
  description: string;
}

export interface AbilityContext {
  sim: EcosystemSimulation;
  creature: Creature;
  cameraYaw: number;
}

export interface AbilityResult {
  ok: boolean;
  message: string;
  color?: string;
}

export interface AbilityDefinition {
  id: string;
  name: string;
  shortLabel: string;
  hotkey: string;
  icon: string;
  category: AbilityCategory;
  cooldownSec: number;
  energyCost: number;
  unlockHint: string;
  isUnlocked: (c: Creature) => boolean;
  isActive?: (c: Creature) => boolean;
  canExecute: (ctx: AbilityContext) => { ok: boolean; reason?: string };
  execute: (ctx: AbilityContext) => AbilityResult;
}

export interface AbilityUiStatus {
  def: AbilityDefinition;
  unlocked: boolean;
  active: boolean;
  canUse: boolean;
  cooldownRemaining: number;
  reason?: string;
}

export function getCreatureGripMode(c: Creature): GripInfo {
  if (c.bodyPlan === 'microbe') {
    return {
      mode: 'membrane',
      label: 'Zellmembran',
      shortLabel: 'Membran',
      canCarry: false,
      canCarryHeavy: false,
      canUseTools: false,
      description: 'Nimmt Mikro-Nahrung direkt durch Phagozytose auf.',
    };
  }
  if (c.bodyPlan === 'insect') {
    return {
      mode: 'mandibles',
      label: 'Chitin-Mandibeln',
      shortLabel: 'Mandibeln',
      canCarry: true,
      canCarryHeavy: false,
      canUseTools: false,
      description: 'Greift Nektar, Blätter und kleine Bröckchen präzise.',
    };
  }
  if (
    c.traits.hasToolBaiting ||
    ((c.bodyPlan === 'land_vertebrate' || c.bodyPlan === 'amphibian') &&
      c.genome.limbs >= 0.58 &&
      c.genome.intelligence >= 0.48)
  ) {
    return {
      mode: 'hands',
      label: 'Greifhände',
      shortLabel: 'Hände',
      canCarry: true,
      canCarryHeavy: true,
      canUseTools: true,
      description: 'Geschickte Hände zum Aufheben, Tragen, Klettern und Werkzeugnutzen.',
    };
  }
  if (c.genome.limbs >= 0.34 && (c.bodyPlan === 'land_vertebrate' || c.bodyPlan === 'amphibian')) {
    return {
      mode: 'paws',
      label: 'Pfoten & Klauen',
      shortLabel: 'Pfoten',
      canCarry: true,
      canCarryHeavy: true,
      canUseTools: false,
      description: 'Kräftige Gliedmaßen zum Festhalten, Klettern und Transportieren.',
    };
  }
  return {
    mode: 'mouth',
    label: c.bodyPlan === 'flier' ? 'Schnabel' : 'Maul',
    shortLabel: c.bodyPlan === 'flier' ? 'Schnabel' : 'Maul',
    canCarry: true,
    canCarryHeavy: false,
    canUseTools: false,
    description: 'Transportiert Beute oder Früchte direkt im Maul bzw. Schnabel.',
  };
}

export const ABILITY_REGISTRY: AbilityDefinition[] = [
  {
    id: 'eat_forage',
    name: 'Fressen / Sammeln',
    shortLabel: 'Fressen',
    hotkey: '1 / E',
    icon: '🍏',
    category: 'survival',
    cooldownSec: 0.45,
    energyCost: 0,
    unlockHint: 'Von Anfang an verfügbar',
    isUnlocked: () => true,
    canExecute: () => ({ ok: true }),
    execute: ({ sim, creature }) => {
      if (creature.carriedItem) {
        if (creature.carriedItem.kind === 'stick' || creature.carriedItem.kind === 'stone') {
          return {
            ok: false,
            message: `${foodKindLabel(creature.carriedItem.kind)} ist kein Futter — nutze [Q] Welt-Aktion oder [F] Ablegen.`,
            color: '#facc15',
          };
        }
        const gained = creature.carriedItem.energy * (0.72 + (1 - creature.genome.diet) * 0.28);
        creature.energy = Math.min(creature.traits.maxEnergy, creature.energy + gained);
        const kindLabel = foodKindLabel(creature.carriedItem.kind);
        creature.carriedItem = null;
        sim.emitAbilityFx(creature.x, creature.y, creature.z + 2, `+${Math.round(gained)}E`, '#4ade80');
        return { ok: true, message: `Getragene Nahrung (${kindLabel}) gefressen!`, color: '#4ade80' };
      }
      const res = sim.playerEatNearby(creature);
      if (res.ok) {
        sim.emitAbilityFx(
          creature.x,
          creature.y,
          creature.z + 2,
          `+${Math.round(res.energyGain ?? 0)}E`,
          '#4ade80',
        );
      }
      return { ok: res.ok, message: res.message, color: res.ok ? '#4ade80' : '#facc15' };
    },
  },
  {
    id: 'pickup_carry',
    name: 'Aufheben / Ablegen',
    shortLabel: 'Aufheben',
    hotkey: '2 / F',
    icon: '✋',
    category: 'world',
    cooldownSec: 0.4,
    energyCost: 0.5,
    unlockHint: 'Benötigt Mehrzeller mit Maul, Mandibeln, Pfoten oder Händen',
    isUnlocked: (c) => getCreatureGripMode(c).canCarry,
    isActive: (c) => c.carriedItem !== null,
    canExecute: ({ creature }) => {
      const grip = getCreatureGripMode(creature);
      if (!grip.canCarry) return { ok: false, reason: 'Einzeller können nichts tragen' };
      return { ok: true };
    },
    execute: ({ sim, creature }) => {
      const grip = getCreatureGripMode(creature);
      const res = sim.playerPickupOrDrop(creature, grip);
      if (res.ok) {
        sim.emitAbilityFx(
          creature.x,
          creature.y,
          creature.z + 2,
          res.pickedUp ? grip.shortLabel : 'Abgelegt',
          '#38bdf8',
        );
      }
      return { ok: res.ok, message: res.message, color: res.ok ? '#38bdf8' : '#facc15' };
    },
  },
  {
    id: 'hunt_bite',
    name: 'Jagen / Beißen',
    shortLabel: 'Jagen',
    hotkey: '3 / J',
    icon: '🦷',
    category: 'combat',
    cooldownSec: 1.4,
    energyCost: 3,
    unlockHint: 'Benötigt Kiefer, Chitin-Mandibeln oder Giftdrüsen',
    isUnlocked: (c) =>
      c.traits.activeFeatures.includes('predation_jaws') ||
      c.traits.activeFeatures.includes('chitin_mandibles') ||
      c.traits.activeFeatures.includes('venom_glands'),
    canExecute: ({ creature }) =>
      creature.attackCooldown > 0
        ? { ok: false, reason: 'Angriff noch erschöpft' }
        : { ok: true },
    execute: ({ sim, creature }) => {
      creature.isHiding = false;
      const res = sim.playerBiteNearby(creature);
      sim.emitAbilityFx(creature.x, creature.y, creature.z + 2, res.hit ? 'Biss!' : 'Stoß', '#fb7185');
      return { ok: true, message: res.message, color: res.hit ? '#fb7185' : '#cbd5e1' };
    },
  },
  {
    id: 'sprint_dash',
    name: 'Sprint / Ausbruch',
    shortLabel: 'Sprint',
    hotkey: '4 / Shift',
    icon: '⚡',
    category: 'movement',
    cooldownSec: 5.5,
    energyCost: 4,
    unlockHint: 'Benötigt Sprint-Muskulatur, schnelle Reflexe, Stromlinie oder Tempo >= 52%',
    isUnlocked: (c) =>
      c.traits.canSprint ||
      c.traits.activeFeatures.includes('rapid_reflexes') ||
      c.traits.activeFeatures.includes('streamlined_body') ||
      c.genome.speed >= 0.52,
    isActive: (c) => c.sprintTimer > 0,
    canExecute: ({ creature }) =>
      creature.energy < 8 ? { ok: false, reason: 'Zu wenig Energie' } : { ok: true },
    execute: ({ sim, creature }) => {
      creature.isHiding = false;
      creature.sprintTimer = 1.8;
      creature.sprintCooldown = 5.5;
      sim.emitAbilityFx(creature.x, creature.y, creature.z + 2, 'Sprint!', '#38bdf8');
      return { ok: true, message: 'Sprint aktiviert!', color: '#38bdf8' };
    },
  },
  {
    id: 'hide_stealth',
    name: 'Verstecken / Tarnen',
    shortLabel: 'Verstecken',
    hotkey: '5 / H',
    icon: '🌿',
    category: 'survival',
    cooldownSec: 0.8,
    energyCost: 0.5,
    unlockHint: 'Benötigt Tarnung, Grabung, Tinte, Panzerung oder Tarn-Gen >= 32%',
    isUnlocked: (c) =>
      c.traits.activeFeatures.includes('camouflage_patterns') ||
      c.traits.activeFeatures.includes('burrow_shelter') ||
      c.traits.activeFeatures.includes('ink_cloud') ||
      c.traits.activeFeatures.includes('armor_shell') ||
      c.genome.stealth >= 0.32,
    isActive: (c) => c.isHiding,
    canExecute: () => ({ ok: true }),
    execute: ({ sim, creature }) => {
      creature.isHiding = !creature.isHiding;
      if (creature.isHiding) {
        creature.behavior = 'hiding';
        creature.sprintTimer = 0;
        if (
          sim.worldMap.isWaterBiome(creature.biome) &&
          creature.traits.activeFeatures.includes('ink_cloud') &&
          creature.inkCooldown <= 0
        ) {
          creature.inkCooldown = 8;
          sim.triggerInkBurst(creature);
        }
        const cover = sim.floraSystem.findNearestPlant(
          creature.x,
          creature.y,
          ['bush', 'tree', 'reed', 'kelp_bed'],
          28,
          false,
        );
        sim.emitAbilityFx(creature.x, creature.y, creature.z + 1.5, 'Getarnt', '#a3e635');
        return {
          ok: true,
          message: cover
            ? 'In Vegetation versteckt (Räubersicht stark reduziert).'
            : 'Duckt sich flach in die Deckung.',
          color: '#a3e635',
        };
      }
      creature.behavior = 'wandering';
      return { ok: true, message: 'Versteck verlassen.', color: '#cbd5e1' };
    },
  },
  {
    id: 'climb_tree',
    name: 'Auf Baum klettern',
    shortLabel: 'Klettern',
    hotkey: '6 / C',
    icon: '🌳',
    category: 'world',
    cooldownSec: 0.6,
    energyCost: 1.5,
    unlockHint: 'Benötigt Insekt, Flügel oder Gliedmaßen >= 32% & Komplexität >= 40%',
    isUnlocked: (c) =>
      c.bodyPlan !== 'microbe' &&
      c.bodyPlan !== 'fish' &&
      (c.bodyPlan === 'insect' ||
        c.bodyPlan === 'flier' ||
        (c.genome.limbs >= 0.32 && c.genome.complexity >= 0.4)),
    isActive: (c) => c.climbingTreeId !== null,
    canExecute: ({ sim, creature }) => {
      if (creature.climbingTreeId !== null) return { ok: true };
      const tree = sim.floraSystem.findNearestPlant(creature.x, creature.y, ['tree'], 40, false);
      if (!tree || tree.growth < 0.25) {
        return { ok: false, reason: 'Kein Baum in Kletterreichweite (40px)' };
      }
      return { ok: true };
    },
    execute: ({ sim, creature }) => {
      if (creature.climbingTreeId !== null) {
        creature.climbingTreeId = null;
        creature.z = Math.min(creature.z, 3);
        creature.behavior = 'wandering';
        return { ok: true, message: 'Vom Baum heruntergeklettert.', color: '#cbd5e1' };
      }
      const tree = sim.floraSystem.findNearestPlant(creature.x, creature.y, ['tree'], 40, false);
      if (!tree || tree.growth < 0.25) {
        return { ok: false, message: 'Kein kletterbarer Baum direkt in der Nähe.', color: '#facc15' };
      }
      creature.x = tree.x;
      creature.y = tree.y;
      creature.vx = 0;
      creature.vy = 0;
      creature.isHiding = false;
      creature.climbingTreeId = tree.id;
      creature.z = treeCanopyHeight(tree);
      creature.behavior = 'climbing';
      sim.emitAbilityFx(creature.x, creature.y, creature.z + 2, 'Baumkrone!', '#86efac');
      return {
        ok: true,
        message: 'Auf Baumkrone geklettert — sicher vor Bodenräubern!',
        color: '#86efac',
      };
    },
  },
  {
    id: 'fly_glide',
    name: 'Fliegen / Gleiten',
    shortLabel: 'Fliegen',
    hotkey: '7 / G',
    icon: '🕊',
    category: 'movement',
    cooldownSec: 0.6,
    energyCost: 1.5,
    unlockHint: 'Benötigt entwickelte Flügel (Flugtier oder geflügeltes Insekt)',
    isUnlocked: (c) =>
      c.bodyPlan === 'flier' ||
      c.traits.activeFeatures.includes('wings_gliding') ||
      (c.bodyPlan === 'insect' && c.genome.wings >= 0.34),
    isActive: (c) => c.z > 4 && c.climbingTreeId === null,
    canExecute: () => ({ ok: true }),
    execute: ({ sim, creature }) => {
      if (creature.z > 4 && creature.climbingTreeId === null) {
        creature.z = 0;
        creature.vz = 0;
        return { ok: true, message: 'Landeanflug eingeleitet.', color: '#cbd5e1' };
      }
      creature.climbingTreeId = null;
      creature.isHiding = false;
      creature.z = Math.max(creature.z, 22);
      creature.vz = 6;
      sim.emitAbilityFx(creature.x, creature.y, creature.z, 'Abflug!', '#bae6fd');
      return { ok: true, message: 'In die Lüfte erhoben! (Leertaste hoch / X runter)', color: '#bae6fd' };
    },
  },
  {
    id: 'mate_court',
    name: 'Paaren / Teilen',
    shortLabel: 'Paaren',
    hotkey: '8 / M',
    icon: '❤',
    category: 'social',
    cooldownSec: 2.5,
    energyCost: 4,
    unlockHint: 'Benötigt Balzverhalten oder teilungsbereiten Einzeller',
    isUnlocked: (c) => c.traits.canCourt || c.bodyPlan === 'microbe',
    canExecute: () => ({ ok: true }),
    execute: ({ sim, creature }) => sim.playerMateOrDivide(creature),
  },
  {
    id: 'build_nest',
    name: 'Nest bauen & Brüten',
    shortLabel: 'Nestbau',
    hotkey: '9 / N',
    icon: '🪺',
    category: 'world',
    cooldownSec: 3.0,
    energyCost: 6,
    unlockHint: 'Benötigt Evolutions-Merkmal Nestbau',
    isUnlocked: (c) => c.traits.canBuildNest,
    canExecute: ({ creature }) =>
      creature.energy < creature.traits.maxEnergy * 0.24
        ? { ok: false, reason: 'Zu schwach für Nestbau' }
        : { ok: true },
    execute: ({ sim, creature }) => sim.playerBuildNest(creature),
  },
  {
    id: 'drink_water',
    name: 'Wasser trinken',
    shortLabel: 'Trinken',
    hotkey: 'R',
    icon: '💧',
    category: 'survival',
    cooldownSec: 1.2,
    energyCost: 0,
    unlockHint: 'Für Landtiere, Amphibien und Vögel an Seen/Wasserstellen',
    isUnlocked: (c) =>
      c.bodyPlan === 'land_vertebrate' || c.bodyPlan === 'amphibian' || c.bodyPlan === 'flier',
    canExecute: () => ({ ok: true }),
    execute: ({ sim, creature }) => sim.playerDrinkNearby(creature),
  },
  {
    id: 'alarm_call',
    name: 'Warnruf / Sonar',
    shortLabel: 'Warnruf',
    hotkey: 'T',
    icon: '📣',
    category: 'social',
    cooldownSec: 4.5,
    energyCost: 2,
    unlockHint: 'Benötigt Warnrufe, Echoortung oder Stimme >= 36%',
    isUnlocked: (c) =>
      c.traits.hasAlarmCalls || c.traits.hasEcholocation || c.genome.vocal >= 0.36,
    canExecute: () => ({ ok: true }),
    execute: ({ sim, creature }) => sim.playerAlarmCall(creature),
  },
  {
    id: 'world_interact',
    name: 'Welt-Interaktion',
    shortLabel: 'Interagieren',
    hotkey: 'Q / 0',
    icon: '✨',
    category: 'world',
    cooldownSec: 1.0,
    energyCost: 0.5,
    unlockHint: 'Mit Höhlen, Büschen, Stämmen, Quellen, Werkzeugsteinen & Bäumen interagieren',
    isUnlocked: () => true,
    isActive: (c) => c.shelteredInId !== null,
    canExecute: ({ sim, creature }) => sim.canPlayerInteractWorld(creature),
    execute: ({ sim, creature }) => sim.playerInteractWorld(creature),
  },
  {
    id: 'dodge_evade',
    name: 'Ausweichen / Kontern',
    shortLabel: 'Ausweichen',
    hotkey: 'K',
    icon: '🛡️',
    category: 'combat',
    cooldownSec: 2.2,
    energyCost: 2,
    unlockHint: 'Ab sofort verfügbar — schützt vor Raubtier-Angriffen und kontert',
    isUnlocked: () => true,
    isActive: (c) => c.evadeTimer > 0,
    canExecute: ({ creature }) =>
      creature.energy < 2.5
        ? { ok: false, reason: 'Zu erschöpft zum Ausweichen' }
        : { ok: true },
    execute: ({ sim, creature, cameraYaw }) => sim.playerDodgeOrCounter(creature, cameraYaw),
  },
];

export function registerAbility(def: AbilityDefinition): void {
  const existingIdx = ABILITY_REGISTRY.findIndex((a) => a.id === def.id);
  if (existingIdx >= 0) {
    ABILITY_REGISTRY[existingIdx] = def;
  } else {
    ABILITY_REGISTRY.push(def);
  }
}

export function getAbilityById(id: string): AbilityDefinition | undefined {
  return ABILITY_REGISTRY.find((a) => a.id === id);
}

export function evaluateCreatureAbilities(
  ctx: AbilityContext,
  cooldowns: ReadonlyMap<string, number>,
): AbilityUiStatus[] {
  const result: AbilityUiStatus[] = [];
  for (let i = 0; i < ABILITY_REGISTRY.length; i++) {
    const def = ABILITY_REGISTRY[i];
    const unlocked = def.isUnlocked(ctx.creature);
    const active = def.isActive ? def.isActive(ctx.creature) : false;
    const cooldownRemaining = Math.max(0, cooldowns.get(def.id) ?? 0);
    let canUse = unlocked && cooldownRemaining <= 0;
    let reason: string | undefined = unlocked ? undefined : def.unlockHint;

    if (canUse) {
      const check = def.canExecute(ctx);
      canUse = check.ok;
      if (!check.ok) reason = check.reason;
    } else if (unlocked && cooldownRemaining > 0) {
      reason = `Abklingzeit: ${cooldownRemaining.toFixed(1)}s`;
    }

    result.push({
      def,
      unlocked,
      active,
      canUse,
      cooldownRemaining,
      reason,
    });
  }
  return result;
}
