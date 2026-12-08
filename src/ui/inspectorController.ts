import { bodyPlanLabel, clamp, dietLabel, speciesAccentColor, speciesPrimaryColor } from '../rendering/colorUtils.ts';
import { getCreatureGripMode } from '../simulation/abilities.ts';
import { intelligenceTierLabel } from '../simulation/brain.ts';
import { FEATURE_BY_ID } from '../simulation/evolutionCatalog.ts';
import type { BiomeType, Creature, SpeciesInfo } from '../simulation/types.ts';

function biomeLabel(biome: BiomeType): string {
  switch (biome) {
    case 'deep_ocean':
      return 'Tiefsee';
    case 'shallow_water':
      return 'Flachwasser';
    case 'lake':
      return 'See';
    case 'beach':
      return 'Küste';
    case 'swamp':
      return 'Sumpf';
    case 'valley':
      return 'Tal';
    case 'grassland':
      return 'Grasland';
    case 'forest':
      return 'Wald';
    case 'savanna':
      return 'Savanne';
    case 'desert':
      return 'Wüste';
    case 'mountain':
      return 'Gebirge';
  }
}

export class InspectorController {
  selectedCreatureId: number | null = null;
  selectedSpeciesId: number | null = null;

  private readonly onSelectionChange?: (creatureId: number | null, speciesId: number | null) => void;
  private readonly onPossessCreature?: (creatureId: number) => void;
  private readonly panel: HTMLElement;
  private readonly btnClose: HTMLButtonElement;
  private readonly possessBtn: HTMLButtonElement;
  private readonly colorDot: HTMLElement;
  private readonly speciesEl: HTMLElement;
  private readonly cladeEl: HTMLElement;
  private readonly dietEl: HTMLElement;
  private readonly sexStageEl: HTMLElement;
  private readonly statusEl: HTMLElement;
  private readonly gripModeEl: HTMLElement;
  private readonly genEl: HTMLElement;
  private readonly ageEl: HTMLElement;
  private readonly offspringEl: HTMLElement;
  private readonly biomeEl: HTMLElement;
  private readonly fitnessEl: HTMLElement;
  private readonly energyTextEl: HTMLElement;
  private readonly energyFillEl: HTMLElement;
  private readonly waterTextEl: HTMLElement;
  private readonly waterFillEl: HTMLElement;
  private readonly aiTierEl: HTMLElement;
  private readonly aiMemoryEl: HTMLElement;
  private readonly aiThoughtEl: HTMLElement;

  private readonly geneBars: {
    speed: HTMLElement;
    size: HTMLElement;
    vision: HTMLElement;
    eff: HTMLElement;
    complex: HTMLElement;
    intel: HTMLElement;
    curiosity: HTMLElement;
    reflexes: HTMLElement;
    vocal: HTMLElement;
    stealth: HTMLElement;
    warm: HTMLElement;
    armor: HTMLElement;
    exo: HTMLElement;
    insul: HTMLElement;
    display: HTMLElement;
    care: HTMLElement;
    aridity: HTMLElement;
  };

  private readonly featuresWrap: HTMLElement;
  private lastFeatureKey = '';

  constructor(
    onSelectionChange?: (creatureId: number | null, speciesId: number | null) => void,
    onPossessCreature?: (creatureId: number) => void,
  ) {
    this.onSelectionChange = onSelectionChange;
    this.onPossessCreature = onPossessCreature;
    this.panel = this.mustGet('creature-inspector');
    this.btnClose = this.mustGet('btn-close-inspector') as HTMLButtonElement;
    this.possessBtn = this.mustGet('btn-possess-creature') as HTMLButtonElement;
    this.colorDot = this.mustGet('insp-color-dot');
    this.speciesEl = this.mustGet('insp-species');
    this.cladeEl = this.mustGet('insp-clade');
    this.dietEl = this.mustGet('insp-diet');
    this.sexStageEl = this.mustGet('insp-sex-stage');
    this.statusEl = this.mustGet('insp-status');
    this.gripModeEl = this.mustGet('insp-grip-mode');
    this.genEl = this.mustGet('insp-gen');
    this.ageEl = this.mustGet('insp-age');
    this.offspringEl = this.mustGet('insp-offspring');
    this.biomeEl = this.mustGet('insp-biome');
    this.fitnessEl = this.mustGet('insp-fitness');
    this.energyTextEl = this.mustGet('insp-energy-text');
    this.energyFillEl = this.mustGet('insp-energy-fill');
    this.waterTextEl = this.mustGet('insp-water-text');
    this.waterFillEl = this.mustGet('insp-water-fill');
    this.aiTierEl = this.mustGet('insp-ai-tier');
    this.aiMemoryEl = this.mustGet('insp-ai-memory');
    this.aiThoughtEl = this.mustGet('insp-ai-thought');

    this.geneBars = {
      speed: this.mustGet('gene-speed'),
      size: this.mustGet('gene-size'),
      vision: this.mustGet('gene-vision'),
      eff: this.mustGet('gene-eff'),
      complex: this.mustGet('gene-complex'),
      intel: this.mustGet('gene-intel'),
      curiosity: this.mustGet('gene-curiosity'),
      reflexes: this.mustGet('gene-reflexes'),
      vocal: this.mustGet('gene-vocal'),
      stealth: this.mustGet('gene-stealth'),
      warm: this.mustGet('gene-warm'),
      armor: this.mustGet('gene-armor'),
      exo: this.mustGet('gene-exo'),
      insul: this.mustGet('gene-insul'),
      display: this.mustGet('gene-display'),
      care: this.mustGet('gene-care'),
      aridity: this.mustGet('gene-aridity'),
    };

    this.featuresWrap = this.mustGet('insp-features');
    this.btnClose.addEventListener('click', () => this.clearSelection());
    this.possessBtn.addEventListener('click', () => {
      if (this.selectedCreatureId !== null) {
        this.onPossessCreature?.(this.selectedCreatureId);
      }
    });
  }

  private mustGet(id: string): HTMLElement {
    const el = document.getElementById(id);
    if (!el) throw new Error(`Missing DOM element #${id}`);
    return el;
  }

  selectCreature(creature: Creature, speciesName?: string): void {
    this.selectedCreatureId = creature.id;
    this.selectedSpeciesId = creature.speciesId;
    this.renderCreature(creature, speciesName);
    this.onSelectionChange?.(this.selectedCreatureId, this.selectedSpeciesId);
  }

  clearSelection(): void {
    this.selectedCreatureId = null;
    this.selectedSpeciesId = null;
    this.hide();
    this.onSelectionChange?.(null, null);
  }

  hide(): void {
    this.panel.classList.add('hidden');
  }

  update(creature: Creature | undefined, species: SpeciesInfo | undefined): void {
    if (!creature || !creature.alive) {
      if (this.selectedCreatureId !== null) {
        this.clearSelection();
      } else {
        this.hide();
      }
      return;
    }

    this.renderCreature(creature, species?.name);
  }

  private renderCreature(creature: Creature, speciesName?: string): void {
    this.panel.classList.remove('hidden');

    const primary = speciesPrimaryColor(creature.speciesStyle, 0.96, 8);
    const accent = speciesAccentColor(creature.speciesStyle, 0.96);
    this.colorDot.style.background = `linear-gradient(135deg, ${primary} 52%, ${accent} 52%)`;
    this.speciesEl.textContent = `${creature.speciesStyle.emblem} ${speciesName ?? `Spezies #${creature.speciesId}`}`;
    this.cladeEl.textContent = bodyPlanLabel(creature.bodyPlan);
    this.dietEl.textContent = dietLabel(creature.genome.diet);
    const sexSym = creature.sex === 'F' ? '♀' : '♂';
    const stageStr = creature.maturity >= 0.9 ? 'Adult' : 'Jungtier';
    this.sexStageEl.textContent = `${sexSym} ${stageStr}`;

    const grip = getCreatureGripMode(creature);
    this.gripModeEl.textContent = creature.carriedItem
      ? `${grip.shortLabel} (${creature.carriedItem.kind})`
      : grip.label;
    this.gripModeEl.title = grip.description;
    this.possessBtn.textContent = creature.isPlayerControlled
      ? '🎮 Aktiv gesteuert (Esc: Frei)'
      : '🎮 Tier spielen (P)';
    this.possessBtn.classList.toggle('is-active', Boolean(creature.isPlayerControlled));

    // Live behavior / status badge
    this.statusEl.className = 'badge status-badge';
    if (creature.isHibernating) {
      this.statusEl.textContent = 'Winterschlaf';
      this.statusEl.classList.add('status-hibernating');
    } else if (creature.behavior === 'drowning') {
      this.statusEl.textContent = 'Ertrinkt!';
      this.statusEl.classList.add('status-drowning');
    } else if (creature.sprintTimer > 0) {
      this.statusEl.textContent = 'Sprint!';
      this.statusEl.classList.add('status-hunting');
    } else {
      switch (creature.behavior) {
        case 'hunting':
          this.statusEl.textContent = 'Jagd';
          this.statusEl.classList.add('status-hunting');
          break;
        case 'fleeing':
          this.statusEl.textContent = 'Flucht';
          this.statusEl.classList.add('status-drowning');
          break;
        case 'drinking':
          this.statusEl.textContent = 'Trinkt';
          this.statusEl.classList.add('status-drinking');
          break;
        case 'ambushing':
          this.statusEl.textContent = 'Lauert';
          this.statusEl.classList.add('status-ambushing');
          break;
        case 'hiding':
          this.statusEl.textContent = 'Versteckt';
          this.statusEl.classList.add('status-ambushing');
          break;
        case 'courting':
          this.statusEl.textContent = 'Balztanz';
          this.statusEl.classList.add('status-courting');
          break;
        case 'nesting':
          this.statusEl.textContent = 'Nestbau';
          this.statusEl.classList.add('status-nesting');
          break;
        case 'climbing':
          this.statusEl.textContent = 'Klettert';
          this.statusEl.classList.add('status-nesting');
          break;
        case 'guarding':
          this.statusEl.textContent = 'Brutpflege';
          this.statusEl.classList.add('status-nesting');
          break;
        case 'foraging':
          this.statusEl.textContent = 'Nahrungssuche';
          break;
        case 'hibernating':
          this.statusEl.textContent = 'Winterschlaf';
          this.statusEl.classList.add('status-hibernating');
          break;
        default:
          this.statusEl.textContent = 'Erkundung';
          break;
      }
    }

    this.genEl.textContent = `${creature.generation}`;
    this.ageEl.textContent = `${Math.round(creature.age)}s`;
    this.offspringEl.textContent = `${creature.offspringCount}`;
    this.biomeEl.textContent = biomeLabel(creature.biome);
    this.fitnessEl.textContent = `${Math.round(creature.biomeFitness * 100)}%`;

    const energyPct = clamp((creature.energy / Math.max(1, creature.traits.maxEnergy)) * 100, 0, 100);
    this.energyTextEl.textContent = `${Math.round(creature.energy)} / ${Math.round(creature.traits.maxEnergy)}`;
    this.energyFillEl.style.width = `${energyPct.toFixed(1)}%`;

    const waterPct = clamp(creature.hydration * 100, 0, 100);
    this.waterTextEl.textContent =
      creature.bodyPlan === 'microbe' || creature.bodyPlan === 'fish'
        ? 'Wasser'
        : `${Math.round(waterPct)}%`;
    this.waterFillEl.style.width = `${waterPct.toFixed(1)}%`;

    this.aiTierEl.textContent = `${intelligenceTierLabel(creature.brain.tier)} (${Math.round(creature.genome.intelligence * 100)}%)`;
    this.aiMemoryEl.textContent = `${creature.brain.foodSpots.length} Orte · ${creature.brain.dangerSpots.length} Gefahr`;
    this.aiThoughtEl.textContent = creature.brain.lastThought;

    this.setBar(this.geneBars.speed, creature.genome.speed);
    this.setBar(this.geneBars.size, creature.genome.size);
    this.setBar(this.geneBars.vision, creature.genome.visionRadius);
    this.setBar(this.geneBars.eff, creature.genome.efficiency);
    this.setBar(this.geneBars.complex, creature.genome.complexity);
    this.setBar(this.geneBars.intel, creature.genome.intelligence);
    this.setBar(this.geneBars.curiosity, creature.genome.curiosity);
    this.setBar(this.geneBars.reflexes, creature.genome.reflexes);
    this.setBar(this.geneBars.vocal, creature.genome.vocal);
    this.setBar(this.geneBars.stealth, creature.genome.stealth);
    this.setBar(this.geneBars.warm, creature.genome.metabolismType);
    this.setBar(this.geneBars.armor, creature.genome.armor);
    this.setBar(this.geneBars.exo, creature.genome.exoskeleton);
    this.setBar(this.geneBars.insul, creature.genome.insulation);
    this.setBar(this.geneBars.aridity, creature.genome.aridityTolerance);
    this.setBar(this.geneBars.care, creature.genome.parentalCare);
    this.setBar(this.geneBars.display, creature.genome.display);

    const key = creature.traits.activeFeatures.join(',');
    if (key !== this.lastFeatureKey) {
      this.lastFeatureKey = key;
      this.featuresWrap.innerHTML = '';
      for (const fid of creature.traits.activeFeatures) {
        const def = FEATURE_BY_ID.get(fid);
        if (!def) continue;
        const tag = document.createElement('span');
        tag.className = 'feat-tag';
        tag.textContent = def.shortLabel;
        tag.title = def.description;
        this.featuresWrap.appendChild(tag);
      }
      if (creature.traits.activeFeatures.length === 0) {
        const empty = document.createElement('span');
        empty.className = 'muted';
        empty.textContent = 'Ur-Organismus';
        this.featuresWrap.appendChild(empty);
      }
    }
  }

  private setBar(el: HTMLElement, val: number): void {
    el.style.width = `${clamp(val * 100, 2, 100).toFixed(0)}%`;
  }
}
