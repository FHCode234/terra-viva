import './styles/main.css';
import { CanvasRenderer } from './rendering/canvasRenderer.ts';
import { EcosystemSimulation } from './simulation/ecosystem.ts';
import { ChronicleController } from './ui/chronicleController.ts';
import { ControlsController } from './ui/controlsController.ts';
import { HudController } from './ui/hudController.ts';
import { InspectorController } from './ui/inspectorController.ts';
import { InteractionController } from './ui/interactionController.ts';

function bootstrap(): void {
  const stageRoot = document.getElementById('stage-root');
  const canvas = document.getElementById('world-canvas') as HTMLCanvasElement | null;
  if (!stageRoot || !canvas) {
    throw new Error('Stage-Elemente nicht gefunden');
  }

  const initW = Math.max(320, stageRoot.clientWidth || window.innerWidth || 1280);
  const initH = Math.max(260, stageRoot.clientHeight || window.innerHeight || 720);

  const sim = new EcosystemSimulation(initW, initH);
  const renderer = new CanvasRenderer(canvas);
  renderer.resize(initW, initH, window.devicePixelRatio || 1);

  let hud!: HudController;

  const inspector = new InspectorController((_creatureId, speciesId) => {
    hud?.setSelectedSpeciesId(speciesId);
  });

  const chronicle = new ChronicleController((text) => {
    sim.executeChronicleCommand(text);
  });

  const controls = new ControlsController(sim, () => {
    sim.reset(sim.width, sim.height);
    renderer.resetVisualState();
    inspector.clearSelection();
    chronicle.reset();
  });

  hud = new HudController({
    onSelectSpecies: (speciesId) => {
      const target = sim.findLivingCreatureBySpecies(speciesId);
      if (target) {
        const sp = sim.speciesTracker.getSpecies(target.speciesId);
        inspector.selectCreature(target, sp?.name);
      }
    },
    onTriggerEvent: (kind) => {
      sim.triggerWorldEvent(kind);
    },
  });

  new InteractionController(canvas, sim, inspector);

  const handleResize = (): void => {
    const w = Math.max(320, stageRoot.clientWidth || window.innerWidth);
    const h = Math.max(260, stageRoot.clientHeight || window.innerHeight);
    sim.resize(w, h);
    renderer.resize(w, h, window.devicePixelRatio || 1);
  };

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => handleResize());
    ro.observe(stageRoot);
  }
  window.addEventListener('resize', handleResize);

  let lastFrameMs = performance.now();
  let accumulator = 0;

  const tick = (nowMs: number): void => {
    const realDt = Math.min(0.05, Math.max(0.001, (nowMs - lastFrameMs) / 1000));
    lastFrameMs = nowMs;

    let simDtApplied = 0;
    if (!controls.isPaused) {
      const targetScale = controls.timeScale;
      const fixedDt = targetScale >= 10 ? 1 / 40 : 1 / 60;
      accumulator = Math.min(0.45, accumulator + realDt * targetScale);

      let substeps = 0;
      const maxSubsteps = 16;
      while (accumulator >= fixedDt && substeps < maxSubsteps) {
        sim.step(fixedDt);
        accumulator -= fixedDt;
        simDtApplied += fixedDt;
        substeps++;
      }
    } else {
      accumulator = 0;
    }

    const events = sim.drainEvents();
    if (events.length > 0) {
      renderer.ingestEvents(events);
      hud.handleEvents(events);
    }

    if (inspector.selectedCreatureId !== null) {
      const selected = sim.getCreatureById(inspector.selectedCreatureId);
      const sp = selected ? sim.speciesTracker.getSpecies(selected.speciesId) : undefined;
      inspector.update(selected, sp);
    }

    renderer.render(
      sim,
      simDtApplied,
      realDt,
      inspector.selectedCreatureId,
      inspector.selectedSpeciesId,
      controls.showAllVisionCones,
      controls.showSpeciesLabels,
    );
    hud.update(sim, sim.getStats());
    chronicle.update(sim.chronicle);

    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
} else {
  bootstrap();
}
