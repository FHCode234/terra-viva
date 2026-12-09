# Terra Viva 6.0 — Agent & Token Optimization Guide

## Architecture Boundaries (Strict)
- `src/simulation/` — **Pure deterministic simulation.** ZERO `document`, `window`, `HTMLCanvasElement`, or `three` imports.
- `src/rendering/scene3d/` — **Three.js 3D WebGL renderer** (`terrain3d.ts`, `flora3d.ts`, `creatures3d.ts`, `worldRenderer3d.ts`) + `#label-canvas` 2D overlay.
- `src/ui/` — HUD, Inspector, Chronicle, Controls, Play HUD (`playHudController.ts`), and 3D camera/picking (`interactionController.ts`).

## Key Modules
- `src/simulation/types.ts` — Core types (`Creature` 3D `z`/`vz`/`shelteredInId`, combat timers, `EvolutionStage` 1..8, `PlayHabitat`, `WorldInteractable`, `GripMode`, `CarriedItem`).
- `src/simulation/height3d.ts` — Shared 3D elevation mapping (`SEA_LEVEL_ELEV = 0.47`, `sampleTerrainY`, `treeCanopyHeight`, `worldToThreeCoords`).
- `src/simulation/worldObjects.ts` — Interactive 3D landmarks (`shelter_cave`, `berry_grove`, `fallen_log`, `mineral_spring`, `tool_stones`).
- `src/simulation/abilities.ts` — Data-driven `ABILITY_REGISTRY` (13 abilities incl. `world_interact` & `dodge_evade` `[K]`), `registerAbility()`, `getCreatureGripMode()`.
- `src/simulation/playerController.ts` — 3rd-person playable creature movement, `playTimeScale` (`0.25×`/`0.5×`/`1.0×`), jumping, swimming, climbing, flying.
- `src/simulation/ecosystem.ts` — `2600×1800` ecology, ~5 min Play survival at `0.25×`, `selectPlayStageAndHabitat(1..8, land|water|air|amphibian)`, telegraph hunting/evade parries, direct offspring takeover (`handOffToOffspring`).
- `src/rendering/scene3d/worldObjects3d.ts` & `worldRenderer3d.ts` — Interactive landmarks + telegraph/stun/evade 3D halos & projected 2D tactical overlays.

## Adding a New Creature Ability (Modular)
Add a single `AbilityDefinition` entry in `ABILITY_REGISTRY` inside `src/simulation/abilities.ts` (or call `registerAbility(...)`):
- Set `id`, `name`, `hotkey`, `category`, `cooldownSec`, `energyCost`, `unlockHint`.
- Implement `isUnlocked(creature)`, `canExecute(ctx)`, and `execute(ctx)`.
- The Play HUD ability bar renders new entries automatically — no UI code edits required.

## Token-Saving Workflow Rules
1. Read only targeted line ranges (`StartLine`/`EndLine` <= 120 lines); check exports with `rg -n` first.
2. Never read `package-lock.json`, `dist/`, `node_modules/`, or inlined `terra-viva.html`.
3. Never run Playwright/Vite in verbose debug loops; prefer targeted checks (`npx tsc --noEmit` then headless Node verification).
4. Keep tool output bounded (`head`/`tail`/`--jq`); summarize test JSON in 1 line.
5. Verify once after edits: `npx tsc --noEmit && npm run build`.
