import { clamp } from '../rendering/colorUtils.ts';
import type { WorldRenderer3D } from '../rendering/scene3d/worldRenderer3d.ts';
import type { EcosystemSimulation } from '../simulation/ecosystem.ts';
import type { Creature } from '../simulation/types.ts';
import type { GodTool } from './controlsController.ts';
import type { InspectorController } from './inspectorController.ts';

type DragMode = 'none' | 'left' | 'orbit' | 'pan';

export class InteractionController {
  private readonly canvas: HTMLCanvasElement;
  private readonly renderer: WorldRenderer3D;
  private readonly sim: EcosystemSimulation;
  private readonly inspector: InspectorController;
  private readonly getGodTool: () => GodTool;

  private dragMode: DragMode = 'none';
  private activePointerId: number | null = null;
  private startX = 0;
  private startY = 0;
  private lastX = 0;
  private lastY = 0;
  private hasDragged = false;
  private lastFoodDropMs = 0;
  private candidateCreature: Creature | null = null;

  constructor(
    canvas: HTMLCanvasElement,
    renderer: WorldRenderer3D,
    sim: EcosystemSimulation,
    inspector: InspectorController,
    getGodTool?: () => GodTool,
  ) {
    this.canvas = canvas;
    this.renderer = renderer;
    this.sim = sim;
    this.inspector = inspector;
    this.getGodTool = getGodTool ?? (() => 'food');

    this.canvas.addEventListener('contextmenu', (ev) => ev.preventDefault());
    this.canvas.addEventListener('pointerdown', (ev) => this.onPointerDown(ev));
    window.addEventListener('pointermove', (ev) => this.onPointerMove(ev));
    window.addEventListener('pointerup', (ev) => this.onPointerUp(ev));
    window.addEventListener('pointercancel', (ev) => this.onPointerUp(ev));
    this.canvas.addEventListener('wheel', (ev) => this.onWheel(ev), { passive: false });
  }

  private onPointerDown(ev: PointerEvent): void {
    this.activePointerId = ev.pointerId;
    this.startX = ev.clientX;
    this.startY = ev.clientY;
    this.lastX = ev.clientX;
    this.lastY = ev.clientY;
    this.hasDragged = false;
    this.candidateCreature = null;

    if (ev.button === 2 || ev.button === 1 || (ev.button === 0 && ev.altKey)) {
      this.dragMode = 'orbit';
      this.canvas.setPointerCapture?.(ev.pointerId);
      return;
    }

    if (ev.button === 0 && ev.shiftKey && this.sim.playerController.controlledCreatureId === null) {
      this.dragMode = 'pan';
      this.canvas.setPointerCapture?.(ev.pointerId);
      return;
    }

    if (ev.button === 0) {
      this.dragMode = 'left';
      this.candidateCreature = this.renderer.pickCreatureAtScreen(ev.clientX, ev.clientY, this.sim);
      this.canvas.setPointerCapture?.(ev.pointerId);
    }
  }

  private onPointerMove(ev: PointerEvent): void {
    if (this.dragMode === 'none' || (this.activePointerId !== null && ev.pointerId !== this.activePointerId)) {
      return;
    }

    const dx = ev.clientX - this.lastX;
    const dy = ev.clientY - this.lastY;
    this.lastX = ev.clientX;
    this.lastY = ev.clientY;

    if (!this.hasDragged && Math.hypot(ev.clientX - this.startX, ev.clientY - this.startY) > 5) {
      this.hasDragged = true;
    }
    if (!this.hasDragged && this.dragMode === 'left') {
      return;
    }

    const controlling = this.sim.playerController.controlledCreatureId !== null;

    if (this.dragMode === 'orbit') {
      if (controlling) {
        this.renderer.playYaw -= dx * 0.0065;
        this.renderer.playPitch = clamp(this.renderer.playPitch + dy * 0.0055, 0.12, 1.25);
      } else {
        this.renderer.godYaw -= dx * 0.006;
        this.renderer.godPitch = clamp(this.renderer.godPitch + dy * 0.0055, 0.28, 1.44);
      }
      return;
    }

    if (this.dragMode === 'pan' && !controlling) {
      this.renderer.panGodCamera(dx, dy, this.sim.width, this.sim.height);
      return;
    }

    if (this.dragMode === 'left') {
      if (controlling) {
        // Left-drag rotates the 3rd-person follow camera seamlessly in Play Mode
        this.renderer.playYaw -= dx * 0.0065;
        this.renderer.playPitch = clamp(this.renderer.playPitch + dy * 0.0055, 0.12, 1.25);
      } else if (this.getGodTool() === 'food') {
        const now = performance.now();
        if (now - this.lastFoodDropMs > 55) {
          this.lastFoodDropMs = now;
          const worldPt = this.renderer.pickWorldPointAtScreen(ev.clientX, ev.clientY, this.sim);
          if (worldPt) {
            this.sim.scatterFood(worldPt.x, worldPt.y, 1);
          }
        }
      }
    }
  }

  private onPointerUp(ev: PointerEvent): void {
    if (this.dragMode === 'none' || (this.activePointerId !== null && ev.pointerId !== this.activePointerId)) {
      return;
    }

    if (this.dragMode === 'left' && !this.hasDragged) {
      if (this.candidateCreature && this.candidateCreature.alive) {
        const sp = this.sim.speciesTracker.getSpecies(this.candidateCreature.speciesId);
        this.inspector.selectCreature(this.candidateCreature, sp?.name);
      } else if (this.sim.playerController.controlledCreatureId === null) {
        const worldPt = this.renderer.pickWorldPointAtScreen(ev.clientX, ev.clientY, this.sim);
        if (worldPt) {
          const tool = this.getGodTool();
          if (tool === 'tree') {
            this.sim.plantTreeAt(worldPt.x, worldPt.y);
          } else if (tool === 'oasis') {
            this.sim.createOasisAt(worldPt.x, worldPt.y);
          } else {
            this.sim.scatterFood(worldPt.x, worldPt.y, 4);
          }
        }
      }
    }

    this.dragMode = 'none';
    this.activePointerId = null;
    this.candidateCreature = null;
    this.hasDragged = false;
  }

  private onWheel(ev: WheelEvent): void {
    ev.preventDefault();
    const factor = 1 + clamp(ev.deltaY * 0.001, -0.25, 0.25);
    if (this.sim.playerController.controlledCreatureId !== null) {
      this.renderer.playDistance = clamp(this.renderer.playDistance * factor, 26, 115);
    } else {
      this.renderer.godDistance = clamp(this.renderer.godDistance * factor, 160, 2400);
    }
  }
}
