import { getBodyPlan, getCreatureEpoch, getExpressedFeatures, FEATURE_BY_ID } from './evolutionCatalog.ts';
import { classifyDiet, geneticDistance } from './genetics.ts';
import type {
  BodyPlan,
  CrestStyle,
  Creature,
  Genome,
  PatternStyle,
  SpeciesInfo,
  SpeciesVisualStyle,
  TailStyle,
} from './types.ts';

const PREFIXES: Record<BodyPlan, readonly string[]> = {
  microbe: ['Protozoa', 'Flagella', 'Monas', 'Ciliata', 'Vortexa'],
  fish: ['Nectaris', 'Thalassa', 'Pelagis', 'Carcharis', 'Piscis', 'Octavia', 'Corypha'],
  amphibian: ['Amphibion', 'Riparia', 'Salaria', 'Hyla', 'Tritona', 'Limnora'],
  insect: ['Chitinor', 'Formica', 'Scarabia', 'Mantis', 'Vespara', 'Locusta', 'Bombus'],
  land_vertebrate: ['Cervida', 'Silvacor', 'Terravex', 'Ursina', 'Dromae', 'Bovara', 'Luparis'],
  flier: ['Aeropteryx', 'Falcora', 'Zephyra', 'Alaris', 'Vela', 'Hirundo', 'Stratos'],
};

const EPITHETS: Record<'herbivore' | 'omnivore' | 'predator', readonly string[]> = {
  herbivore: ['Viridis', 'Flora', 'Pacis', 'Mitis', 'Aurea', 'Serena', 'Thalli', 'Silva'],
  omnivore: ['Vagus', 'Mixta', 'Solis', 'Varians', 'Agile', 'Versa', 'Ruris'],
  predator: ['Rapax', 'Ferox', 'Rubra', 'Vorax', 'Apex', 'Venator', 'Ignis', 'Furia'],
};

const EMBLEMS = ['●', '◆', '▲', '★', '⬢', '✦', '◈', '⬟'] as const;

export function generateSpeciesVisualStyle(
  id: number,
  genome: Genome,
  _bodyPlan: BodyPlan,
): SpeciesVisualStyle {
  const patternIndex = id % 8;
  const patternGroup = Math.floor(id / 8);
  const primaryHue = (((patternGroup * 137.508 + patternIndex * 43) % 360) + 360) % 360;
  const accentHue = (((primaryHue + 142 + (id % 3) * 26) % 360) + 360) % 360;
  const saturation = Math.round(70 + ((id * 19 + Math.round(genome.complexity * 20)) % 22));
  const lightness = Math.round(49 + ((id * 23 + Math.round(genome.efficiency * 16)) % 17));

  return {
    primaryHue: Math.round(primaryHue),
    accentHue: Math.round(accentHue),
    saturation,
    lightness,
    patternStyle: patternIndex as PatternStyle,
    crestStyle: (Math.floor(id / 2) % 4) as CrestStyle,
    tailStyle: (Math.floor(id / 3) % 3) as TailStyle,
    bodyAspect: Number((0.86 + ((id * 29) % 10) * 0.04).toFixed(2)),
    emblem: EMBLEMS[id % EMBLEMS.length],
  };
}

export class SpeciesTracker {
  private nextSpeciesId = 1;
  private speciesMap = new Map<number, SpeciesInfo>();
  private usedNames = new Set<string>();

  reset(): void {
    this.nextSpeciesId = 1;
    this.speciesMap.clear();
    this.usedNames.clear();
  }

  private generateSpeciesName(genome: Genome): string {
    const plan = getBodyPlan(genome);
    const dietCat = classifyDiet(genome.diet);
    const prefixes = PREFIXES[plan];
    const epithets = EPITHETS[dietCat];

    const pIdx = Math.floor((genome.hueShift * 13 + genome.size * 7 + this.nextSpeciesId) % prefixes.length);
    const eIdx = Math.floor((genome.speed * 11 + genome.armor * 5 + this.nextSpeciesId * 3) % epithets.length);

    const baseName = `${prefixes[pIdx]} ${epithets[eIdx]}`;
    if (!this.usedNames.has(baseName)) {
      this.usedNames.add(baseName);
      return baseName;
    }

    const numerals = ['II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
    for (let i = 0; i < numerals.length; i++) {
      const candidate = `${baseName} ${numerals[i]}`;
      if (!this.usedNames.has(candidate)) {
        this.usedNames.add(candidate);
        return candidate;
      }
    }

    const fallback = `${baseName} #${this.nextSpeciesId}`;
    this.usedNames.add(fallback);
    return fallback;
  }

  private extractKeyTrait(genome: Genome): string {
    const expressed = getExpressedFeatures(genome);
    for (let i = expressed.length - 1; i >= 0; i--) {
      const def = FEATURE_BY_ID.get(expressed[i]);
      if (def) return def.shortLabel;
    }
    return 'Zellkern';
  }

  registerSpecies(
    founderGenome: Genome,
    parentSpeciesId: number | null,
    generation: number,
    simTime: number,
  ): SpeciesInfo {
    const id = this.nextSpeciesId++;
    const bodyPlan = getBodyPlan(founderGenome);
    const visual = generateSpeciesVisualStyle(id, founderGenome, bodyPlan);
    const info: SpeciesInfo = {
      id,
      name: this.generateSpeciesName(founderGenome),
      parentSpeciesId,
      founderGenome: { ...founderGenome },
      bodyPlan,
      colorDiet: founderGenome.diet,
      hueShift: founderGenome.hueShift,
      patternStyle: visual.patternStyle,
      visual,
      foundedGeneration: generation,
      foundedTime: simTime,
      extinctTime: null,
      population: 1,
      peakPopulation: 1,
      epoch: getCreatureEpoch(founderGenome),
      keyTrait: this.extractKeyTrait(founderGenome),
      avgIntelligence: founderGenome.intelligence,
      extinct: false,
    };
    this.speciesMap.set(id, info);
    return info;
  }

  resolveSpecies(
    parentSpeciesId: number,
    childGenome: Genome,
    generation: number,
    simTime: number,
  ): { species: SpeciesInfo; isNewSpecies: boolean } {
    const parentSpecies = this.speciesMap.get(parentSpeciesId);
    if (!parentSpecies) {
      return {
        species: this.registerSpecies(childGenome, null, generation, simTime),
        isNewSpecies: true,
      };
    }

    const childPlan = getBodyPlan(childGenome);
    const dist = geneticDistance(childGenome, parentSpecies.founderGenome);
    const dietShifted = Math.abs(childGenome.diet - parentSpecies.founderGenome.diet) > 0.34;

    if (childPlan !== parentSpecies.bodyPlan || dist > 0.62 || dietShifted) {
      // Check if an active sister species of the same clade & similar genome already exists when catalog gets rich
      for (const existing of this.speciesMap.values()) {
        if (
          !existing.extinct &&
          existing.bodyPlan === childPlan &&
          Math.abs(existing.founderGenome.diet - childGenome.diet) <= 0.24 &&
          geneticDistance(childGenome, existing.founderGenome) <= 0.42
        ) {
          return { species: existing, isNewSpecies: false };
        }
      }

      return {
        species: this.registerSpecies(childGenome, parentSpecies.id, generation, simTime),
        isNewSpecies: true,
      };
    }

    return {
      species: parentSpecies,
      isNewSpecies: false,
    };
  }

  getSpecies(id: number): SpeciesInfo | undefined {
    return this.speciesMap.get(id);
  }

  recountPopulations(creatures: readonly Creature[], simTime: number): void {
    const intelSums = new Map<number, number>();
    for (const sp of this.speciesMap.values()) {
      sp.population = 0;
    }

    for (let i = 0; i < creatures.length; i++) {
      const c = creatures[i];
      if (!c.alive) continue;
      const sp = this.speciesMap.get(c.speciesId);
      if (sp) {
        sp.population++;
        intelSums.set(c.speciesId, (intelSums.get(c.speciesId) ?? 0) + c.traits.intelligenceScore);
        if (sp.population > sp.peakPopulation) {
          sp.peakPopulation = sp.population;
        }
        sp.extinct = false;
        sp.extinctTime = null;
      }
    }

    for (const sp of this.speciesMap.values()) {
      if (sp.population > 0) {
        sp.avgIntelligence = (intelSums.get(sp.id) ?? sp.founderGenome.intelligence) / sp.population;
      } else if (!sp.extinct) {
        sp.extinct = true;
        sp.extinctTime = simTime;
      }
    }
  }

  getActiveSpecies(): SpeciesInfo[] {
    const active: SpeciesInfo[] = [];
    for (const sp of this.speciesMap.values()) {
      if (sp.population > 0) active.push(sp);
    }
    active.sort((a, b) => b.population - a.population);
    return active;
  }

  getAllSpecies(): SpeciesInfo[] {
    return Array.from(this.speciesMap.values());
  }

  getTotalCount(): number {
    return this.speciesMap.size;
  }
}
