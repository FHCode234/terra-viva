import type { EcosystemSimulation } from '../simulation/ecosystem.ts';
import type { Creature, FoodParticle, SimEvent } from '../simulation/types.ts';
import { clamp, creatureHue, foodColor, speciesAccentColor, speciesPrimaryColor } from './colorUtils.ts';
import { CreatureRenderer } from './creatureRenderer.ts';
import { FloraRenderer } from './floraRenderer.ts';
import { GlowCache } from './glowCache.ts';
import { TerrainRenderer } from './terrainRenderer.ts';

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

interface RippleRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
  maxLife: number;
  color: string;
}

interface TrailNode {
  x: number;
  y: number;
  age: number;
}

export class CanvasRenderer {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly glowCache: GlowCache;
  private readonly terrainRenderer: TerrainRenderer;
  private readonly floraRenderer: FloraRenderer;
  private readonly creatureRenderer: CreatureRenderer;

  private width = 1280;
  private height = 720;
  private dpr = 1;
  private elapsedSec = 0;
  private trailSampleTimer = 0;

  private readonly trails = new Map<number, TrailNode[]>();
  private particles: BurstParticle[] = [];
  private ripples: RippleRing[] = [];

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) {
      throw new Error('Canvas 2D context could not be created');
    }
    this.ctx = ctx;
    this.glowCache = new GlowCache();
    this.terrainRenderer = new TerrainRenderer();
    this.floraRenderer = new FloraRenderer();
    this.creatureRenderer = new CreatureRenderer(this.glowCache);
  }

  resize(width: number, height: number, dpr: number): void {
    this.width = Math.max(300, Math.round(width));
    this.height = Math.max(240, Math.round(height));
    this.dpr = clamp(dpr, 1, 2);

    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
  }

  resetVisualState(): void {
    this.trails.clear();
    this.particles.length = 0;
    this.ripples.length = 0;
  }

  ingestEvents(events: readonly SimEvent[]): void {
    for (const ev of events) {
      if (ev.type === 'birth' || ev.type === 'hatch') {
        const hue = Math.round(creatureHue(ev.diet, ev.hueShift));
        this.ripples.push({
          x: ev.x,
          y: ev.y,
          radius: ev.radius * 0.8,
          maxRadius: ev.radius * (ev.type === 'hatch' ? 3.8 : 3.1),
          life: 0,
          maxLife: 0.62,
          color: ev.type === 'hatch' ? 'rgba(250, 204, 21, 0.68)' : `hsla(${hue}, 88%, 70%, 0.55)`,
        });
      } else if (ev.type === 'predation') {
        const hue = Math.round(creatureHue(ev.preyDiet, ev.preyHueShift));
        for (let i = 0; i < 6; i++) {
          const ang = (i / 6) * Math.PI * 2 + Math.random() * 0.6;
          const spd = 22 + Math.random() * 38;
          this.particles.push({
            x: ev.x,
            y: ev.y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            life: 0,
            maxLife: 0.45 + Math.random() * 0.2,
            color: i % 2 === 0 ? '#fb7185' : `hsl(${hue} 85% 65%)`,
            size: 1.6 + Math.random() * 1.4,
          });
        }
      } else if (ev.type === 'courtship') {
        this.ripples.push({
          x: ev.x,
          y: ev.y,
          radius: 4,
          maxRadius: 28,
          life: 0,
          maxLife: 0.65,
          color: 'rgba(244, 114, 182, 0.55)',
        });
      } else if (ev.type === 'nest_built') {
        this.ripples.push({
          x: ev.x,
          y: ev.y,
          radius: 5,
          maxRadius: 24,
          life: 0,
          maxLife: 0.6,
          color: 'rgba(251, 191, 36, 0.5)',
        });
      } else if (ev.type === 'drink') {
        this.ripples.push({
          x: ev.x,
          y: ev.y,
          radius: 3,
          maxRadius: 20,
          life: 0,
          maxLife: 0.5,
          color: 'rgba(56, 189, 248, 0.45)',
        });
      } else if (ev.type === 'plant_sprout') {
        this.ripples.push({
          x: ev.x,
          y: ev.y,
          radius: 3,
          maxRadius: 18,
          life: 0,
          maxLife: 0.55,
          color: 'rgba(74, 222, 128, 0.48)',
        });
      } else if (ev.type === 'scatter') {
        this.ripples.push({
          x: ev.x,
          y: ev.y,
          radius: 4,
          maxRadius: 34,
          life: 0,
          maxLife: 0.5,
          color: ev.kind === 'plankton' ? 'rgba(56, 189, 248, 0.55)' : 'rgba(132, 225, 92, 0.55)',
        });
      } else if (ev.type === 'speciation') {
        this.ripples.push({
          x: ev.x,
          y: ev.y,
          radius: 5,
          maxRadius: 48,
          life: 0,
          maxLife: 0.9,
          color: 'rgba(250, 204, 21, 0.68)',
        });
      } else if (ev.type === 'world_event') {
        this.ripples.push({
          x: ev.x,
          y: ev.y,
          radius: 8,
          maxRadius: 96,
          life: 0,
          maxLife: 1.25,
          color: 'rgba(251, 146, 60, 0.62)',
        });
      } else if (ev.type === 'alarm_call') {
        this.ripples.push({
          x: ev.x,
          y: ev.y,
          radius: 10,
          maxRadius: 118,
          life: 0,
          maxLife: 0.95,
          color: 'rgba(250, 204, 21, 0.72)',
        });
        this.ripples.push({
          x: ev.x,
          y: ev.y,
          radius: 4,
          maxRadius: 72,
          life: 0,
          maxLife: 0.7,
          color: 'rgba(248, 113, 113, 0.58)',
        });
      }
    }
  }

  render(
    sim: EcosystemSimulation,
    simDt: number,
    realDt: number,
    selectedCreatureId: number | null,
    selectedSpeciesId: number | null,
    showVision: boolean,
    showSpeciesLabels: boolean,
  ): void {
    const dt = Math.min(0.05, Math.max(0.001, realDt));
    this.elapsedSec += dt;

    const ctx = this.ctx;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    // 1. Mini-Earth 11-biome seasonal terrain + live soil fertility overlay
    this.terrainRenderer.ensureBuilt(sim.worldMap, this.width, this.height);
    this.terrainRenderer.updateFertilityOverlay(sim.worldMap, dt);
    this.terrainRenderer.drawTerrain(ctx, this.width, this.height, sim.seasonController.state);

    // 2. Inland freshwater watering holes & oases
    this.floraRenderer.drawWateringHoles(
      ctx,
      sim.worldMap.wateringHoles,
      sim.seasonController.state,
      this.elapsedSec,
    );

    // 3. Subtle nutrient cluster ambient glow
    for (let i = 0; i < sim.clusters.length; i++) {
      const cl = sim.clusters[i];
      if (cl.habitat === 'water') {
        const gs = cl.radius * 1.45;
        ctx.save();
        ctx.globalAlpha = 0.14;
        ctx.drawImage(this.glowCache.clusterGlow, cl.x - gs * 0.5, cl.y - gs * 0.5, gs, gs);
        ctx.restore();
      }
    }

    // 3. Pheromones, dung enrichment halos, ground flora, ground nests/eggs & food pools
    if (sim.pheromones.length > 0) {
      for (let i = 0; i < sim.pheromones.length; i++) {
        const p = sim.pheromones[i];
        const fade = clamp(1 - p.age / Math.max(0.1, p.maxAge), 0, 1);
        ctx.fillStyle = `hsla(${Math.round(p.hue)}, 88%, 68%, ${(fade * 0.28).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.8 + fade * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    this.floraRenderer.drawDungs(ctx, sim.floraSystem.dungs);
    this.floraRenderer.drawGroundPlants(ctx, sim.floraSystem.plants, sim.seasonController.state, this.elapsedSec);
    this.floraRenderer.drawNestsAndEggs(
      ctx,
      sim.reproductionSystem.nests,
      sim.reproductionSystem.eggs,
      'ground',
      this.elapsedSec,
    );
    this.drawFoods(ctx, sim.foods);

    // 4. Ink defense clouds (aquatic octopi/fish)
    if (sim.inkClouds.length > 0) {
      for (let i = 0; i < sim.inkClouds.length; i++) {
        const ic = sim.inkClouds[i];
        const p = clamp(ic.age / Math.max(0.1, ic.maxAge), 0, 1);
        const alpha = (1 - p) * 0.52;
        const r = ic.radius * (0.75 + p * 0.65);
        const grad = ctx.createRadialGradient(ic.x, ic.y, r * 0.1, ic.x, ic.y, r);
        grad.addColorStop(0, `rgba(12, 18, 36, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.6, `rgba(30, 41, 68, ${(alpha * 0.68).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ic.x, ic.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 5. Swimming & terrestrial creatures below tree canopies
    this.updateTrails(sim.creatures, simDt, dt);
    this.drawCreatureTrails(ctx, sim.creatures);

    const fliers: Creature[] = [];
    for (let i = 0; i < sim.creatures.length; i++) {
      const c = sim.creatures[i];
      if (!c.alive) continue;
      if (c.bodyPlan === 'flier') {
        fliers.push(c);
        continue;
      }
      this.creatureRenderer.drawCreature(
        ctx,
        c,
        c.id === selectedCreatureId,
        selectedSpeciesId !== null && c.speciesId === selectedSpeciesId,
        showVision,
        this.elapsedSec,
      );
    }

    // 6. Mature living tree canopies + canopy nests & eggs above ground animals
    this.floraRenderer.drawTreeCanopies(ctx, sim.floraSystem.plants, sim.seasonController.state, this.elapsedSec);
    this.floraRenderer.drawNestsAndEggs(
      ctx,
      sim.reproductionSystem.nests,
      sim.reproductionSystem.eggs,
      'canopy',
      this.elapsedSec,
    );

    // 7. Birds/gliders fly above trees and canopies
    for (let i = 0; i < fliers.length; i++) {
      const c = fliers[i];
      this.creatureRenderer.drawCreature(
        ctx,
        c,
        c.id === selectedCreatureId,
        selectedSpeciesId !== null && c.speciesId === selectedSpeciesId,
        showVision,
        this.elapsedSec,
      );
    }

    // 8. Selected creature's mental memory map (remembered food/water/danger locations)
    if (selectedCreatureId !== null) {
      const selected = sim.getCreatureById(selectedCreatureId);
      if (selected && selected.alive) {
        this.drawMemoryBeacons(ctx, selected);
      }
    }

    // 9. Optional non-overlapping species tags on canvas
    if (showSpeciesLabels) {
      this.drawSpeciesLabels(ctx, sim, selectedSpeciesId);
    }

    // 10. Dynamic atmospheric weather & world events
    this.terrainRenderer.updateAndDrawWeather(
      ctx,
      this.width,
      this.height,
      dt,
      sim.seasonController.state,
      sim.eventController.activeEvent,
    );

    // 11. Birth/predation/scatter/hatch/alarm particles & ripples
    this.updateAndDrawEffects(ctx, dt);
  }

  private drawFoods(ctx: CanvasRenderingContext2D, foods: readonly FoodParticle[]): void {
    for (let i = 0; i < foods.length; i++) {
      const f = foods[i];
      const pulse = 0.88 + 0.16 * Math.sin(this.elapsedSec * 3.1 + f.pulseOffset);
      const r = f.radius * pulse;
      const palette = foodColor(f.kind);

      if (f.kind === 'plankton') {
        const gs = r * 3.1;
        ctx.save();
        ctx.globalAlpha = 0.28;
        ctx.drawImage(this.glowCache.planktonGlow, f.x - gs * 0.5, f.y - gs * 0.5, gs, gs);
        ctx.restore();

        ctx.fillStyle = palette.fill;
        ctx.beginPath();
        ctx.arc(f.x, f.y, r * 0.72, 0, Math.PI * 2);
        ctx.fill();
      } else if (f.kind === 'kelp') {
        // Swaying emerald seagrass fronds
        const sway = Math.sin(this.elapsedSec * 2.2 + f.pulseOffset) * 2.2;
        ctx.strokeStyle = palette.fill;
        ctx.lineWidth = Math.max(1.4, r * 0.48);
        ctx.lineCap = 'round';
        for (let b = -1; b <= 1; b++) {
          ctx.beginPath();
          ctx.moveTo(f.x + b * r * 0.65, f.y + r * 0.8);
          ctx.quadraticCurveTo(
            f.x + b * r * 0.85 + sway * 0.5,
            f.y,
            f.x + b * r * 0.55 + sway,
            f.y - r * 1.45,
          );
          ctx.stroke();
        }
      } else if (f.kind === 'nectar') {
        // Bright golden blossom floret for insects & fliers
        ctx.fillStyle = palette.glow;
        ctx.beginPath();
        ctx.arc(f.x, f.y, r * 1.75, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = palette.fill;
        for (let p = 0; p < 4; p++) {
          const ang = f.pulseOffset + (p * Math.PI) / 2;
          ctx.beginPath();
          ctx.arc(
            f.x + Math.cos(ang) * r * 0.62,
            f.y + Math.sin(ang) * r * 0.62,
            r * 0.45,
            0,
            Math.PI * 2,
          );
          ctx.fill();
        }
        ctx.fillStyle = '#fffbeb';
        ctx.beginPath();
        ctx.arc(f.x, f.y, r * 0.36, 0, Math.PI * 2);
        ctx.fill();
      } else if (f.kind === 'fruit') {
        // Rich clustered fruit/berries with leaf accent for larger land herbivores
        ctx.fillStyle = 'rgba(12, 18, 10, 0.36)';
        ctx.beginPath();
        ctx.arc(f.x + 1.1, f.y + 1.2, r * 1.05, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = palette.fill;
        ctx.beginPath();
        ctx.arc(f.x - r * 0.25, f.y + r * 0.14, r * 0.66, 0, Math.PI * 2);
        ctx.arc(f.x + r * 0.32, f.y + r * 0.1, r * 0.6, 0, Math.PI * 2);
        ctx.arc(f.x + r * 0.04, f.y - r * 0.32, r * 0.64, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fed7aa';
        ctx.beginPath();
        ctx.arc(f.x - r * 0.14, f.y - r * 0.25, r * 0.22, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#4ade80';
        ctx.beginPath();
        ctx.ellipse(f.x + r * 0.18, f.y - r * 0.72, r * 0.36, r * 0.18, -0.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (f.kind === 'carrion') {
        // Larger meat carcass with subtle bone highlights for carnivores
        ctx.fillStyle = 'rgba(10, 8, 12, 0.42)';
        ctx.beginPath();
        ctx.ellipse(f.x + 1.2, f.y + 1.4, r * 1.25, r * 0.88, f.pulseOffset, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = palette.fill;
        ctx.beginPath();
        ctx.ellipse(f.x, f.y, r * 1.15, r * 0.78, f.pulseOffset, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(241, 245, 249, 0.76)';
        ctx.lineWidth = Math.max(1.0, r * 0.24);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(f.x - r * 0.48, f.y - r * 0.22);
        ctx.lineTo(f.x + r * 0.48, f.y + r * 0.22);
        ctx.stroke();
      } else if (f.kind === 'flora') {
        // Clustered leafy greens / herb tuft
        ctx.fillStyle = 'rgba(20, 65, 32, 0.45)';
        ctx.beginPath();
        ctx.arc(f.x + 0.8, f.y + 1.0, r * 1.15, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = palette.fill;
        ctx.beginPath();
        ctx.arc(f.x - r * 0.42, f.y + r * 0.15, r * 0.68, 0, Math.PI * 2);
        ctx.arc(f.x + r * 0.42, f.y + r * 0.15, r * 0.68, 0, Math.PI * 2);
        ctx.arc(f.x, f.y - r * 0.38, r * 0.72, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Detritus amber particle
        ctx.fillStyle = palette.fill;
        ctx.beginPath();
        ctx.arc(f.x, f.y, r * 0.82, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  private updateTrails(creatures: readonly Creature[], simDt: number, realDt: number): void {
    this.trailSampleTimer += Math.max(simDt, realDt * 0.5);
    const shouldSample = this.trailSampleTimer >= 0.04;
    if (shouldSample) this.trailSampleTimer = 0;

    const aliveIds = new Set<number>();
    for (let i = 0; i < creatures.length; i++) {
      const c = creatures[i];
      if (!c.alive) continue;
      aliveIds.add(c.id);

      let list = this.trails.get(c.id);
      if (!list) {
        list = [];
        this.trails.set(c.id, list);
      }

      for (let j = list.length - 1; j >= 0; j--) {
        list[j].age += realDt;
        if (list[j].age > 0.42) {
          list.splice(j, 1);
        }
      }

      if (shouldSample && !c.isHibernating) {
        const speedSq = c.vx * c.vx + c.vy * c.vy;
        if (speedSq > 20) {
          if (list.length > 0) {
            const last = list[list.length - 1];
            const dx = c.x - last.x;
            const dy = c.y - last.y;
            if (dx * dx + dy * dy > 28 * 28) {
              list.length = 0;
            }
          }
          list.push({ x: c.x, y: c.y, age: 0 });
          if (list.length > 6) list.shift();
        }
      }
    }

    for (const id of this.trails.keys()) {
      if (!aliveIds.has(id)) {
        this.trails.delete(id);
      }
    }
  }

  private drawCreatureTrails(ctx: CanvasRenderingContext2D, creatures: readonly Creature[]): void {
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i < creatures.length; i++) {
      const c = creatures[i];
      if (!c.alive || c.isHibernating) continue;
      const nodes = this.trails.get(c.id);
      if (!nodes || nodes.length < 2) continue;

      const hue = Math.round(c.speciesStyle.primaryHue);
      const maxAlpha = c.bodyPlan === 'microbe' || c.bodyPlan === 'fish' ? 0.16 : 0.08;
      const maxWidth = Math.max(0.9, c.traits.radius * 0.34);
      const count = nodes.length;

      for (let j = 1; j <= count; j++) {
        const prev = nodes[j - 1];
        const nextX = j < count ? nodes[j].x : c.x;
        const nextY = j < count ? nodes[j].y : c.y;
        const dx = nextX - prev.x;
        const dy = nextY - prev.y;
        if (dx * dx + dy * dy > 28 * 28) continue;

        const t = j / count;
        ctx.strokeStyle = `hsla(${hue}, 80%, 64%, ${(t * t * maxAlpha).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.6, maxWidth * t);
        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(nextX, nextY);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  private updateAndDrawEffects(ctx: CanvasRenderingContext2D, dt: number): void {
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const rp = this.ripples[i];
      rp.life += dt;
      if (rp.life >= rp.maxLife) {
        this.ripples.splice(i, 1);
        continue;
      }
      const p = rp.life / rp.maxLife;
      const curR = rp.radius + (rp.maxRadius - rp.radius) * p;
      ctx.save();
      ctx.globalAlpha = 1 - p;
      ctx.strokeStyle = rp.color;
      ctx.lineWidth = 1.6 * (1 - p * 0.5);
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, curR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.life += dt;
      if (pt.life >= pt.maxLife) {
        this.particles.splice(i, 1);
        continue;
      }
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vx *= 0.94;
      pt.vy *= 0.94;
      const p = pt.life / pt.maxLife;
      ctx.save();
      ctx.globalAlpha = 1 - p;
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size * (1 - p * 0.4), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  private drawMemoryBeacons(ctx: CanvasRenderingContext2D, selected: Creature): void {
    const brain = selected.brain;
    if (brain.foodSpots.length === 0 && brain.dangerSpots.length === 0) return;

    ctx.save();
    for (let i = 0; i < brain.foodSpots.length; i++) {
      const spot = brain.foodSpots[i];
      const alpha = clamp(0.28 + spot.strength * 0.45, 0.2, 0.72);
      ctx.strokeStyle = `rgba(45, 212, 191, ${(alpha * 0.45).toFixed(2)})`;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(selected.x, selected.y);
      ctx.lineTo(spot.x, spot.y);
      ctx.stroke();

      ctx.setLineDash([]);
      ctx.fillStyle = spot.kind === 'water' ? 'rgba(56, 189, 248, 0.85)' : 'rgba(74, 222, 128, 0.85)';
      ctx.beginPath();
      ctx.arc(spot.x, spot.y, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(8, 12, 24, 0.9)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    for (let i = 0; i < brain.dangerSpots.length; i++) {
      const d = brain.dangerSpots[i];
      const pulse = 1 + Math.sin(this.elapsedSec * 5 + i) * 0.12;
      const r = 14 * pulse;
      ctx.strokeStyle = `rgba(248, 113, 113, ${clamp(0.35 + d.severity * 0.5, 0.3, 0.85).toFixed(2)})`;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(d.x - 4, d.y - 4);
      ctx.lineTo(d.x + 4, d.y + 4);
      ctx.moveTo(d.x + 4, d.y - 4);
      ctx.lineTo(d.x - 4, d.y + 4);
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawSpeciesLabels(
    ctx: CanvasRenderingContext2D,
    sim: EcosystemSimulation,
    selectedSpeciesId: number | null,
  ): void {
    const active = sim.speciesTracker
      .getActiveSpecies()
      .slice()
      .sort((a, b) => b.population - a.population)
      .slice(0, 8);
    if (active.length === 0) return;

    const placed: Array<{ x: number; y: number; w: number; h: number }> = [];
    ctx.save();
    ctx.font = '600 10.5px Inter, system-ui, sans-serif';
    ctx.textBaseline = 'middle';

    for (let s = 0; s < active.length; s++) {
      const sp = active[s];
      let rep: Creature | null = null;
      let bestScore = -1;
      for (let i = 0; i < sim.creatures.length; i++) {
        const c = sim.creatures[i];
        if (!c.alive || c.speciesId !== sp.id) continue;
        const energyRatio = c.energy / Math.max(1, c.traits.maxEnergy);
        const score = c.traits.radius * 2 + energyRatio * 20;
        if (score > bestScore) {
          bestScore = score;
          rep = c;
        }
      }
      if (!rep) continue;

      const label = `${sp.visual.emblem} ${sp.name} (${sp.population})`;
      const textW = ctx.measureText(label).width;
      const boxW = textW + 16;
      const boxH = 18;
      const bx = clamp(rep.x - boxW * 0.5, 336, Math.max(340, this.width - boxW - 294));
      let by = clamp(rep.y - rep.traits.radius - 26, 18, Math.max(24, this.height - 96));

      let overlaps = false;
      for (let tries = 0; tries < 4; tries++) {
        overlaps = false;
        for (let p = 0; p < placed.length; p++) {
          const other = placed[p];
          if (
            bx < other.x + other.w + 4 &&
            bx + boxW + 4 > other.x &&
            by < other.y + other.h + 4 &&
            by + boxH + 4 > other.y
          ) {
            overlaps = true;
            by += boxH + 6;
            break;
          }
        }
        if (!overlaps) break;
      }
      if (overlaps) continue;
      placed.push({ x: bx, y: by, w: boxW, h: boxH });

      const isFocus = selectedSpeciesId === sp.id;
      const primary = speciesPrimaryColor(sp.visual, 0.96, 6);
      const accent = speciesAccentColor(sp.visual, 0.95);

      ctx.strokeStyle = primary;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(rep.x, rep.y - rep.traits.radius - 2);
      ctx.lineTo(bx + boxW * 0.5, by + boxH);
      ctx.stroke();

      ctx.fillStyle = isFocus ? 'rgba(15, 23, 42, 0.92)' : 'rgba(9, 13, 24, 0.8)';
      ctx.strokeStyle = isFocus ? '#facc15' : primary;
      ctx.lineWidth = isFocus ? 1.5 : 1;
      ctx.beginPath();
      ctx.roundRect(bx, by, boxW, boxH, 9);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = primary;
      ctx.beginPath();
      ctx.arc(bx + 7, by + boxH * 0.5, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(bx + 7, by + boxH * 0.5, 1.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f8fafc';
      ctx.fillText(label, bx + 13, by + boxH * 0.5 + 0.5);
    }
    ctx.restore();
  }
}
