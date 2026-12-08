import './styles/main.css';
import { WorldRenderer3D } from './rendering/scene3d/worldRenderer3d.ts';
import {
  DEFAULT_WORLD_HEIGHT,
  DEFAULT_WORLD_WIDTH,
  EcosystemSimulation,
} from './simulation/ecosystem.ts';
import { ChronicleController } from './ui/chronicleController.ts';
import { ControlsController } from './ui/controlsController.ts';
import { HudController } from './ui/hudController.ts';
import { InspectorController } from './ui/inspectorController.ts';
import { InteractionController } from './ui/interactionController.ts';
import { PlayHudController } from './ui/playHudController.ts';

function bootstrap(): void {
  const stageRoot = document.getElementById('stage-root');
  const canvas = document.getElementById('world-canvas') as HTMLCanvasElement | null;
  const labelCanvas = document.getElementById('label-canvas') as HTMLCanvasElement | null;
  if (!stageRoot || !canvas || !labelCanvas) {
    throw new Error('Stage-Elemente nicht gefunden');
  }

  const initW = Math.max(320, stageRoot.clientWidth || window.innerWidth || 1280);
  const initH = Math.max(260, stageRoot.clientHeight || window.innerHeight || 720);

  const sim = new EcosystemSimulation(DEFAULT_WORLD_WIDTH, DEFAULT_WORLD_HEIGHT);
  const renderer = new WorldRenderer3D(canvas, labelCanvas);
  renderer.resize(initW, initH, window.devicePixelRatio || 1);

  let hud!: HudController;
  let playHud!: PlayHudController;

  const inspector = new InspectorController(
    (_creatureId, speciesId) => {
      hud?.setSelectedSpeciesId(speciesId);
    },
    (creatureId) => {
      const current = sim.playerController.getControlledCreature(sim);
      if (current && current.id === creatureId) {
        playHud?.exitPlayMode();
      } else {
        playHud?.enterPlayMode(creatureId);
      }
    },
  );

  const chronicle = new ChronicleController((text) => {
    sim.executeChronicleCommand(text);
  });

  const controls = new ControlsController(
    sim,
    () => {
      playHud?.exitPlayMode();
      sim.reset(DEFAULT_WORLD_WIDTH, DEFAULT_WORLD_HEIGHT);
      renderer.resetVisualState();
      inspector.clearSelection();
      chronicle.reset();
    },
    () => {
      playHud?.enterPlayMode();
    },
  );

  playHud = new PlayHudController(sim, {
    isPaused: () => controls.isPaused,
    onTogglePause: () => controls.togglePause(),
    getPreferredCreatureId: () => inspector.selectedCreatureId,
    onOrbitYaw: (deltaYaw) => {
      renderer.playYaw += deltaYaw;
    },
    onPossessionChanged: (creature) => {
      if (creature && creature.alive) {
        renderer.playYaw = -creature.heading - Math.PI * 0.5;
        const sp = sim.speciesTracker.getSpecies(creature.speciesId);
        inspector.selectCreature(creature, sp?.name);
      }
    },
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

  new InteractionController(canvas, renderer, sim, inspector, () => controls.activeGodTool);

  const handleResize = (): void => {
    const w = Math.max(320, stageRoot.clientWidth || window.innerWidth);
    const h = Math.max(260, stageRoot.clientHeight || window.innerHeight);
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

    playHud.syncInputAndUi(realDt);

    let simDtApplied = 0;
    if (!controls.isPaused) {
      const targetScale =
        sim.playerController.controlledCreatureId !== null
          ? sim.playerController.playTimeScale
          : controls.timeScale;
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
      renderer.ingestEvents(events, sim.worldMap);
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
