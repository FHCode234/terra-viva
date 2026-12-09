import { bodyPlanLabel, clamp, speciesAccentColor, speciesPrimaryColor } from '../rendering/colorUtils.ts';
import { foodKindLabel, getCreatureGripMode } from '../simulation/abilities.ts';
import type { AbilityUiStatus } from '../simulation/abilities.ts';
import type { EcosystemSimulation } from '../simulation/ecosystem.ts';
import { getCreatureEvolutionStage, getCreatureHabitat } from '../simulation/genetics.ts';
import type { Creature, EvolutionStage, PlayHabitat } from '../simulation/types.ts';

export interface PlayHudOptions {
  isPaused: () => boolean;
  onTogglePause: () => void;
  getPreferredCreatureId: () => number | null;
  onOrbitYaw: (deltaYaw: number) => void;
  onPossessionChanged?: (creature: Creature | null) => void;
}

const HOTKEY_TO_ABILITY: Record<string, string> = {
  Digit1: 'eat_forage',
  KeyE: 'eat_forage',
  Digit2: 'pickup_carry',
  KeyF: 'pickup_carry',
  Digit3: 'hunt_bite',
  KeyJ: 'hunt_bite',
  Digit4: 'sprint_dash',
  Digit5: 'hide_stealth',
  KeyH: 'hide_stealth',
  Digit6: 'climb_tree',
  KeyC: 'climb_tree',
  Digit7: 'fly_glide',
  KeyG: 'fly_glide',
  Digit8: 'mate_court',
  KeyM: 'mate_court',
  Digit9: 'build_nest',
  KeyN: 'build_nest',
  Digit0: 'world_interact',
  KeyQ: 'world_interact',
  KeyR: 'drink_water',
  KeyT: 'alarm_call',
  KeyK: 'dodge_evade',
};

export class PlayHudController {
  private readonly sim: EcosystemSimulation;
  private readonly options: PlayHudOptions;
  private readonly playHud: HTMLElement;
  private readonly controlDock: HTMLElement;
  private readonly stageHint: HTMLElement;
  private readonly dotEl: HTMLElement;
  private readonly speciesEl: HTMLElement;
  private readonly cladeEl: HTMLElement;
  private readonly gripEl: HTMLElement;
  private readonly altitudeEl: HTMLElement;
  private readonly energyFillEl: HTMLElement;
  private readonly energyTextEl: HTMLElement;
  private readonly pauseMiniBtn: HTMLButtonElement;
  private readonly nextBtn: HTMLButtonElement;
  private readonly exitBtn: HTMLButtonElement;
  private readonly habitatButtons: HTMLButtonElement[];
  private readonly stageButtons: HTMLButtonElement[];
  private readonly speedMiniBtn: HTMLButtonElement;
  private readonly radarEl: HTMLElement;
  private readonly abilitiesBar: HTMLElement;
  private readonly huntAlertEl: HTMLElement;
  private readonly contextPromptEl: HTMLElement;
  private readonly feedbackEl: HTMLElement;

  private readonly keysDown = new Set<string>();
  private lastAbilitySignature = '';
  private lastControlledId: number | null = null;
  private uiElapsed = 0;

  constructor(sim: EcosystemSimulation, options: PlayHudOptions) {
    this.sim = sim;
    this.options = options;

    this.playHud = this.mustGet('play-hud');
    this.controlDock = this.mustGet('control-dock');
    this.stageHint = this.mustGet('stage-hint');
    this.dotEl = this.mustGet('play-color-dot');
    this.speciesEl = this.mustGet('play-species-name');
    this.cladeEl = this.mustGet('play-clade-badge');
    this.gripEl = this.mustGet('play-grip-badge');
    this.altitudeEl = this.mustGet('play-altitude-badge');
    this.energyFillEl = this.mustGet('play-energy-fill');
    this.energyTextEl = this.mustGet('play-energy-text');
    this.pauseMiniBtn = this.mustGet('btn-play-pause-mini') as HTMLButtonElement;
    this.nextBtn = this.mustGet('btn-play-next') as HTMLButtonElement;
    this.exitBtn = this.mustGet('btn-play-exit') as HTMLButtonElement;
    this.habitatButtons = [
      this.mustGet('btn-play-hab-land') as HTMLButtonElement,
      this.mustGet('btn-play-hab-water') as HTMLButtonElement,
      this.mustGet('btn-play-hab-air') as HTMLButtonElement,
      this.mustGet('btn-play-hab-amphibian') as HTMLButtonElement,
    ];
    this.stageButtons = [
      this.mustGet('btn-play-stage-1') as HTMLButtonElement,
      this.mustGet('btn-play-stage-2') as HTMLButtonElement,
      this.mustGet('btn-play-stage-3') as HTMLButtonElement,
      this.mustGet('btn-play-stage-4') as HTMLButtonElement,
      this.mustGet('btn-play-stage-5') as HTMLButtonElement,
      this.mustGet('btn-play-stage-6') as HTMLButtonElement,
      this.mustGet('btn-play-stage-7') as HTMLButtonElement,
      this.mustGet('btn-play-stage-8') as HTMLButtonElement,
    ];
    this.speedMiniBtn = this.mustGet('btn-play-speed') as HTMLButtonElement;
    this.radarEl = this.mustGet('play-radar-badge');
    this.abilitiesBar = this.mustGet('play-abilities-bar');
    this.huntAlertEl = this.mustGet('play-hunt-alert');
    this.contextPromptEl = this.mustGet('play-context-prompt');
    this.feedbackEl = this.mustGet('play-feedback-banner');

    this.pauseMiniBtn.addEventListener('click', () => {
      this.options.onTogglePause();
      this.syncPauseButton();
    });

    this.nextBtn.addEventListener('click', () => {
      const next = this.sim.playerController.cycleCreature(this.sim, true);
      this.options.onPossessionChanged?.(next);
      this.syncImmediately();
    });

    this.exitBtn.addEventListener('click', () => {
      this.exitPlayMode();
    });

    for (const btn of this.habitatButtons) {
      btn.addEventListener('click', () => {
        const hab = btn.dataset.habitat as PlayHabitat | undefined;
        if (hab) {
          const picked = this.sim.selectPlayHabitat(hab);
          this.options.onPossessionChanged?.(picked);
          this.syncImmediately();
        }
      });
    }

    for (const btn of this.stageButtons) {
      btn.addEventListener('click', () => {
        const raw = Number(btn.dataset.stage);
        if (raw >= 1 && raw <= 8) {
          const picked = this.sim.selectPlayStage(raw as EvolutionStage);
          this.options.onPossessionChanged?.(picked);
          this.syncImmediately();
        }
      });
    }

    this.speedMiniBtn.addEventListener('click', () => {
      this.sim.playerController.togglePlayTimeScale();
      this.syncImmediately();
    });

    window.addEventListener('keydown', (ev) => this.handleKeyDown(ev));
    window.addEventListener('keyup', (ev) => {
      this.keysDown.delete(ev.code);
    });
    window.addEventListener('blur', () => {
      this.keysDown.clear();
    });
  }

  private mustGet(id: string): HTMLElement {
    const el = document.getElementById(id);
    if (!el) throw new Error(`Fehlendes Play-HUD Element: #${id}`);
    return el;
  }

  enterPlayMode(preferredCreatureId?: number | null): Creature | null {
    const targetId = preferredCreatureId ?? this.options.getPreferredCreatureId();
    const controlled =
      targetId != null
        ? (this.sim.playerController.possess(this.sim, targetId) ??
          this.sim.playerController.cycleCreature(this.sim, false))
        : this.sim.playerController.cycleCreature(this.sim, false);

    this.options.onPossessionChanged?.(controlled);
    this.syncImmediately();
    return controlled;
  }

  exitPlayMode(): void {
    this.keysDown.clear();
    this.sim.playerController.release(this.sim);
    this.options.onPossessionChanged?.(null);
    this.syncImmediately();
  }

  isControlling(): boolean {
    return this.sim.playerController.controlledCreatureId !== null;
  }

  private isFormField(target: EventTarget | null): boolean {
    const el = target as HTMLElement | null;
    if (!el) return false;
    const tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  }

  private handleKeyDown(ev: KeyboardEvent): void {
    if (this.isFormField(ev.target)) return;

    this.keysDown.add(ev.code);

    if (ev.code === 'KeyP' && !ev.repeat) {
      ev.preventDefault();
      if (this.isControlling()) {
        this.exitPlayMode();
      } else {
        this.enterPlayMode();
      }
      return;
    }

    if (!this.isControlling()) return;

    if (ev.code === 'Tab') {
      ev.preventDefault();
      const next = this.sim.playerController.cycleCreature(this.sim, true);
      this.options.onPossessionChanged?.(next);
      this.syncImmediately();
      return;
    }

    if (ev.code === 'Escape') {
      ev.preventDefault();
      this.exitPlayMode();
      return;
    }

    if (ev.code === 'Space') {
      ev.preventDefault();
      return;
    }

    if (ev.repeat) return;

    const abilityId = HOTKEY_TO_ABILITY[ev.code];
    if (abilityId) {
      ev.preventDefault();
      this.sim.playerController.triggerAbility(this.sim, abilityId);
      this.syncImmediately();
    }
  }

  syncInputAndUi(realDt: number): void {
    const controlled = this.sim.playerController.getControlledCreature(this.sim);

    if (controlled) {
      const fwd =
        (this.keysDown.has('KeyW') || this.keysDown.has('ArrowUp') ? 1 : 0) -
        (this.keysDown.has('KeyS') || this.keysDown.has('ArrowDown') ? 1 : 0);
      const strafe =
        (this.keysDown.has('KeyD') || this.keysDown.has('ArrowRight') ? 1 : 0) -
        (this.keysDown.has('KeyA') || this.keysDown.has('ArrowLeft') ? 1 : 0);
      const vert =
        (this.keysDown.has('Space') ? 1 : 0) -
        (this.keysDown.has('KeyX') ? 1 : 0);

      this.sim.playerController.input.forward = fwd;
      this.sim.playerController.input.strafe = strafe;
      this.sim.playerController.input.vertical = vert;
      this.sim.playerController.input.sprintHeld =
        this.keysDown.has('ShiftLeft') || this.keysDown.has('ShiftRight');

      const orbitSpin = (this.keysDown.has('Comma') ? 1 : 0) - (this.keysDown.has('Period') ? 1 : 0);
      if (orbitSpin !== 0) {
        this.options.onOrbitYaw(orbitSpin * 1.9 * realDt);
      }
    } else {
      this.sim.playerController.input.forward = 0;
      this.sim.playerController.input.strafe = 0;
      this.sim.playerController.input.vertical = 0;
      this.sim.playerController.input.sprintHeld = false;
    }

    if (this.lastControlledId !== (controlled?.id ?? null)) {
      this.lastControlledId = controlled?.id ?? null;
      this.options.onPossessionChanged?.(controlled);
      this.syncImmediately();
      return;
    }

    this.uiElapsed += realDt;
    if (this.uiElapsed >= 0.08) {
      this.uiElapsed = 0;
      this.renderHud(controlled);
    }
  }

  syncImmediately(): void {
    const controlled = this.sim.playerController.getControlledCreature(this.sim);
    this.lastControlledId = controlled?.id ?? null;
    this.uiElapsed = 0;
    this.renderHud(controlled);
  }

  private syncPauseButton(): void {
    const paused = this.options.isPaused();
    this.pauseMiniBtn.textContent = paused ? '▶ Weiter' : '❚❚ Pause';
    this.pauseMiniBtn.classList.toggle('paused', paused);
  }

  private renderHud(controlled: Creature | null): void {
    if (!controlled || !controlled.alive) {
      this.playHud.classList.add('hidden');
      this.controlDock.classList.remove('hidden');
      this.stageHint.textContent =
        'Rechts-Ziehen: Kamera · Rad: Zoom · Klick: Tier/Welt-Aktion · P: Selbst spielen';
      return;
    }

    this.playHud.classList.remove('hidden');
    this.controlDock.classList.add('hidden');
    this.stageHint.textContent =
      'WASD: Bewegen · Leertaste/X: Hoch/Runter · J: Jagen · K: Kontern · M: Paaren (Kind spielen) · Q: Welt · Tab/Esc';

    const sp = this.sim.speciesTracker.getSpecies(controlled.speciesId);
    const primary = speciesPrimaryColor(controlled.speciesStyle, 0.96, 8);
    const accent = speciesAccentColor(controlled.speciesStyle, 0.96);
    this.dotEl.style.background = `linear-gradient(135deg, ${primary} 52%, ${accent} 52%)`;
    this.speciesEl.textContent = `${controlled.speciesStyle.emblem} ${sp?.name ?? `Spezies #${controlled.speciesId}`}`;
    this.cladeEl.textContent = bodyPlanLabel(controlled.bodyPlan);

    const grip = getCreatureGripMode(controlled);
    this.gripEl.textContent = controlled.carriedItem
      ? `${grip.shortLabel}: ${foodKindLabel(controlled.carriedItem.kind)}`
      : `Organ: ${grip.label}`;
    this.gripEl.title = grip.description;

    if (controlled.shelteredInId !== null) {
      this.altitudeEl.textContent = '🪨 In Höhle';
    } else if (controlled.climbingTreeId !== null) {
      this.altitudeEl.textContent = `Baumkrone (${Math.round(controlled.z)}m)`;
    } else if (controlled.evadeTimer > 0) {
      this.altitudeEl.textContent = '🛡 Ausweichen';
    } else if (controlled.isHiding) {
      this.altitudeEl.textContent = 'Getarnt';
    } else if (controlled.z > 3) {
      this.altitudeEl.textContent = `Flug ${Math.round(controlled.z)}m`;
    } else if (this.sim.worldMap.isWaterBiome(controlled.biome)) {
      this.altitudeEl.textContent = 'Im Wasser';
    } else {
      this.altitudeEl.textContent = 'Am Boden';
    }

    const energyPct = clamp((controlled.energy / Math.max(1, controlled.traits.maxEnergy)) * 100, 0, 100);
    this.energyFillEl.style.width = `${energyPct.toFixed(1)}%`;
    this.energyTextEl.textContent = `${Math.round(controlled.energy)} / ${Math.round(controlled.traits.maxEnergy)}`;
    this.syncPauseButton();

    const curHab = getCreatureHabitat(controlled);
    for (const btn of this.habitatButtons) {
      btn.classList.toggle('active', btn.dataset.habitat === curHab);
    }

    const curStage = getCreatureEvolutionStage(controlled);
    for (const btn of this.stageButtons) {
      btn.classList.toggle('active', Number(btn.dataset.stage) === curStage);
    }

    const playScale = this.sim.playerController.playTimeScale;
    const speedStr = playScale === 0.25 ? '0.25×' : playScale === 0.5 ? '0.5×' : '1.0×';
    this.speedMiniBtn.textContent = `⏱ ${speedStr}`;
    this.speedMiniBtn.classList.toggle('active', playScale < 1.0);

    let preyNear = 0;
    let predNear = 0;
    for (let i = 0; i < this.sim.creatures.length; i++) {
      const other = this.sim.creatures[i];
      if (!other.alive || other.id === controlled.id) continue;
      if (Math.abs(other.x - controlled.x) > 260 || Math.abs(other.y - controlled.y) > 260) continue;
      const rel = this.sim.classifyCreatureRelationForPlayer(controlled, other);
      if (rel.relation === 'prey') preyNear++;
      else if (rel.relation === 'predator') predNear++;
    }
    this.radarEl.textContent = `🎯 ${preyNear} Beute · ⚠ ${predNear} Jäger`;

    const alert = this.sim.getPlayerThreatAlert(controlled);
    this.huntAlertEl.classList.remove('is-danger', 'is-warn', 'is-evade', 'hidden');
    if (alert.level === 'safe') {
      this.huntAlertEl.classList.add('hidden');
    } else {
      this.huntAlertEl.textContent = alert.text;
      this.huntAlertEl.classList.add(`is-${alert.level}`);
    }

    const prompt = this.sim.getPlayerContextPrompt(controlled);
    if (prompt) {
      this.contextPromptEl.textContent = prompt.text;
      this.contextPromptEl.classList.remove('hidden');
    } else {
      this.contextPromptEl.classList.add('hidden');
    }

    const fb = this.sim.playerController.lastFeedback;
    if (fb) {
      this.feedbackEl.textContent = fb.text;
      this.feedbackEl.style.color = fb.color;
      this.feedbackEl.classList.remove('hidden');
    } else {
      this.feedbackEl.classList.add('hidden');
    }

    const statuses = this.sim.playerController.getAbilitiesForUi(this.sim);
    this.renderAbilities(statuses);
  }

  private renderAbilities(statuses: AbilityUiStatus[]): void {
    const sig = statuses
      .map(
        (s) =>
          `${s.def.id}:${s.unlocked ? 1 : 0}:${s.active ? 1 : 0}:${s.canUse ? 1 : 0}:${s.cooldownRemaining.toFixed(1)}`,
      )
      .join('|');
    if (sig === this.lastAbilitySignature) return;
    this.lastAbilitySignature = sig;

    this.abilitiesBar.innerHTML = '';
    for (const st of statuses) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ability-btn';
      btn.dataset.abilityId = st.def.id;
      if (!st.unlocked) {
        btn.classList.add('is-locked');
        btn.title = `${st.def.name} — ${st.def.unlockHint}`;
      } else {
        btn.classList.add('is-unlocked');
        if (st.active) btn.classList.add('is-active');
        if (!st.canUse || st.cooldownRemaining > 0) btn.classList.add('is-unavailable');
        btn.title = st.reason ? `${st.def.name}: ${st.reason}` : `${st.def.name} (${st.def.hotkey})`;
      }

      const keySpan = document.createElement('span');
      keySpan.className = 'ability-key';
      keySpan.textContent = st.def.hotkey.split('/')[0].trim();

      const iconSpan = document.createElement('span');
      iconSpan.className = 'ability-icon';
      iconSpan.textContent = st.def.icon;

      const labelSpan = document.createElement('span');
      labelSpan.className = 'ability-label';
      labelSpan.textContent = st.def.shortLabel;

      btn.append(keySpan, iconSpan, labelSpan);

      if (st.cooldownRemaining > 0.05) {
        const cd = document.createElement('span');
        cd.className = 'ability-cd';
        cd.textContent = `${st.cooldownRemaining.toFixed(0)}s`;
        btn.appendChild(cd);
      }

      btn.addEventListener('click', () => {
        this.sim.playerController.triggerAbility(this.sim, st.def.id);
        this.syncImmediately();
      });

      this.abilitiesBar.appendChild(btn);
    }
  }
}
