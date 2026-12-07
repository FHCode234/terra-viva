import type { EcosystemSimulation } from '../simulation/ecosystem.ts';
import type { Creature } from '../simulation/types.ts';
import type { InspectorController } from './inspectorController.ts';

export class InteractionController {
  private readonly canvas: HTMLCanvasElement;
  private readonly sim: EcosystemSimulation;
  private readonly inspector: InspectorController;

  hoverCreatureId: number | null = null;
  pointerX: number | null = null;
  pointerY: number | null = null;
  isScattering = false;

  private isPointerDown = false;
  private hasDragged = false;
  private downX = 0;
  private downY = 0;
  private lastScatterX = 0;
  private lastScatterY = 0;
  private lastScatterMs = 0;
  private candidateCreature: Creature | null = null;

  constructor(canvas: HTMLCanvasElement, sim: EcosystemSimulation, inspector: InspectorController) {
    this.canvas = canvas;
    this.sim = sim;
    this.inspector = inspector;

    this.canvas.addEventListener('pointerdown', (ev) => this.handlePointerDown(ev));
    this.canvas.addEventListener('pointermove', (ev) => this.handlePointerMove(ev));
    this.canvas.addEventListener('pointerup', (ev) => this.handlePointerUp(ev));
    this.canvas.addEventListener('pointercancel', () => this.resetPointerState());
    this.canvas.addEventListener('pointerleave', () => {
      if (!this.isPointerDown) {
        this.hoverCreatureId = null;
        this.pointerX = null;
        this.pointerY = null;
      }
    });
  }

  private toCanvasCoords(ev: PointerEvent): { x: number; y: number } {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: ev.clientX - rect.left,
      y: ev.clientY - rect.top,
    };
  }

  private handlePointerDown(ev: PointerEvent): void {
    if (ev.button !== 0) return;
    const { x, y } = this.toCanvasCoords(ev);
    this.pointerX = x;
    this.pointerY = y;
    this.downX = x;
    this.downY = y;
    this.isPointerDown = true;
    this.hasDragged = false;

    try {
      this.canvas.setPointerCapture(ev.pointerId);
    } catch {
      // Safari kann NotFoundError werfen, falls das Pointer-Event synthetisch beendet wurde
    }

    const hit = this.sim.findCreatureAt(x, y, 12);
    this.candidateCreature = hit;

    if (!hit) {
      this.isScattering = true;
      this.sim.scatterFood(x, y, 3, 20);
      this.lastScatterX = x;
      this.lastScatterY = y;
      this.lastScatterMs = performance.now();
    } else {
      this.isScattering = false;
    }
  }

  private handlePointerMove(ev: PointerEvent): void {
    const { x, y } = this.toCanvasCoords(ev);
    this.pointerX = x;
    this.pointerY = y;

    if (!this.isPointerDown) {
      const hovered = this.sim.findCreatureAt(x, y, 10);
      this.hoverCreatureId = hovered ? hovered.id : null;
      this.canvas.style.cursor = hovered ? 'pointer' : 'crosshair';
      return;
    }

    const dragDist = Math.hypot(x - this.downX, y - this.downY);
    if (dragDist > 6) {
      this.hasDragged = true;
      this.isScattering = true;
      this.canvas.style.cursor = 'crosshair';
    }

    if (this.isScattering) {
      const now = performance.now();
      const moved = Math.hypot(x - this.lastScatterX, y - this.lastScatterY);
      if (moved >= 14 || now - this.lastScatterMs >= 42) {
        this.sim.scatterFood(x, y, 2, 18);
        this.lastScatterX = x;
        this.lastScatterY = y;
        this.lastScatterMs = now;
      }
    }
  }

  private handlePointerUp(ev: PointerEvent): void {
    try {
      if (this.canvas.hasPointerCapture(ev.pointerId)) {
        this.canvas.releasePointerCapture(ev.pointerId);
      }
    } catch {
      // Ignoriere Safari PointerCapture-Release-Fehler
    }

    if (this.isPointerDown && !this.hasDragged && this.candidateCreature && this.candidateCreature.alive) {
      const speciesName = this.sim.speciesTracker.getSpecies(this.candidateCreature.speciesId)?.name;
      this.inspector.selectCreature(this.candidateCreature, speciesName);
    }

    this.resetPointerState();
  }

  private resetPointerState(): void {
    this.isPointerDown = false;
    this.hasDragged = false;
    this.isScattering = false;
    this.candidateCreature = null;
  }
}
