import type {
  Creature,
  CreatureBrainState,
  DerivedTraits,
  IntelligenceTier,
  WateringHole,
} from './types.ts';

export function intelligenceTierLabel(tier: IntelligenceTier): string {
  switch (tier) {
    case 1:
      return 'Stufe 1 · Reiz-Reflex';
    case 2:
      return 'Stufe 2 · Schwarmhirn';
    case 3:
      return 'Stufe 3 · Lernfähig';
    case 4:
      return 'Stufe 4 · Taktiker';
    case 5:
      return 'Stufe 5 · Höhere Kognition';
  }
}

export function createInitialBrain(
  traits: DerivedTraits,
  parentBrain?: CreatureBrainState,
): CreatureBrainState {
  const inheritedFoodSpots =
    traits.hasSocialLearning && parentBrain && parentBrain.foodSpots.length > 0
      ? parentBrain.foodSpots
          .slice()
          .sort((a, b) => b.strength - b.age * 0.008 - (a.strength - a.age * 0.008))
          .slice(0, Math.min(2, traits.memoryCapacity))
          .map((s) => ({
            x: s.x,
            y: s.y,
            strength: Math.max(0.35, s.strength * 0.85),
            age: 0,
            kind: s.kind,
          }))
      : [];

  const inheritedAvoid =
    traits.hasSocialLearning && parentBrain && parentBrain.avoidSpeciesIds.length > 0
      ? parentBrain.avoidSpeciesIds.slice(0, 2)
      : [];

  return {
    tier: traits.intelligenceTier,
    foodSpots: inheritedFoodSpots,
    dangerSpots: [],
    avoidSpeciesIds: inheritedAvoid,
    lastThought:
      inheritedFoodSpots.length > 0
        ? 'Übernimmt Futterwissen'
        : traits.intelligenceTier >= 3
          ? 'Kartiert Umgebung'
          : 'Folgt Reizen',
    feintTimer: 0,
    alarmCooldown: 0,
    shareCooldown: 0,
    packFlankSide: Math.random() < 0.5 ? -1 : 1,
    jinkSign: Math.random() < 0.5 ? -1 : 1,
    jinkTimer: 0,
  };
}

export function decayBrainMemory(brain: CreatureBrainState, dt: number): void {
  if (brain.feintTimer > 0) brain.feintTimer = Math.max(0, brain.feintTimer - dt);
  if (brain.alarmCooldown > 0) brain.alarmCooldown = Math.max(0, brain.alarmCooldown - dt);
  if (brain.shareCooldown > 0) brain.shareCooldown = Math.max(0, brain.shareCooldown - dt);
  if (brain.jinkTimer > 0) brain.jinkTimer = Math.max(0, brain.jinkTimer - dt);

  for (let i = brain.foodSpots.length - 1; i >= 0; i--) {
    const s = brain.foodSpots[i];
    s.age += dt;
    s.strength -= 0.0075 * dt;
    if (s.age > 110 || s.strength <= 0.04) {
      brain.foodSpots.splice(i, 1);
    }
  }

  for (let i = brain.dangerSpots.length - 1; i >= 0; i--) {
    const d = brain.dangerSpots[i];
    d.age += dt;
    d.severity -= 0.009 * dt;
    if (d.age > 95 || d.severity <= 0.04) {
      brain.dangerSpots.splice(i, 1);
    }
  }
}

export function rememberFoodSpot(
  c: Creature,
  x: number,
  y: number,
  strength: number,
  kind: 'food' | 'water',
): void {
  const cap = c.traits.memoryCapacity;
  if (cap <= 0) return;

  const clampedStrength = Math.max(0.15, Math.min(1.5, strength));
  for (let i = 0; i < c.brain.foodSpots.length; i++) {
    const s = c.brain.foodSpots[i];
    if (s.kind === kind && (s.x - x) * (s.x - x) + (s.y - y) * (s.y - y) <= 42 * 42) {
      s.x = s.x * 0.55 + x * 0.45;
      s.y = s.y * 0.55 + y * 0.45;
      s.strength = Math.min(1.5, Math.max(s.strength, clampedStrength));
      s.age = 0;
      return;
    }
  }

  c.brain.foodSpots.push({
    x,
    y,
    strength: clampedStrength,
    age: 0,
    kind,
  });

  if (c.brain.foodSpots.length > cap) {
    c.brain.foodSpots.sort((a, b) => b.strength - b.age * 0.008 - (a.strength - a.age * 0.008));
    c.brain.foodSpots.length = cap;
  }
}

export function rememberDangerSpot(
  c: Creature,
  x: number,
  y: number,
  attackerSpeciesId?: number,
): void {
  const cap = c.traits.memoryCapacity;
  if (cap <= 0) return;

  if (
    attackerSpeciesId !== undefined &&
    c.traits.activeFeatures.includes('associative_learning') &&
    !c.brain.avoidSpeciesIds.includes(attackerSpeciesId)
  ) {
    c.brain.avoidSpeciesIds.push(attackerSpeciesId);
    if (c.brain.avoidSpeciesIds.length > 5) {
      c.brain.avoidSpeciesIds.shift();
    }
  }

  for (let i = 0; i < c.brain.dangerSpots.length; i++) {
    const d = c.brain.dangerSpots[i];
    if ((d.x - x) * (d.x - x) + (d.y - y) * (d.y - y) <= 56 * 56) {
      d.x = d.x * 0.55 + x * 0.45;
      d.y = d.y * 0.55 + y * 0.45;
      d.severity = Math.min(1.8, Math.max(d.severity, 1.0) + 0.25);
      d.age = 0;
      if (attackerSpeciesId !== undefined) d.attackerSpeciesId = attackerSpeciesId;
      return;
    }
  }

  c.brain.dangerSpots.push({
    x,
    y,
    severity: 1.0,
    age: 0,
    attackerSpeciesId,
  });

  const maxDanger = Math.max(1, cap);
  if (c.brain.dangerSpots.length > maxDanger) {
    c.brain.dangerSpots.sort((a, b) => b.severity - b.age * 0.01 - (a.severity - a.age * 0.01));
    c.brain.dangerSpots.length = maxDanger;
  }
}

export function computeDangerAt(brain: CreatureBrainState, x: number, y: number): number {
  let total = 0;
  for (let i = 0; i < brain.dangerSpots.length; i++) {
    const d = brain.dangerSpots[i];
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist < 160) {
      const recency = Math.max(0.2, 1 - d.age / 135);
      total += d.severity * (1 - dist / 160) * recency;
    }
  }
  return total;
}

export function chooseSmartWateringHole(
  c: Creature,
  holes: readonly WateringHole[],
  isWaterAt?: (x: number, y: number) => boolean,
): { hole: WateringHole; dist: number; avoidedDanger: boolean } | null {
  if (holes.length === 0) return null;

  const hasWatered = holes.some((h) => h.waterLevel > 0.14);
  const checkLandPath = Boolean(isWaterAt) && !c.traits.canSwim && c.bodyPlan !== 'flier';

  let nearestReachable: WateringHole | null = null;
  let nearestReachableDist = Infinity;
  let nearestFallback: WateringHole | null = null;
  let nearestFallbackDist = Infinity;

  let bestHole: WateringHole | null = null;
  let bestDist = Infinity;
  let bestCost = Infinity;

  const canReason = c.brain.tier >= 3 || c.traits.memoryCapacity >= 2;

  for (let i = 0; i < holes.length; i++) {
    const h = holes[i];
    if (hasWatered && h.waterLevel <= 0.14) continue;
    const dist = Math.hypot(h.x - c.x, h.y - c.y);

    let blockedByWater = false;
    if (checkLandPath && isWaterAt) {
      for (let s = 1; s <= 4; s++) {
        const t = s * 0.2;
        if (isWaterAt(c.x + (h.x - c.x) * t, c.y + (h.y - c.y) * t)) {
          blockedByWater = true;
          break;
        }
      }
    }

    if (!blockedByWater && dist < nearestReachableDist) {
      nearestReachableDist = dist;
      nearestReachable = h;
    }
    if (dist < nearestFallbackDist) {
      nearestFallbackDist = dist;
      nearestFallback = h;
    }

    if (canReason) {
      const danger = computeDangerAt(c.brain, h.x, h.y);
      const waterPenalty = blockedByWater ? 460 : 0;
      const cost = dist + danger * 260 + (1 - h.waterLevel) * 90 + waterPenalty;
      if (cost < bestCost) {
        bestCost = cost;
        bestHole = h;
        bestDist = dist;
      }
    }
  }

  const nearestHole = nearestReachable ?? nearestFallback;
  const nearestDist = nearestReachable ? nearestReachableDist : nearestFallbackDist;
  if (!nearestHole) return null;
  if (!canReason || !bestHole) {
    return { hole: nearestHole, dist: nearestDist, avoidedDanger: false };
  }

  const nearestDanger = computeDangerAt(c.brain, nearestHole.x, nearestHole.y);
  const avoidedDanger = bestHole.id !== nearestHole.id && nearestDanger > 0.22;
  return { hole: bestHole, dist: bestDist, avoidedDanger };
}

export function chooseSmartAmbushHole(
  c: Creature,
  holes: readonly WateringHole[],
): { hole: WateringHole; dist: number; isStrategic: boolean } | null {
  if (holes.length === 0) return null;

  let nearestHole: WateringHole | null = null;
  let nearestDist = Infinity;
  let bestHole: WateringHole | null = null;
  let bestDist = Infinity;
  let bestCost = Infinity;

  const isSmart = c.brain.tier >= 3 || c.traits.memoryCapacity >= 2;

  for (let i = 0; i < holes.length; i++) {
    const h = holes[i];
    if (h.waterLevel <= 0.12) continue;
    const dist = Math.hypot(h.x - c.x, h.y - c.y);
    if (dist < nearestDist) {
      nearestDist = dist;
      nearestHole = h;
    }
    if (isSmart && dist < 440) {
      const cost = dist - h.drinkersCount * 95 - h.waterLevel * 30;
      if (cost < bestCost) {
        bestCost = cost;
        bestHole = h;
        bestDist = dist;
      }
    }
  }

  if (!nearestHole) return null;
  if (!isSmart || !bestHole) {
    return { hole: nearestHole, dist: nearestDist, isStrategic: false };
  }

  return {
    hole: bestHole,
    dist: bestDist,
    isStrategic: bestHole.drinkersCount > 0 || bestHole.id !== nearestHole.id,
  };
}

export function computeSmartFleeSteering(
  c: Creature,
  threatX: number,
  threatY: number,
  fleeX: number,
  fleeY: number,
  distSq: number,
  _dt: number,
): { angle: number; speed: number; thought: string; sprint: boolean } {
  let baseAngle =
    fleeX !== 0 || fleeY !== 0 ? Math.atan2(fleeY, fleeX) : Math.atan2(c.y - threatY, c.x - threatX);
  const hasReflexes = c.traits.activeFeatures.includes('rapid_reflexes');
  const hasFeint = c.traits.hasDeceptiveFeint;
  const isTactical = c.brain.tier >= 3 || hasReflexes || hasFeint;

  let thought = 'Instinkt-Flucht';
  if (isTactical && distSq < 74 * 74) {
    if (c.brain.jinkTimer <= 0) {
      c.brain.jinkSign = Math.random() < 0.65 ? (c.brain.jinkSign === 1 ? -1 : 1) : c.brain.jinkSign;
      c.brain.jinkTimer = hasFeint ? 0.45 : 0.68;
      if (hasFeint) c.brain.feintTimer = 0.45;
    }
    const jinkOffset = hasFeint ? 0.92 : hasReflexes ? 0.7 : 0.52;
    baseAngle += c.brain.jinkSign * jinkOffset;
    thought = hasFeint ? 'Täuschungshaken' : hasReflexes ? 'Reflex-Ausweichen' : 'Taktische Flucht';
  } else if (c.brain.tier >= 3) {
    thought = 'Ausweichkurs';
  }

  const sprint = (c.traits.canSprint || hasReflexes) && distSq < 88 * 88 && c.sprintCooldown <= 0;
  return {
    angle: baseAngle,
    speed: c.traits.maxSpeed,
    thought,
    sprint,
  };
}

export function computeSmartHuntSteering(
  c: Creature,
  prey: Creature,
  packAlly: Creature | null,
): { angle: number; speed: number; thought: string; usedFlank: boolean } {
  const dx = prey.x - c.x;
  const dy = prey.y - c.y;
  const dist = Math.hypot(dx, dy);

  if (c.brain.tier <= 1) {
    return {
      angle: Math.atan2(dy, dx),
      speed: c.traits.maxSpeed,
      thought: 'Direkte Verfolgung',
      usedFlank: false,
    };
  }

  // Predictive velocity intercept scaled by cognition level
  const leadScale = 0.32 + c.traits.intelligenceScore * 0.68;
  const leadTime = Math.min(0.62, dist / Math.max(40, c.traits.maxSpeed)) * leadScale;
  let aimX = prey.x + prey.vx * leadTime;
  let aimY = prey.y + prey.vy * leadTime;
  let thought = c.brain.tier >= 3 ? 'Berechnet Abfangkurs' : 'Verfolgt Beute';
  let usedFlank = false;

  // Coordinated side-flanking when hunting alongside a pack ally
  if ((c.traits.hasPackTactics || c.brain.tier >= 4) && packAlly !== null && dist > 18) {
    const side = packAlly.id < c.id ? -c.brain.packFlankSide : c.brain.packFlankSide;
    const perpX = -dy / dist;
    const perpY = dx / dist;
    const flankOffset = Math.min(34, dist * 0.42) * side;
    aimX += perpX * flankOffset;
    aimY += perpY * flankOffset;
    usedFlank = true;
    thought = 'Rudel-Flankenangriff';
  }

  return {
    angle: Math.atan2(aimY - c.y, aimX - c.x),
    speed: c.traits.maxSpeed,
    thought,
    usedFlank,
  };
}

export function evaluateMemoryForaging(
  c: Creature,
): { x: number; y: number; kind: 'food' | 'water'; thought: string } | null {
  if (c.traits.memoryCapacity <= 0 || c.brain.foodSpots.length === 0) return null;

  let best: { x: number; y: number; kind: 'food' | 'water'; thought: string } | null = null;
  let bestScore = 0;

  for (let i = c.brain.foodSpots.length - 1; i >= 0; i--) {
    const s = c.brain.foodSpots[i];
    const dist = Math.hypot(s.x - c.x, s.y - c.y);
    // If already standing at a remembered food spot and local scan saw no food, weaken stale memory
    if (s.kind === 'food' && dist < 24) {
      s.strength *= 0.45;
      if (s.strength <= 0.06) {
        c.brain.foodSpots.splice(i, 1);
      }
      continue;
    }
    if (s.kind === 'water' && c.hydration > 0.65) continue;

    const dangerPenalty = computeDangerAt(c.brain, s.x, s.y) * 190;
    const recency = Math.max(0.2, 1 - s.age / 110);
    const score = s.strength * recency * 155 - dist * 0.35 - dangerPenalty;
    if (score > bestScore) {
      bestScore = score;
      best = {
        x: s.x,
        y: s.y,
        kind: s.kind,
        thought: dangerPenalty > 15 ? 'Wählt sichere Futterroute' : 'Erinnert Futterquelle',
      };
    }
  }

  return best;
}

export function shareSocialKnowledge(c: Creature, ally: Creature): boolean {
  if ((!c.traits.hasSocialLearning && !ally.traits.hasSocialLearning) || c.brain.shareCooldown > 0) {
    return false;
  }

  let transferred = false;
  if (c.brain.foodSpots.length > 0 && ally.traits.memoryCapacity > 0) {
    let bestSpot = c.brain.foodSpots[0];
    for (let i = 1; i < c.brain.foodSpots.length; i++) {
      if (c.brain.foodSpots[i].strength > bestSpot.strength) {
        bestSpot = c.brain.foodSpots[i];
      }
    }
    rememberFoodSpot(ally, bestSpot.x, bestSpot.y, bestSpot.strength * 0.88, bestSpot.kind);
    transferred = true;
  }

  if (c.brain.dangerSpots.length > 0 && ally.traits.memoryCapacity > 0) {
    const recentDanger = c.brain.dangerSpots[0];
    rememberDangerSpot(ally, recentDanger.x, recentDanger.y, recentDanger.attackerSpeciesId);
    transferred = true;
  }

  if (transferred) {
    c.brain.shareCooldown = 6.5;
  }
  return transferred;
}
