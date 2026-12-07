import type { DungDrop, Egg, Nest, PlantEntity, SeasonState, WateringHole } from '../simulation/types.ts';
import { clamp } from './colorUtils.ts';

export class FloraRenderer {
  drawWateringHoles(
    ctx: CanvasRenderingContext2D,
    holes: readonly WateringHole[],
    season: SeasonState,
    timeSec: number,
  ): void {
    const isWinter = season.id === 'winter';
    const hasFrost = season.snowCoverage > 0.28;

    for (let i = 0; i < holes.length; i++) {
      const h = holes[i];
      const poolR = h.radius * (0.62 + 0.38 * h.waterLevel);

      // Moist fertile muddy / mossy oasis rim
      const rimGrad = ctx.createRadialGradient(h.x, h.y, poolR * 0.65, h.x, h.y, h.shoreRadius);
      if (h.biome === 'desert') {
        rimGrad.addColorStop(0, 'rgba(64, 114, 72, 0.72)');
        rimGrad.addColorStop(0.55, 'rgba(84, 130, 76, 0.42)');
        rimGrad.addColorStop(1, 'rgba(84, 130, 76, 0)');
      } else {
        rimGrad.addColorStop(0, 'rgba(38, 78, 52, 0.76)');
        rimGrad.addColorStop(0.6, 'rgba(54, 98, 62, 0.35)');
        rimGrad.addColorStop(1, 'rgba(54, 98, 62, 0)');
      }
      ctx.fillStyle = rimGrad;
      ctx.beginPath();
      ctx.arc(h.x, h.y, h.shoreRadius, 0, Math.PI * 2);
      ctx.fill();

      // Pond basin shadow edge
      ctx.fillStyle = 'rgba(12, 24, 34, 0.45)';
      ctx.beginPath();
      ctx.arc(h.x, h.y, poolR + 1.6, 0, Math.PI * 2);
      ctx.fill();

      // Clear freshwater gradient
      const waterGrad = ctx.createRadialGradient(h.x - poolR * 0.2, h.y - poolR * 0.2, 1.5, h.x, h.y, poolR);
      if (isWinter && hasFrost) {
        waterGrad.addColorStop(0, 'rgba(125, 198, 224, 0.92)');
        waterGrad.addColorStop(0.7, 'rgba(56, 138, 174, 0.94)');
        waterGrad.addColorStop(1, 'rgba(186, 224, 245, 0.85)');
      } else {
        waterGrad.addColorStop(0, 'rgba(56, 189, 214, 0.95)');
        waterGrad.addColorStop(0.65, 'rgba(24, 126, 162, 0.96)');
        waterGrad.addColorStop(1, 'rgba(18, 86, 118, 0.96)');
      }
      ctx.fillStyle = waterGrad;
      ctx.beginPath();
      ctx.arc(h.x, h.y, poolR, 0, Math.PI * 2);
      ctx.fill();

      // Gentle water shimmer ripple
      const ripplePhase = (timeSec * 0.55 + h.id * 0.41) % 1;
      const rr = poolR * (0.28 + ripplePhase * 0.55);
      ctx.strokeStyle = `rgba(186, 230, 253, ${((1 - ripplePhase) * 0.36).toFixed(2)})`;
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.arc(h.x, h.y, rr, 0, Math.PI * 2);
      ctx.stroke();

      // Tiny shoreline drinking pebbles / sedges
      ctx.fillStyle = 'rgba(118, 112, 98, 0.72)';
      for (let s = 0; s < 4; s++) {
        const ang = h.id * 1.3 + s * 1.57;
        ctx.beginPath();
        ctx.arc(h.x + Math.cos(ang) * (poolR + 1.5), h.y + Math.sin(ang) * (poolR + 1.5), 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  drawDungs(ctx: CanvasRenderingContext2D, dungs: readonly DungDrop[]): void {
    for (let i = 0; i < dungs.length; i++) {
      const d = dungs[i];
      if (d.consumed) continue;
      const lifeRatio = 1 - clamp(d.age / Math.max(0.1, d.maxAge), 0, 1);

      // Soft soil-enrichment halo as dung decomposes
      const haloAlpha = (0.14 + (1 - lifeRatio) * 0.18) * clamp(lifeRatio * 1.4, 0.2, 1);
      ctx.fillStyle = `rgba(34, 92, 46, ${haloAlpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.radius * (2.2 + (1 - lifeRatio) * 1.6), 0, Math.PI * 2);
      ctx.fill();

      // Organic dung pellet cluster
      ctx.fillStyle = `rgba(110, 74, 42, ${(0.55 + lifeRatio * 0.35).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(d.x - 0.8, d.y + 0.4, d.radius * 0.68, 0, Math.PI * 2);
      ctx.arc(d.x + 1.0, d.y - 0.3, d.radius * 0.62, 0, Math.PI * 2);
      ctx.arc(d.x + 0.1, d.y - 0.9, d.radius * 0.56, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawGroundPlants(
    ctx: CanvasRenderingContext2D,
    plants: readonly PlantEntity[],
    season: SeasonState,
    timeSec: number,
  ): void {
    const isSpring = season.id === 'spring';
    const isAutumn = season.id === 'autumn';
    const isWinter = season.id === 'winter';

    for (let i = 0; i < plants.length; i++) {
      const p = plants[i];
      const scale = clamp(0.32 + p.growth * 0.68, 0.25, 1.05);
      const r = p.maxRadius * scale;
      const alpha = p.stage === 'dying' ? 0.58 : 0.92;

      if (p.kind === 'kelp_bed') {
        const sway = Math.sin(timeSec * 1.9 + p.id) * 2.6;
        ctx.save();
        ctx.globalAlpha = 0.78;
        ctx.strokeStyle = p.stage === 'dying' ? '#6b7280' : `hsl(${152 + p.hueOffset}, 62%, 42%)`;
        ctx.lineWidth = Math.max(1.4, r * 0.26);
        ctx.lineCap = 'round';
        for (let f = -1; f <= 1; f++) {
          ctx.beginPath();
          ctx.moveTo(p.x + f * r * 0.35, p.y + r * 0.35);
          ctx.quadraticCurveTo(
            p.x + f * r * 0.45 + sway * 0.55,
            p.y - r * 0.2,
            p.x + f * r * 0.28 + sway,
            p.y - r * 0.95,
          );
          ctx.stroke();
        }
        ctx.restore();
        continue;
      }

      if (p.kind === 'reed') {
        const sway = Math.sin(timeSec * 2.1 + p.id * 0.7) * 1.8;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = isAutumn ? '#a1863a' : p.stage === 'dying' ? '#78716c' : `hsl(${118 + p.hueOffset}, 48%, 42%)`;
        ctx.lineWidth = 1.4;
        ctx.lineCap = 'round';
        for (let b = -2; b <= 2; b++) {
          ctx.beginPath();
          ctx.moveTo(p.x + b * 1.7, p.y + 1.5);
          ctx.lineTo(p.x + b * 2.4 + sway, p.y - r * (0.9 + (Math.abs(b) % 2) * 0.25));
          ctx.stroke();
          if (p.growth > 0.55 && b === 0) {
            ctx.fillStyle = '#78350f';
            ctx.beginPath();
            ctx.ellipse(p.x + sway, p.y - r * 0.95, 1.3, 2.4, 0.12, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
        continue;
      }

      if (p.kind === 'cactus') {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = 'rgba(12, 16, 10, 0.24)';
        ctx.beginPath();
        ctx.ellipse(p.x + 1.4, p.y + 1.6, r * 0.85, r * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();

        const cactusHue = 112 + p.hueOffset * 0.5;
        ctx.fillStyle = p.stage === 'dying' ? '#717857' : `hsl(${cactusHue}, 44%, 36%)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 0.56, 0, Math.PI * 2);
        ctx.fill();
        if (p.growth > 0.45) {
          ctx.beginPath();
          ctx.arc(p.x - r * 0.46, p.y - r * 0.12, r * 0.32, 0, Math.PI * 2);
          ctx.arc(p.x + r * 0.46, p.y + r * 0.14, r * 0.3, 0, Math.PI * 2);
          ctx.fill();
        }
        if (p.growth > 0.55 && (isSpring || season.id === 'summer')) {
          ctx.fillStyle = '#f472b6';
          ctx.beginPath();
          ctx.arc(p.x + r * 0.14, p.y - r * 0.26, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        continue;
      }

      if (p.kind === 'bush') {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = 'rgba(8, 16, 10, 0.26)';
        ctx.beginPath();
        ctx.arc(p.x + 1.2, p.y + 1.4, r * 0.95, 0, Math.PI * 2);
        ctx.fill();

        const hue = isAutumn ? 38 + p.hueOffset : 126 + p.hueOffset;
        const light = isWinter ? 30 : p.stage === 'dying' ? 28 : 38;
        ctx.fillStyle = p.stage === 'dying' ? '#6b6557' : `hsl(${hue}, 46%, ${light}%)`;
        ctx.beginPath();
        ctx.arc(p.x - r * 0.28, p.y + r * 0.1, r * 0.62, 0, Math.PI * 2);
        ctx.arc(p.x + r * 0.28, p.y + r * 0.1, r * 0.58, 0, Math.PI * 2);
        ctx.arc(p.x, p.y - r * 0.22, r * 0.64, 0, Math.PI * 2);
        ctx.fill();

        if (isSpring && p.growth > 0.45) {
          ctx.fillStyle = '#fde68a';
          ctx.beginPath();
          ctx.arc(p.x - r * 0.2, p.y - r * 0.1, 1.1, 0, Math.PI * 2);
          ctx.arc(p.x + r * 0.22, p.y + r * 0.12, 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        continue;
      }

      // Trees at seedling, sapling, or dying stages draw on the ground layer; mature canopies draw above animals
      if (p.kind === 'tree' && (p.stage === 'seedling' || p.stage === 'sapling' || p.stage === 'dying')) {
        ctx.save();
        ctx.globalAlpha = alpha;
        if (p.stage === 'dying') {
          ctx.strokeStyle = 'rgba(104, 88, 72, 0.85)';
          ctx.lineWidth = Math.max(1.8, r * 0.24);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(p.x - r * 0.45, p.y + r * 0.15);
          ctx.lineTo(p.x + r * 0.45, p.y - r * 0.15);
          ctx.stroke();
        } else {
          ctx.fillStyle = isAutumn ? '#b4782e' : `hsl(${124 + p.hueOffset}, 54%, 44%)`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(2.2, r * 0.48), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }
  }

  drawTreeCanopies(
    ctx: CanvasRenderingContext2D,
    plants: readonly PlantEntity[],
    season: SeasonState,
    timeSec: number,
  ): void {
    const swayGlobal = Math.sin(timeSec * 0.9) * 0.8;
    const yearP = season.yearProgress;
    let autumnBlend = 0;
    if (yearP >= 0.48 && yearP < 0.78) {
      autumnBlend = Math.sin(((yearP - 0.48) / 0.3) * Math.PI);
    }

    for (let i = 0; i < plants.length; i++) {
      const p = plants[i];
      if (p.kind !== 'tree' || (p.stage !== 'mature' && p.stage !== 'old')) continue;

      const scale = clamp(0.45 + p.growth * 0.62, 0.45, 1.08);
      const r = p.maxRadius * scale;
      const sway = swayGlobal * 0.65 + Math.sin(timeSec * 1.1 + p.id) * 0.45;
      const cx = p.x + sway;
      const cy = p.y - r * 0.08;

      // Ground shadow under canopy
      ctx.fillStyle = 'rgba(6, 14, 10, 0.30)';
      ctx.beginPath();
      ctx.arc(p.x + 2.2, p.y + 2.5, r * 1.02, 0, Math.PI * 2);
      ctx.fill();

      // Trunk core
      ctx.fillStyle = '#5c4028';
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1.6, r * 0.22), 0, Math.PI * 2);
      ctx.fill();

      // Seasonal canopy hues
      const baseHue = 132 + p.hueOffset;
      const autumnHue = 32 + p.hueOffset * 0.8;
      const hue = baseHue * (1 - autumnBlend) + autumnHue * autumnBlend;
      const sat = p.stage === 'old' ? 38 : 48 + autumnBlend * 18;
      const light = p.stage === 'old' ? 28 : 33 + autumnBlend * 10;

      ctx.fillStyle = `hsla(${Math.round(hue)}, ${Math.round(sat)}%, ${Math.round(light)}%, 0.88)`;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
      ctx.arc(cx - r * 0.36, cy + r * 0.24, r * 0.56, 0, Math.PI * 2);
      ctx.arc(cx + r * 0.38, cy + r * 0.18, r * 0.54, 0, Math.PI * 2);
      ctx.fill();

      // Sunlit crown highlight
      ctx.fillStyle = `hsla(${Math.round(hue + 6)}, ${Math.round(sat + 10)}%, ${Math.round(light + 14)}%, 0.48)`;
      ctx.beginPath();
      ctx.arc(cx - r * 0.18, cy - r * 0.22, r * 0.46, 0, Math.PI * 2);
      ctx.fill();

      // Spring blossoms or winter snow frosting
      if (season.id === 'spring') {
        ctx.fillStyle = 'rgba(251, 207, 232, 0.58)';
        ctx.beginPath();
        ctx.arc(cx + r * 0.24, cy - r * 0.18, 1.5, 0, Math.PI * 2);
        ctx.arc(cx - r * 0.26, cy + r * 0.14, 1.3, 0, Math.PI * 2);
        ctx.fill();
      } else if (season.snowCoverage > 0.18) {
        ctx.fillStyle = `rgba(232, 244, 255, ${(clamp(season.snowCoverage, 0, 0.9) * 0.65).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(cx - r * 0.12, cy - r * 0.18, r * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  drawNestsAndEggs(
    ctx: CanvasRenderingContext2D,
    nests: readonly Nest[],
    eggs: readonly Egg[],
    layer: 'ground' | 'canopy',
    timeSec: number,
  ): void {
    const activeNestIds = new Set<number>();

    for (let i = 0; i < nests.length; i++) {
      const n = nests[i];
      const isCanopy = n.style === 'canopy';
      if ((layer === 'canopy') !== isCanopy) continue;
      activeNestIds.add(n.id);

      const alpha = clamp(n.integrity * 0.9, 0.25, 0.92);
      ctx.save();
      ctx.globalAlpha = alpha;

      if (n.style === 'canopy') {
        ctx.strokeStyle = '#926239';
        ctx.fillStyle = 'rgba(92, 58, 28, 0.86)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 6.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (n.style === 'burrow') {
        ctx.fillStyle = 'rgba(42, 30, 20, 0.82)';
        ctx.strokeStyle = 'rgba(138, 110, 78, 0.68)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 6.0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (n.style === 'mound') {
        ctx.fillStyle = 'rgba(146, 102, 56, 0.85)';
        ctx.beginPath();
        ctx.ellipse(n.x, n.y, 6.4, 4.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(54, 34, 18, 0.72)';
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2.0, 0, Math.PI * 2);
        ctx.fill();
      } else if (n.style === 'reed_bed') {
        ctx.strokeStyle = 'rgba(163, 184, 96, 0.78)';
        ctx.fillStyle = 'rgba(72, 92, 52, 0.56)';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 6.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        // Reef spawning depression
        ctx.strokeStyle = 'rgba(94, 234, 212, 0.55)';
        ctx.fillStyle = 'rgba(20, 82, 94, 0.42)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 5.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    for (let i = 0; i < eggs.length; i++) {
      const e = eggs[i];
      if (!e.alive) continue;
      if (e.nestId !== null) {
        const belongsHere = activeNestIds.has(e.nestId);
        if (layer === 'canopy' && !belongsHere) continue;
        if (layer === 'ground' && !belongsHere && e.bodyPlan === 'flier') continue;
      } else if (layer === 'canopy') {
        continue;
      }

      const progress = clamp(e.incubation / Math.max(0.1, e.duration), 0, 1);
      const pulse = progress > 0.72 ? 1 + Math.sin(timeSec * 8 + e.id) * 0.14 : 1;

      if (progress > 0.7) {
        ctx.fillStyle = `hsla(${e.hue}, 88%, 74%, 0.25)`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radius * 2.1, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = `hsl(${e.hue}, 58%, ${Math.round(72 + progress * 12)}%)`;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.ellipse(e.x, e.y, e.radius * 0.9 * pulse, e.radius * 1.15 * pulse, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }
}
