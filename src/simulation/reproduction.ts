import type { FloraSystem } from './flora.ts';
import { geneticDistance, mutateGenome, randomRange } from './genetics.ts';
import type {
  BodyPlan,
  Creature,
  Egg,
  Genome,
  Nest,
  NestStyle,
  SeasonState,
} from './types.ts';
import type { WorldMap } from './worldMap.ts';

const MAX_NESTS = 55;
const MAX_EGGS = 90;

export class ReproductionSystem {
  nests: Nest[] = [];
  eggs: Egg[] = [];
  courtshipsTotal = 0;
  hatchesTotal = 0;
  nestsBuiltTotal = 0;
  raidedTotal = 0;

  private nextNestId = 1;
  private nextEggId = 1;

  reset(): void {
    this.nests = [];
    this.eggs = [];
    this.courtshipsTotal = 0;
    this.hatchesTotal = 0;
    this.nestsBuiltTotal = 0;
    this.raidedTotal = 0;
    this.nextNestId = 1;
    this.nextEggId = 1;
  }

  getNestById(id: number | null): Nest | undefined {
    if (id === null) return undefined;
    for (let i = 0; i < this.nests.length; i++) {
      if (this.nests[i].id === id) return this.nests[i];
    }
    return undefined;
  }

  scoreMate(seeker: Creature, candidate: Creature, distSq: number): number {
    if (!candidate.alive || candidate.id === seeker.id) return -1;
    if (candidate.sex === seeker.sex || candidate.isHibernating) return -1;
    if (candidate.maturity < 0.9 || candidate.reproductionCooldown > 0) return -1;
    if (candidate.pregnantGenome !== null) return -1;
    if (candidate.bodyPlan !== seeker.bodyPlan) return -1;
    if (candidate.energy < candidate.traits.reproductionThreshold * 0.62) return -1;

    const sameSpecies = candidate.speciesId === seeker.speciesId;
    if (!sameSpecies && geneticDistance(seeker.genome, candidate.genome) > 0.48) {
      return -1;
    }

    const energyRatio = Math.min(1, candidate.energy / Math.max(1, candidate.traits.maxEnergy));
    const displayAppeal = candidate.genome.display * 0.55 + energyRatio * 0.45;
    const dist = Math.sqrt(distSq);
    return displayAppeal * (sameSpecies ? 1.25 : 0.85) - dist * 0.0025;
  }

  findOrCreateNest(
    mother: Creature,
    worldMap: WorldMap,
    flora: FloraSystem,
  ): { nest: Nest; isNew: boolean } {
    const existing = this.getNestById(mother.nestId);
    if (existing && existing.integrity > 0.25) {
      return { nest: existing, isNew: false };
    }

    // Reuse nearby active nest of same species if it has few eggs
    for (let i = 0; i < this.nests.length; i++) {
      const n = this.nests[i];
      if (n.speciesId === mother.speciesId && n.eggCount < 4) {
        const dSq = (n.x - mother.x) ** 2 + (n.y - mother.y) ** 2;
        if (dSq < 85 * 85) {
          mother.nestId = n.id;
          return { nest: n, isNew: false };
        }
      }
    }

    if (this.nests.length >= MAX_NESTS) {
      let oldestIdx = 0;
      for (let i = 1; i < this.nests.length; i++) {
        if (this.nests[i].eggCount === 0 && this.nests[i].age > this.nests[oldestIdx].age) {
          oldestIdx = i;
        }
      }
      this.nests.splice(oldestIdx, 1);
    }

    let style: NestStyle = 'burrow';
    let nx = mother.x;
    let ny = mother.y;
    let plantId: number | null = null;

    if (mother.bodyPlan === 'flier') {
      style = 'canopy';
      const tree = flora.findNearestPlant(mother.x, mother.y, ['tree'], 135, true);
      if (tree) {
        nx = tree.x;
        ny = tree.y;
        plantId = tree.id;
      } else if (worldMap.isWaterBiome(worldMap.getBiomeAt(nx, ny))) {
        const landPt = worldMap.findRandomPointInBiomes(['forest', 'valley', 'grassland'], 40);
        nx = landPt.x;
        ny = landPt.y;
      }
    } else if (mother.bodyPlan === 'amphibian') {
      style = 'reed_bed';
      const reed = flora.findNearestPlant(mother.x, mother.y, ['reed'], 115, false);
      if (reed) {
        nx = reed.x;
        ny = reed.y;
        plantId = reed.id;
      }
    } else if (mother.bodyPlan === 'insect') {
      style = 'mound';
    } else if (mother.bodyPlan === 'fish' || mother.bodyPlan === 'microbe') {
      style = 'reef';
    } else {
      style = 'burrow';
    }

    const biome = worldMap.getBiomeAt(nx, ny);
    const nest: Nest = {
      id: this.nextNestId++,
      speciesId: mother.speciesId,
      ownerId: mother.id,
      bodyPlan: mother.bodyPlan,
      style,
      x: nx,
      y: ny,
      biome,
      plantId,
      integrity: 1.0,
      age: 0,
      maxAge: 72,
      eggCount: 0,
    };
    this.nests.push(nest);
    mother.nestId = nest.id;
    this.nestsBuiltTotal++;
    return { nest, isNew: true };
  }

  layEggClutch(
    mother: Creature,
    nest: Nest,
    baseGenome: Genome,
    mutationRate: number,
  ): number {
    const desired =
      mother.bodyPlan === 'insect'
        ? mother.traits.hasBroodCare
          ? 3
          : 2
        : mother.traits.hasBroodCare
          ? 2
          : 1;

    let laid = 0;
    for (let i = 0; i < desired; i++) {
      if (this.eggs.length >= MAX_EGGS) break;
      const eggGenome =
        i === 0 ? baseGenome : mutateGenome(baseGenome, mutationRate * 0.45, mother.age);
      const jitterAng = randomRange(0, Math.PI * 2);
      const jitterR = randomRange(1.5, 4.5);
      const hue = Math.round(((156 - eggGenome.diet * 144 + eggGenome.hueShift * 48) % 360 + 360) % 360);
      const duration = mother.isPlayerControlled ? 2.0 : mother.bodyPlan === 'insect' ? 6.2 : 8.4;

      this.eggs.push({
        id: this.nextEggId++,
        nestId: nest.id,
        speciesId: mother.speciesId,
        parentCreatureId: mother.id,
        parentSpeciesId: mother.pregnantPartnerSpeciesId,
        genome: eggGenome,
        bodyPlan: mother.bodyPlan,
        x: nest.x + Math.cos(jitterAng) * jitterR,
        y: nest.y + Math.sin(jitterAng) * jitterR,
        incubation: 0,
        duration,
        hue,
        radius: 2.1 + eggGenome.size * 1.4,
        alive: true,
      });
      nest.eggCount++;
      laid++;
    }
    nest.age = Math.max(0, nest.age - 15);
    return laid;
  }

  hasEggGuardNearby(egg: Egg, creatures: readonly Creature[]): boolean {
    const guardRangeSq = 34 * 34;
    for (let i = 0; i < creatures.length; i++) {
      const guard = creatures[i];
      if (!guard.alive || guard.isHibernating) continue;
      if (guard.speciesId !== egg.speciesId || !guard.traits.hasBroodCare) continue;
      const dx = guard.x - egg.x;
      const dy = guard.y - egg.y;
      if (dx * dx + dy * dy <= guardRangeSq) {
        return true;
      }
    }
    return false;
  }

  tryRaidEgg(raider: Creature, creatures: readonly Creature[]): Egg | null {
    if (this.eggs.length === 0) return null;
    if (raider.genome.diet < 0.25) return null;
    const reachSq = (raider.traits.radius + 14) ** 2;

    for (let i = 0; i < this.eggs.length; i++) {
      const egg = this.eggs[i];
      if (!egg.alive || egg.speciesId === raider.speciesId) continue;

      // Habitat sanity check: aquatic raiders only reach water/reed eggs; land predators skip canopy nests unless flying
      const nest = this.getNestById(egg.nestId);
      if (nest?.style === 'canopy' && raider.bodyPlan !== 'flier') continue;
      if (
        (raider.bodyPlan === 'microbe' || raider.bodyPlan === 'fish') &&
        nest &&
        nest.style !== 'reef' &&
        nest.style !== 'reed_bed'
      ) {
        continue;
      }

      const dx = egg.x - raider.x;
      const dy = egg.y - raider.y;
      if (dx * dx + dy * dy <= reachSq) {
        if (this.hasEggGuardNearby(egg, creatures)) {
          return null;
        }
        egg.alive = false;
        this.raidedTotal++;
        return egg;
      }
    }
    return null;
  }

  step(
    dt: number,
    creatures: readonly Creature[],
    season: SeasonState,
    onHatch: (egg: Egg, nest: Nest | undefined) => void,
  ): void {
    // Reset egg counts per nest
    for (let i = 0; i < this.nests.length; i++) {
      this.nests[i].eggCount = 0;
    }

    const baseRate = season.id === 'winter' ? 0.58 : season.id === 'spring' ? 1.12 : 1.0;

    let eWrite = 0;
    for (let i = 0; i < this.eggs.length; i++) {
      const egg = this.eggs[i];
      if (!egg.alive) continue;

      const guarded = this.hasEggGuardNearby(egg, creatures);
      const speedMult = guarded ? baseRate * 1.42 : baseRate;
      egg.incubation += dt * speedMult;

      const nest = this.getNestById(egg.nestId);
      if (egg.incubation >= egg.duration) {
        egg.alive = false;
        this.hatchesTotal++;
        onHatch(egg, nest);
        continue;
      }

      if (nest) nest.eggCount++;
      this.eggs[eWrite++] = egg;
    }
    this.eggs.length = eWrite;

    let nWrite = 0;
    for (let i = 0; i < this.nests.length; i++) {
      const n = this.nests[i];
      n.age += dt;
      if (n.eggCount === 0 && n.age > 24) {
        n.integrity -= dt * 0.04;
      } else if (n.eggCount > 0) {
        n.integrity = Math.min(1, n.integrity + dt * 0.05);
      }
      if (n.age >= n.maxAge && n.eggCount === 0) continue;
      if (n.integrity <= 0) continue;
      this.nests[nWrite++] = n;
    }
    this.nests.length = nWrite;
  }

  getBodyPlanNestStyle(plan: BodyPlan): NestStyle {
    switch (plan) {
      case 'flier':
        return 'canopy';
      case 'amphibian':
        return 'reed_bed';
      case 'insect':
        return 'mound';
      case 'fish':
      case 'microbe':
        return 'reef';
      case 'land_vertebrate':
        return 'burrow';
    }
  }
}
