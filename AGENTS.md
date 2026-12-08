# Terra Viva 5.0 — Agent & Token Optimization Guide

## Architecture Boundaries (Strict)
- `src/simulation/` — **Pure deterministic simulation.** ZERO `document`, `window`, `HTMLCanvasElement`, or `three` imports.
- `src/rendering/scene3d/` — **Three.js 3D WebGL renderer** (`terrain3d.ts`, `flora3d.ts`, `creatures3d.ts`, `worldRenderer3d.ts`) + `#label-canvas` 2D overlay.
- `src/ui/` — HUD, Inspector, Chronicle, Controls, Play HUD (`playHudController.ts`), and 3D camera/picking (`interactionController.ts`).

## Key Modules
- `src/simulation/types.ts` — Core types (`Creature` 3D `z`/`vz`, `GripMode`, `AbilityCategory`, `CarriedItem`).
- `src/simulation/height3d.ts` — Shared 3D elevation mapping (`SEA_LEVEL_ELEV = 0.47`, `sampleTerrainY`, `treeCanopyHeight`, `worldToThreeCoords`).
- `src/simulation/abilities.ts` — Data-driven `ABILITY_REGISTRY`, `registerAbility()`, and `getCreatureGripMode()`.
- `src/simulation/playerController.ts` — 3rd-person playable creature movement, jumping, swimming, climbing, flying & cooldowns.
- `src/simulation/ecosystem.ts` — Step loop, ecology, genetics integration, and `playerController` hooks.
- `src/simulation/evolutionCatalog.ts` & `genetics.ts` — 56 evolutionary milestones across 5 epochs & 6 clades.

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
