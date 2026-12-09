import {
  type AbilityResult,
  type AbilityUiStatus,
  evaluateCreatureAbilities,
  getAbilityById,
  getCreatureGripMode,
} from './abilities.ts';
import type { EcosystemSimulation } from './ecosystem.ts';
import { treeCanopyHeight } from './height3d.ts';
import type { Creature } from './types.ts';

export interface PlayerInputState {
  forward: number;
  strafe: number;
  vertical: number;
  sprintHeld: boolean;
  cameraYaw: number;
}

export interface PlayerFeedbackItem {
  text: string;
  color: string;
  remainingSec: number;
}

export class PlayerController {
  controlledCreatureId: number | null = null;
  playTimeScale: 0.25 | 0.5 | 1.0 = 0.25;
  input: PlayerInputState = {
    forward: 0,
    strafe: 0,
    vertical: 0,
    sprintHeld: false,
    cameraYaw: 0,
  };
  cooldowns = new Map<string, number>();
  lastFeedback: PlayerFeedbackItem | null = null;

  reset(): void {
    this.controlledCreatureId = null;
    this.playTimeScale = 0.25;
    this.input = {
      forward: 0,
      strafe: 0,
      vertical: 0,
      sprintHeld: false,
      cameraYaw: 0,
    };
    this.cooldowns.clear();
    this.lastFeedback = null;
  }

  togglePlayTimeScale(): 0.25 | 0.5 | 1.0 {
    this.playTimeScale =
      this.playTimeScale === 0.25 ? 0.5 : this.playTimeScale === 0.5 ? 1.0 : 0.25;
    const label =
      this.playTimeScale === 0.25
        ? 'Spieltempo: 0.25× (Sehr ruhig & reaktionsstark)'
        : this.playTimeScale === 0.5
          ? 'Spieltempo: 0.5× (Entspannt & taktisch)'
          : 'Spieltempo: 1.0× (Echtzeit)';
    this.pushFeedback(label, '#38bdf8');
    return this.playTimeScale;
  }

  pushNotice(text: string, color = '#2dd4bf'): void {
    this.pushFeedback(text, color);
  }

  getControlledCreature(sim: EcosystemSimulation): Creature | null {
    if (this.controlledCreatureId === null) return null;
    const c = sim.getCreatureById(this.controlledCreatureId);
    if (!c || !c.alive) return null;
    return c;
  }

  possess(sim: EcosystemSimulation, creatureId: number): Creature | null {
    const prev = this.getControlledCreature(sim);
    if (prev && prev.id !== creatureId) {
      prev.isPlayerControlled = false;
    }

    const next = sim.getCreatureById(creatureId);
    if (!next || !next.alive) {
      this.controlledCreatureId = null;
      return null;
    }

    if (!prev) {
      this.playTimeScale = 0.25;
    }

    next.isPlayerControlled = true;
    next.isHibernating = false;
    this.controlledCreatureId = next.id;
    this.cooldowns.clear();
    const grip = getCreatureGripMode(next);
    this.pushFeedback(`Steuere jetzt Artgenosse (${grip.label})`, '#2dd4bf');
    return next;
  }

  release(sim: EcosystemSimulation): void {
    const cur = this.getControlledCreature(sim);
    if (cur) {
      cur.isPlayerControlled = false;
      cur.isHiding = false;
      cur.shelteredInId = null;
    }
    this.controlledCreatureId = null;
    this.input.forward = 0;
    this.input.strafe = 0;
    this.input.vertical = 0;
    this.input.sprintHeld = false;
    this.pushFeedback('Freie Beobachter-Kamera aktiv', '#94a3b8');
  }

  cycleCreature(sim: EcosystemSimulation, preferDifferentSpecies = true): Creature | null {
    const alive = sim.creatures.filter((c) => c.alive);
    if (alive.length === 0) return null;

    const current = this.getControlledCreature(sim);
    // Prefer larger/more evolved creatures first so the user gets rich abilities quickly
    const ranked = alive.slice().sort((a, b) => {
      const scoreA = a.traits.activeFeatures.length * 10 + a.traits.radius;
      const scoreB = b.traits.activeFeatures.length * 10 + b.traits.radius;
      return scoreB - scoreA;
    });

    if (!current) {
      return this.possess(sim, ranked[0].id);
    }

    if (preferDifferentSpecies) {
      const diffSpecies = ranked.find((c) => c.id !== current.id && c.speciesId !== current.speciesId);
      if (diffSpecies) return this.possess(sim, diffSpecies.id);
    }

    const idx = ranked.findIndex((c) => c.id === current.id);
    const next = ranked[(idx + 1) % ranked.length];
    return this.possess(sim, next.id);
  }

  triggerAbility(sim: EcosystemSimulation, abilityId: string): AbilityResult {
    const creature = this.getControlledCreature(sim);
    if (!creature) {
      return { ok: false, message: 'Keine Kreatur aktiv übernommen.' };
    }
    const def = getAbilityById(abilityId);
    if (!def) {
      return { ok: false, message: `Unbekannte Fähigkeit: ${abilityId}` };
    }
    if (!def.isUnlocked(creature)) {
      this.pushFeedback(`Gesperrt: ${def.unlockHint}`, '#facc15');
      return { ok: false, message: def.unlockHint };
    }
    const cd = this.cooldowns.get(def.id) ?? 0;
    if (cd > 0) {
      return { ok: false, message: `${def.shortLabel} noch ${cd.toFixed(1)}s abklingend` };
    }

    const ctx = { sim, creature, cameraYaw: this.input.cameraYaw };
    const check = def.canExecute(ctx);
    if (!check.ok) {
      const msg = check.reason ?? `${def.shortLabel} gerade nicht möglich.`;
      this.pushFeedback(msg, '#facc15');
      return { ok: false, message: msg };
    }

    if (def.energyCost > 0 && creature.energy <= def.energyCost) {
      this.pushFeedback('Zu wenig Energie!', '#f87171');
      return { ok: false, message: 'Zu wenig Energie!' };
    }

    const res = def.execute(ctx);
    if (res.ok) {
      if (def.energyCost > 0) {
        creature.energy = Math.max(1, creature.energy - def.energyCost);
      }
      if (def.cooldownSec > 0) {
        this.cooldowns.set(def.id, def.cooldownSec);
      }
    }
    this.pushFeedback(res.message, res.color ?? (res.ok ? '#2dd4bf' : '#facc15'));
    return res;
  }

  getAbilitiesForUi(sim: EcosystemSimulation): AbilityUiStatus[] {
    const creature = this.getControlledCreature(sim);
    if (!creature) return [];
    return evaluateCreatureAbilities(
      { sim, creature, cameraYaw: this.input.cameraYaw },
      this.cooldowns,
    );
  }

  tickTimers(sim: EcosystemSimulation, dt: number): void {
    for (const [id, rem] of this.cooldowns.entries()) {
      const next = rem - dt;
      if (next <= 0) this.cooldowns.delete(id);
      else this.cooldowns.set(id, next);
    }

    if (this.lastFeedback) {
      this.lastFeedback.remainingSec -= dt;
      if (this.lastFeedback.remainingSec <= 0) {
        this.lastFeedback = null;
      }
    }

    if (this.controlledCreatureId !== null) {
      const c = sim.getCreatureById(this.controlledCreatureId);
      if (!c || !c.alive) {
        // Auto-transfer to same-species survivor if possible, otherwise release cleanly
        const kin = sim.creatures.find((k) => k.alive && (k.parentId === this.controlledCreatureId || k.speciesId === c?.speciesId));
        if (kin) {
          this.possess(sim, kin.id);
          this.pushFeedback('Kreatur gestorben — Übernahme eines Artgenossen!', '#fb923c');
        } else {
          this.controlledCreatureId = null;
          this.pushFeedback('Gesteuerte Kreatur verstorben — Kamera frei.', '#f87171');
        }
      }
    }
  }

  stepControlledCreature(sim: EcosystemSimulation, c: Creature, dt: number): void {
    const forwardAxis = this.input.forward;
    const strafeAxis = this.input.strafe;
    const hasMoveInput = Math.abs(forwardAxis) > 0.05 || Math.abs(strafeAxis) > 0.05;

    // Sprint activation if holding Shift & unlocked
    if (this.input.sprintHeld && hasMoveInput && c.sprintCooldown <= 0) {
      const dashDef = getAbilityById('sprint_dash');
      if (dashDef && dashDef.isUnlocked(c)) {
        c.sprintTimer = 1.4;
        c.sprintCooldown = 5.5;
        this.cooldowns.set('sprint_dash', 5.5);
      }
    }

    // World XZ movement derived from cameraYaw (Camera looks along [-sin(yaw), -cos(yaw)] in XZ)
    const sinY = Math.sin(this.input.cameraYaw);
    const cosY = Math.cos(this.input.cameraYaw);
    // screen-forward: (-sinY, -cosY), screen-right: (cosY, -sinY)
    let moveX = -sinY * forwardAxis + cosY * strafeAxis;
    let moveY = -cosY * forwardAxis - sinY * strafeAxis;
    const mag = Math.hypot(moveX, moveY);
    if (mag > 1) {
      moveX /= mag;
      moveY /= mag;
    }

    if (c.isHiding && (c.sprintTimer > 0 || mag > 0.72)) {
      c.isHiding = false;
    }

    const canFly =
      c.bodyPlan === 'flier' ||
      c.traits.activeFeatures.includes('wings_gliding') ||
      (c.bodyPlan === 'insect' && c.genome.wings >= 0.34);
    const currentIsWater = sim.worldMap.isWaterBiome(c.biome);

    // Handle tree climbing vertical mechanics
    if (c.climbingTreeId !== null) {
      const tree = sim.floraSystem.plants.find((p) => p.id === c.climbingTreeId && p.kind === 'tree');
      if (!tree) {
        c.climbingTreeId = null;
      } else {
        const canopyY = treeCanopyHeight(tree);
        if (Math.abs(this.input.vertical) > 0.05) {
          c.z = Math.max(0, Math.min(canopyY + 3, c.z + this.input.vertical * 18 * dt));
          if (c.z <= 0.5 && this.input.vertical < 0) {
            c.climbingTreeId = null;
            c.z = 0;
          }
        } else {
          c.z += (canopyY - c.z) * Math.min(1, dt * 6);
        }

        // Walking horizontally off the tree brings creature down cleanly
        if (mag > 0.35) {
          c.x += moveX * c.traits.maxSpeed * 0.45 * dt;
          c.y += moveY * c.traits.maxSpeed * 0.45 * dt;
          c.heading = Math.atan2(moveY, moveX);
          if (Math.hypot(c.x - tree.x, c.y - tree.y) > 22) {
            c.climbingTreeId = null;
          }
        } else {
          c.vx = 0;
          c.vy = 0;
        }
        c.behavior = c.climbingTreeId !== null ? 'climbing' : 'wandering';
        c.brain.lastThought = c.climbingTreeId !== null ? 'Klettert im Baum (Spieler)' : 'Am Boden (Spieler)';
        return;
      }
    }

    // Apply horizontal locomotion respecting physical biome & terrain rules
    const sneakScale = c.isHiding ? 0.38 : 1.0;
    const speedScale = (hasMoveInput ? Math.min(1, mag) : 0) * sneakScale;
    sim.clampAndMovePlayer(c, moveX, moveY, speedScale, dt);

    if (c.shelteredInId !== null) {
      const shelter = sim.worldObjects.objects.find((o) => o.id === c.shelteredInId);
      if (!shelter || Math.hypot(c.x - shelter.x, c.y - shelter.y) > shelter.radius + 14) {
        c.shelteredInId = null;
      }
    }

    // 3D vertical physics (flying, diving, or jumping)
    if (canFly && (c.z > 0.8 || this.input.vertical > 0.1)) {
      if (Math.abs(this.input.vertical) > 0.05) {
        c.vz = this.input.vertical * 32;
      } else {
        c.vz += (-2.2 - c.vz) * Math.min(1, dt * 3); // gentle thermal glide
      }
      c.z = Math.max(0, Math.min(62, c.z + c.vz * dt));
      if (c.z <= 0.25 && this.input.vertical <= 0) {
        c.z = 0;
        c.vz = 0;
      }
    } else if (c.traits.canSwim && currentIsWater) {
      if (Math.abs(this.input.vertical) > 0.05) {
        c.z = Math.max(-14, Math.min(-0.6, c.z + this.input.vertical * 14 * dt));
      } else {
        const targetDepth = c.bodyPlan === 'microbe' ? -3.2 : c.bodyPlan === 'fish' ? -5.0 : -1.2;
        c.z += (targetDepth - c.z) * Math.min(1, dt * 2.5);
      }
      c.vz = 0;
    } else {
      // Ground jump physics on terrain
      if (c.z <= 0.05 && this.input.vertical > 0.1 && c.bodyPlan !== 'microbe' && c.bodyPlan !== 'fish') {
        c.vz = 26;
        c.isHiding = false;
      }
      c.vz -= 68 * dt;
      c.z += c.vz * dt;
      if (c.z <= 0) {
        c.z = 0;
        c.vz = 0;
      }
    }

    if (c.isHiding) {
      c.behavior = 'hiding';
      c.brain.lastThought = 'Versteckt (Spieler)';
    } else if (c.z > 4) {
      c.behavior = 'wandering';
      c.brain.lastThought = `Fliegt (${Math.round(c.z)}m · Spieler)`;
    } else {
      c.behavior = hasMoveInput ? 'foraging' : 'wandering';
      c.brain.lastThought = hasMoveInput ? 'Erkundet (Spieler)' : 'Beobachtet (Spieler)';
    }
  }

  private pushFeedback(text: string, color: string): void {
    this.lastFeedback = {
      text,
      color,
      remainingSec: 2.8,
    };
  }
}
