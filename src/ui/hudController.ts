import { bodyPlanLabel, seasonColor, speciesAccentColor, speciesPrimaryColor } from '../rendering/colorUtils.ts';
import { PhyloTreeRenderer, type PhyloNodeHitbox } from '../rendering/phyloTreeRenderer.ts';
import { renderMetricChart, renderPopulationChart } from '../rendering/sparklineRenderer.ts';
import type { EcosystemSimulation } from '../simulation/ecosystem.ts';
import { EPOCH_NAMES, EVOLUTION_FEATURES } from '../simulation/evolutionCatalog.ts';
import { seasonLabel } from '../simulation/seasons.ts';
import type { EvolutionFeatureId, SimEvent, SimulationStats, WorldEventKind } from '../simulation/types.ts';

export interface HudCallbacks {
  onSelectSpecies: (speciesId: number) => void;
  onTriggerEvent: (kind: Exclude<WorldEventKind, 'none'>) => void;
}

export class HudController {
  private readonly callbacks: HudCallbacks;
  private readonly phyloRenderer = new PhyloTreeRenderer();

  private activeTab: 'overview' | 'species' | 'phylo' = 'overview';
  private lastTelemetryVersion = -1;
  private lastSpeciesUiTime = -1;
  private lastToastTime = -10;
  private toastTimeout: number | null = null;
  private phyloHitboxes: PhyloNodeHitbox[] = [];
  private selectedSpeciesId: number | null = null;

  private readonly hudEl: HTMLElement;
  private readonly btnCollapse: HTMLButtonElement;
  private readonly seasonDot: HTMLElement;
  private readonly seasonName: HTMLElement;
  private readonly seasonTemp: HTMLElement;
  private readonly seasonYear: HTMLElement;
  private readonly epochLabel: HTMLElement;
  private readonly featureProgress: HTMLElement;

  private readonly statPop: HTMLElement;
  private readonly statGen: HTMLElement;
  private readonly statMaxGen: HTMLElement;
  private readonly statSpecies: HTMLElement;
  private readonly statSizeSpeed: HTMLElement;
  private readonly statFoodCount: HTMLElement;
  private readonly statPlants: HTMLElement;
  private readonly statNests: HTMLElement;
  private readonly statEggs: HTMLElement;
  private readonly statDung: HTMLElement;

  private readonly cladeEls: Record<
    'microbe' | 'fish' | 'amphibian' | 'insect' | 'land_vertebrate' | 'flier',
    HTMLElement
  >;

  private readonly eventBanner: HTMLElement;
  private readonly eventTimerLabel: HTMLElement;
  private readonly eventButtons: HTMLButtonElement[];

  private readonly dietCounts: HTMLElement;
  private readonly valAvgSpeed: HTMLElement;
  private readonly valAvgComplexity: HTMLElement;
  private readonly chartPop: HTMLCanvasElement;
  private readonly chartSpeed: HTMLCanvasElement;
  private readonly chartComplexity: HTMLCanvasElement;

  private readonly speciesListEl: HTMLElement;
  private readonly speciesTotalEverEl: HTMLElement;
  private readonly featureEpochNameEl: HTMLElement;
  private readonly featureCatalogEl: HTMLElement;
  private readonly featureCardMap = new Map<EvolutionFeatureId, HTMLElement>();

  private readonly phyloCanvas: HTMLCanvasElement;
  private readonly phyloNodeCount: HTMLElement;
  private readonly phyloHoverInfo: HTMLElement;

  private readonly toastBanner: HTMLElement;
  private readonly toastTag: HTMLElement;
  private readonly toastText: HTMLElement;

  constructor(callbacks: HudCallbacks) {
    this.callbacks = callbacks;

    this.hudEl = this.mustGet('telemetry-hud');
    this.btnCollapse = this.mustGet('btn-hud-collapse') as HTMLButtonElement;
    this.seasonDot = this.mustGet('season-dot');
    this.seasonName = this.mustGet('season-name');
    this.seasonTemp = this.mustGet('season-temp');
    this.seasonYear = this.mustGet('season-year');
    this.epochLabel = this.mustGet('epoch-label');
    this.featureProgress = this.mustGet('feature-progress');

    this.statPop = this.mustGet('stat-pop');
    this.statGen = this.mustGet('stat-gen');
    this.statMaxGen = this.mustGet('stat-maxgen');
    this.statSpecies = this.mustGet('stat-species');
    this.statSizeSpeed = this.mustGet('stat-size-speed');
    this.statFoodCount = this.mustGet('stat-food-count');
    this.statPlants = this.mustGet('stat-plants');
    this.statNests = this.mustGet('stat-nests');
    this.statEggs = this.mustGet('stat-eggs');
    this.statDung = this.mustGet('stat-dung');

    this.cladeEls = {
      microbe: this.mustGet('clade-microbe'),
      fish: this.mustGet('clade-fish'),
      amphibian: this.mustGet('clade-amphibian'),
      insect: this.mustGet('clade-insect'),
      land_vertebrate: this.mustGet('clade-land'),
      flier: this.mustGet('clade-flier'),
    };

    this.eventBanner = this.mustGet('event-status-banner');
    this.eventTimerLabel = this.mustGet('event-timer-label');
    this.eventButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.event-btn'));

    this.dietCounts = this.mustGet('diet-counts');
    this.valAvgSpeed = this.mustGet('val-avg-speed');
    this.valAvgComplexity = this.mustGet('val-avg-complexity');
    this.chartPop = this.mustGet('chart-population') as HTMLCanvasElement;
    this.chartSpeed = this.mustGet('chart-speed') as HTMLCanvasElement;
    this.chartComplexity = this.mustGet('chart-complexity') as HTMLCanvasElement;

    this.speciesListEl = this.mustGet('species-list');
    this.speciesTotalEverEl = this.mustGet('species-total-ever');
    this.featureEpochNameEl = this.mustGet('feature-epoch-name');
    this.featureCatalogEl = this.mustGet('feature-catalog-list');

    this.phyloCanvas = this.mustGet('phylo-canvas') as HTMLCanvasElement;
    this.phyloNodeCount = this.mustGet('phylo-node-count');
    this.phyloHoverInfo = this.mustGet('phylo-hover-info');

    this.toastBanner = this.mustGet('toast-banner');
    this.toastTag = this.mustGet('toast-tag');
    this.toastText = this.mustGet('toast-text');

    this.buildFeatureCatalogDom();
    this.bindInteractions();
  }

  private mustGet(id: string): HTMLElement {
    const el = document.getElementById(id);
    if (!el) throw new Error(`Missing DOM element #${id}`);
    return el;
  }

  private buildFeatureCatalogDom(): void {
    this.featureCatalogEl.innerHTML = '';
    this.featureCardMap.clear();

    for (const def of EVOLUTION_FEATURES) {
      const card = document.createElement('div');
      card.className = 'feature-item';
      card.title = `${def.name}: ${def.description}`;

      const top = document.createElement('div');
      top.className = 'feature-item-title';
      const titleSpan = document.createElement('span');
      titleSpan.textContent = def.shortLabel;
      const epochSpan = document.createElement('span');
      epochSpan.className = 'feature-item-epoch';
      epochSpan.textContent = `E${def.epoch}`;
      top.append(titleSpan, epochSpan);

      const desc = document.createElement('div');
      desc.className = 'muted';
      desc.textContent = def.description;
      desc.style.fontSize = '9px';
      desc.style.whiteSpace = 'nowrap';
      desc.style.overflow = 'hidden';
      desc.style.textOverflow = 'ellipsis';

      card.append(top, desc);
      this.featureCatalogEl.appendChild(card);
      this.featureCardMap.set(def.id, card);
    }
  }

  private bindInteractions(): void {
    this.btnCollapse.addEventListener('click', () => {
      const collapsed = this.hudEl.classList.toggle('is-collapsed');
      this.btnCollapse.textContent = collapsed ? '▸' : '▾';
      this.btnCollapse.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    });

    const tabButtons = document.querySelectorAll<HTMLButtonElement>('.hud-tab');
    const tabPanels = document.querySelectorAll<HTMLElement>('.hud-tab-panel');
    tabButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTab = btn.dataset.tab as 'overview' | 'species' | 'phylo' | undefined;
        if (!nextTab) return;
        this.activeTab = nextTab;
        tabButtons.forEach((b) => {
          const active = b.dataset.tab === nextTab;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        tabPanels.forEach((p) => {
          p.classList.toggle('is-active', p.id === `tab-${nextTab}`);
        });
        this.lastSpeciesUiTime = -1;
      });
    });

    for (const btn of this.eventButtons) {
      btn.addEventListener('click', () => {
        const kind = btn.dataset.event as Exclude<WorldEventKind, 'none'> | undefined;
        if (kind) {
          this.callbacks.onTriggerEvent(kind);
        }
      });
    }

    this.speciesListEl.addEventListener('click', (ev) => {
      const target = ev.target as HTMLElement | null;
      let row = target?.closest<HTMLElement>('[data-species-id]') ?? null;
      if (!row && ev instanceof MouseEvent) {
        const elAtPoint = document.elementFromPoint(ev.clientX, ev.clientY);
        row = elAtPoint?.closest<HTMLElement>('[data-species-id]') ?? null;
      }
      if (!row) return;
      const speciesId = Number(row.dataset.speciesId);
      if (!Number.isFinite(speciesId)) return;
      this.selectedSpeciesId = speciesId;
      this.lastSpeciesUiTime = -1;
      this.callbacks.onSelectSpecies(speciesId);
    });

    this.phyloCanvas.addEventListener('pointermove', (ev) => {
      const hb = this.hitTestPhylo(ev);
      if (!hb) {
        this.phyloHoverInfo.textContent =
          'Auf einen farbigen Zweig-Endpunkt klicken, um ein lebendes Exemplar zu verfolgen.';
        return;
      }
      const status = hb.extinct ? 'Ausgestorben' : `${hb.population} lebend`;
      this.phyloHoverInfo.textContent = `${hb.name} (${bodyPlanLabel(hb.bodyPlan)}) · ${status}`;
    });

    this.phyloCanvas.addEventListener('click', (ev) => {
      const hb = this.hitTestPhylo(ev);
      if (hb && !hb.extinct) {
        this.selectedSpeciesId = hb.speciesId;
        this.callbacks.onSelectSpecies(hb.speciesId);
      }
    });
  }

  private hitTestPhylo(ev: PointerEvent | MouseEvent): PhyloNodeHitbox | null {
    const rect = this.phyloCanvas.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    const y = ev.clientY - rect.top;
    let best: PhyloNodeHitbox | null = null;
    let bestDistSq = Infinity;

    for (const hb of this.phyloHitboxes) {
      const dx = hb.x - x;
      const dy = hb.y - y;
      const distSq = dx * dx + dy * dy;
      const hitR = hb.r + 4;
      if (distSq <= hitR * hitR && distSq < bestDistSq) {
        best = hb;
        bestDistSq = distSq;
      }
    }
    return best;
  }

  setSelectedSpeciesId(speciesId: number | null): void {
    this.selectedSpeciesId = speciesId;
  }

  handleEvents(events: readonly SimEvent[]): void {
    const now = performance.now() / 1000;
    for (const ev of events) {
      if (ev.type === 'world_event') {
        this.showToast('Klima-Ereignis', ev.name);
        this.lastToastTime = now;
      } else if (ev.type === 'milestone') {
        this.showToast(`Epoche ${ev.epoch}`, `Neues Merkmal: ${ev.featureName}`);
        this.lastToastTime = now;
      } else if (ev.type === 'repopulate') {
        this.showToast('Neubesiedlung', `${ev.count} Ur-Zellen angesiedelt`);
        this.lastToastTime = now;
      } else if (ev.type === 'speciation' && now - this.lastToastTime > 6.5) {
        this.showToast('Neue Art', ev.speciesName);
        this.lastToastTime = now;
      }
    }
  }

  private showToast(tag: string, text: string): void {
    this.toastTag.textContent = tag;
    this.toastText.textContent = text;
    this.toastBanner.classList.remove('hidden');
    if (this.toastTimeout !== null) {
      window.clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = window.setTimeout(() => {
      this.toastBanner.classList.add('hidden');
      this.toastTimeout = null;
    }, 3400);
  }

  update(sim: EcosystemSimulation, stats: SimulationStats): void {
    // Season & Epoch status pills
    this.seasonDot.style.background = seasonColor(stats.season.id);
    this.seasonName.textContent = seasonLabel(stats.season.id);
    this.seasonTemp.textContent = `${Math.round(stats.season.temperatureC)} °C`;
    this.seasonYear.textContent = `J. ${stats.season.year}`;

    this.epochLabel.textContent = `Epoche ${stats.currentEpoch}/5`;
    this.featureProgress.textContent = `${stats.unlockedFeatures.length}/${EVOLUTION_FEATURES.length}`;
    this.featureEpochNameEl.textContent = EPOCH_NAMES[stats.currentEpoch];

    // Overview KPIs
    this.statPop.textContent = `${stats.population}`;
    this.statGen.textContent = `${stats.generation}`;
    this.statMaxGen.textContent = `${stats.maxGeneration}`;
    this.statSpecies.textContent = `${stats.speciesCount}`;
    this.statSizeSpeed.textContent = `${Math.round(stats.avgSpeed)}px/s · ${stats.avgSize.toFixed(1)}`;
    this.statFoodCount.textContent = `${stats.foodCount} Nahrung · ${stats.wateringHoleCount} Oasen`;
    this.statPlants.textContent = `${stats.plantCount}`;
    this.statNests.textContent = `${stats.nestCount}`;
    this.statEggs.textContent = `${stats.eggCount}`;
    this.statDung.textContent = `${stats.dungCount}`;

    this.cladeEls.microbe.textContent = `${stats.cladeCounts.microbe}`;
    this.cladeEls.fish.textContent = `${stats.cladeCounts.fish}`;
    this.cladeEls.amphibian.textContent = `${stats.cladeCounts.amphibian}`;
    this.cladeEls.insect.textContent = `${stats.cladeCounts.insect}`;
    this.cladeEls.land_vertebrate.textContent = `${stats.cladeCounts.land_vertebrate}`;
    this.cladeEls.flier.textContent = `${stats.cladeCounts.flier}`;

    // Natural event status & buttons
    if (stats.activeEvent.kind === 'none') {
      this.eventBanner.classList.remove('is-active');
      this.eventBanner.textContent = 'Stabiles Weltklima — Ereignis manuell auslösbar';
      this.eventTimerLabel.textContent = 'Stabil';
    } else {
      this.eventBanner.classList.add('is-active');
      this.eventBanner.textContent = `${stats.activeEvent.name}: ${stats.activeEvent.description}`;
      this.eventTimerLabel.textContent = `${Math.ceil(stats.activeEvent.remainingSec)}s`;
    }
    for (const btn of this.eventButtons) {
      btn.classList.toggle('is-active', btn.dataset.event === stats.activeEvent.kind);
    }

    this.dietCounts.textContent = `${stats.herbivores}P · ${stats.omnivores}A · ${stats.predators}J`;
    this.valAvgSpeed.textContent = `${Math.round(stats.avgSpeed)}`;
    this.valAvgComplexity.textContent = `${Math.round(stats.avgComplexity * 100)}%`;

    // Charts only redraw when telemetry updates
    if (sim.telemetryVersion !== this.lastTelemetryVersion) {
      this.lastTelemetryVersion = sim.telemetryVersion;
      if (this.activeTab === 'overview') {
        renderPopulationChart(this.chartPop, sim.telemetryHistory);
        renderMetricChart(
          this.chartSpeed,
          sim.telemetryHistory,
          (p) => p.avgSpeed,
          '#38bdf8',
          'rgba(56, 189, 248, 0.22)'
        );
        renderMetricChart(
          this.chartComplexity,
          sim.telemetryHistory,
          (p) => p.avgComplexity * 100,
          '#2dd4bf',
          'rgba(45, 212, 191, 0.22)',
          0,
          100
        );
      }
    }

    // Species & Phylo lists refresh at ~2 Hz or on tab entry
    const now = performance.now();
    if (now - this.lastSpeciesUiTime > 450) {
      this.lastSpeciesUiTime = now;

      if (this.activeTab === 'species') {
        this.renderSpeciesTab(sim, stats);
      } else if (this.activeTab === 'phylo') {
        const allSp = sim.speciesTracker.getAllSpecies();
        this.phyloNodeCount.textContent = `${stats.speciesCount} aktiv / ${stats.totalSpeciesEver}`;
        this.phyloHitboxes = this.phyloRenderer.render(
          this.phyloCanvas,
          allSp,
          stats.simTime,
          this.selectedSpeciesId
        );
      }
    }
  }

  private renderSpeciesTab(sim: EcosystemSimulation, stats: SimulationStats): void {
    const active = sim.speciesTracker
      .getActiveSpecies()
      .slice()
      .sort((a, b) => b.population - a.population);

    this.speciesTotalEverEl.textContent = `${stats.speciesCount} aktiv · ${stats.totalSpeciesEver} gesamt`;
    this.speciesListEl.innerHTML = '';

    for (const sp of active.slice(0, 16)) {
      const row = document.createElement('div');
      row.className = 'species-row';
      if (this.selectedSpeciesId === sp.id) {
        row.classList.add('is-selected');
      }
      row.dataset.speciesId = String(sp.id);
      row.title = `Klicken, um ein Tier der Art "${sp.name}" zu verfolgen`;

      const left = document.createElement('div');
      left.className = 'species-row-main';

      const dot = document.createElement('span');
      dot.className = 'species-dot';
      const primary = speciesPrimaryColor(sp.visual, 0.96, 6);
      const accent = speciesAccentColor(sp.visual, 0.96);
      dot.style.background = `linear-gradient(135deg, ${primary} 52%, ${accent} 52%)`;

      const emblem = document.createElement('span');
      emblem.className = 'species-emblem';
      emblem.textContent = sp.visual.emblem;

      const textWrap = document.createElement('div');
      textWrap.className = 'species-name-wrap';

      const strong = document.createElement('strong');
      strong.textContent = sp.name;

      const meta = document.createElement('span');
      meta.className = 'species-meta';
      const iqPct = Math.round(sp.avgIntelligence * 100);
      meta.textContent = `${bodyPlanLabel(sp.bodyPlan)} · ${sp.keyTrait} · IQ ${iqPct}%`;

      textWrap.append(strong, meta);
      left.append(dot, emblem, textWrap);

      const pop = document.createElement('span');
      pop.className = 'species-pop';
      pop.textContent = `${sp.population}`;

      row.append(left, pop);
      this.speciesListEl.appendChild(row);
    }

    const unlockedSet = new Set(stats.unlockedFeatures);
    for (const [id, card] of this.featureCardMap.entries()) {
      card.classList.toggle('is-unlocked', unlockedSet.has(id));
    }
  }
}
