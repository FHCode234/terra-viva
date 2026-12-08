import type { EcosystemSimulation } from '../simulation/ecosystem.ts';

export type SpeedOption = 1 | 2 | 5 | 10 | 20;
export type GodTool = 'food' | 'tree' | 'oasis';

export class ControlsController {
  isPaused = false;
  timeScale: SpeedOption = 1;
  showAllVisionCones = false;
  showSpeciesLabels = false;
  activeGodTool: GodTool = 'food';

  private readonly playPauseBtn: HTMLButtonElement;
  private readonly playAnimalBtn: HTMLButtonElement;
  private readonly playPauseIcon: HTMLElement;
  private readonly playPauseLabel: HTMLElement;
  private readonly speedButtons: HTMLButtonElement[];
  private readonly toolFoodBtn: HTMLButtonElement;
  private readonly toolTreeBtn: HTMLButtonElement;
  private readonly toolOasisBtn: HTMLButtonElement;
  private readonly mutationSlider: HTMLInputElement;
  private readonly mutationVal: HTMLElement;
  private readonly foodSlider: HTMLInputElement;
  private readonly foodVal: HTMLElement;
  private readonly visionBtn: HTMLButtonElement;
  private readonly speciesLabelsBtn: HTMLButtonElement;
  private readonly autoRepopBtn: HTMLButtonElement;
  private readonly resetBtn: HTMLButtonElement;

  constructor(sim: EcosystemSimulation, onReset: () => void, onEnterPlayMode?: () => void) {
    this.playPauseBtn = this.requireEl('btn-play-pause') as HTMLButtonElement;
    this.playAnimalBtn = this.requireEl('btn-play-animal') as HTMLButtonElement;
    this.playPauseIcon = this.requireEl('icon-play-pause');
    this.playPauseLabel = this.requireEl('label-play-pause');
    this.speedButtons = [
      this.requireEl('btn-speed-1') as HTMLButtonElement,
      this.requireEl('btn-speed-2') as HTMLButtonElement,
      this.requireEl('btn-speed-5') as HTMLButtonElement,
      this.requireEl('btn-speed-10') as HTMLButtonElement,
      this.requireEl('btn-speed-20') as HTMLButtonElement,
    ];
    this.toolFoodBtn = this.requireEl('btn-tool-food') as HTMLButtonElement;
    this.toolTreeBtn = this.requireEl('btn-tool-tree') as HTMLButtonElement;
    this.toolOasisBtn = this.requireEl('btn-tool-oasis') as HTMLButtonElement;
    this.mutationSlider = this.requireEl('slider-mutation') as HTMLInputElement;
    this.mutationVal = this.requireEl('val-mutation');
    this.foodSlider = this.requireEl('slider-food') as HTMLInputElement;
    this.foodVal = this.requireEl('val-food');
    this.visionBtn = this.requireEl('btn-vision-cones') as HTMLButtonElement;
    this.speciesLabelsBtn = this.requireEl('btn-species-labels') as HTMLButtonElement;
    this.autoRepopBtn = this.requireEl('btn-auto-repop') as HTMLButtonElement;
    this.resetBtn = this.requireEl('btn-reset') as HTMLButtonElement;

    this.playPauseBtn.addEventListener('click', () => this.togglePause());
    this.playAnimalBtn.addEventListener('click', () => onEnterPlayMode?.());

    this.toolFoodBtn.addEventListener('click', () => this.setGodTool('food'));
    this.toolTreeBtn.addEventListener('click', () => this.setGodTool('tree'));
    this.toolOasisBtn.addEventListener('click', () => this.setGodTool('oasis'));

    for (const btn of this.speedButtons) {
      btn.addEventListener('click', () => {
        const raw = Number(btn.dataset.speed);
        if (raw === 1 || raw === 2 || raw === 5 || raw === 10 || raw === 20) {
          this.setTimeScale(raw);
        }
      });
    }

    this.mutationSlider.addEventListener('input', () => {
      const pct = Number(this.mutationSlider.value);
      sim.config.mutationRate = pct / 100;
      this.mutationVal.textContent = `${pct}%`;
    });

    this.foodSlider.addEventListener('input', () => {
      const pct = Number(this.foodSlider.value);
      sim.config.foodAbundance = pct / 100;
      this.foodVal.textContent = `${pct}%`;
    });

    this.visionBtn.addEventListener('click', () => this.toggleVisionCones());
    this.speciesLabelsBtn.addEventListener('click', () => this.toggleSpeciesLabels());

    this.autoRepopBtn.addEventListener('click', () => {
      sim.config.autoRepopulate = !sim.config.autoRepopulate;
      this.autoRepopBtn.classList.toggle('active', sim.config.autoRepopulate);
      this.autoRepopBtn.setAttribute('aria-pressed', String(sim.config.autoRepopulate));
    });

    this.resetBtn.addEventListener('click', () => {
      onReset();
    });

    window.addEventListener('keydown', (ev) => {
      const target = ev.target as HTMLElement | null;
      const isFormEl =
        target !== null && (target.tagName === 'INPUT' || target.tagName === 'BUTTON' || target.tagName === 'TEXTAREA');

      if (ev.code === 'Space' && !isFormEl && sim.playerController.controlledCreatureId === null) {
        ev.preventDefault();
        this.togglePause();
      } else if ((ev.key === 'v' || ev.key === 'V') && !isFormEl) {
        this.toggleVisionCones();
      } else if ((ev.key === 'l' || ev.key === 'L') && !isFormEl) {
        this.toggleSpeciesLabels();
      }
    });
  }

  private requireEl(id: string): HTMLElement {
    const el = document.getElementById(id);
    if (!el) throw new Error(`Fehlendes Control-Element: #${id}`);
    return el;
  }

  togglePause(): void {
    this.isPaused = !this.isPaused;
    this.playPauseBtn.classList.toggle('paused', this.isPaused);
    this.playPauseIcon.textContent = this.isPaused ? '▶' : '❚❚';
    this.playPauseLabel.textContent = this.isPaused ? 'Play' : 'Pause';
  }

  setTimeScale(scale: SpeedOption): void {
    this.timeScale = scale;
    for (const btn of this.speedButtons) {
      btn.classList.toggle('active', Number(btn.dataset.speed) === scale);
    }
  }

  toggleVisionCones(): void {
    this.showAllVisionCones = !this.showAllVisionCones;
    this.visionBtn.classList.toggle('active', this.showAllVisionCones);
    this.visionBtn.setAttribute('aria-pressed', String(this.showAllVisionCones));
  }

  toggleSpeciesLabels(): void {
    this.showSpeciesLabels = !this.showSpeciesLabels;
    this.speciesLabelsBtn.classList.toggle('active', this.showSpeciesLabels);
    this.speciesLabelsBtn.setAttribute('aria-pressed', String(this.showSpeciesLabels));
  }

  setGodTool(tool: GodTool): void {
    this.activeGodTool = tool;
    this.toolFoodBtn.classList.toggle('active', tool === 'food');
    this.toolTreeBtn.classList.toggle('active', tool === 'tree');
    this.toolOasisBtn.classList.toggle('active', tool === 'oasis');
  }
}
