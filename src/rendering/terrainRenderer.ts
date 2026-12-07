import type { ActiveWorldEvent, SeasonState } from '../simulation/types.ts';
import type { WorldMap } from '../simulation/worldMap.ts';
import { clamp } from './colorUtils.ts';

interface Cloud {
  x: number;
  y: number;
  radius: number;
  speed: number;
  alpha: number;
  lobes: number;
}

interface WeatherParticle {
  x: number;
  y: number;
  speedX: number;
  speedY: number;
  size: number;
  phase: number;
  alpha: number;
}

function hash2d(x: number, y: number, seed: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpRgb(
  c1: readonly [number, number, number],
  c2: readonly [number, number, number],
  t: number
): [number, number, number] {
  const k = clamp(t, 0, 1);
  return [
    Math.round(lerp(c1[0], c2[0], k)),
    Math.round(lerp(c1[1], c2[1], k)),
    Math.round(lerp(c1[2], c2[2], k)),
  ];
}

export class TerrainRenderer {
  private baseCanvas: HTMLCanvasElement;
  private autumnCanvas: HTMLCanvasElement;
  private winterCanvas: HTMLCanvasElement;
  private fertilityCanvas: HTMLCanvasElement;
  private builtSeed = -1;
  private builtWidth = 0;
  private builtHeight = 0;
  private fertilityTimer = 2.0;

  private clouds: Cloud[] = [];
  private weatherParticles: WeatherParticle[] = [];
  private elapsed = 0;

  constructor() {
    this.baseCanvas = document.createElement('canvas');
    this.autumnCanvas = document.createElement('canvas');
    this.winterCanvas = document.createElement('canvas');
    this.fertilityCanvas = document.createElement('canvas');
    this.initWeatherArrays(1280, 720);
  }

  private initWeatherArrays(width: number, height: number): void {
    this.clouds = [];
    for (let i = 0; i < 7; i++) {
      this.clouds.push({
        x: ((i + 0.3) / 7) * width,
        y: (0.1 + ((i * 0.37) % 0.78)) * height,
        radius: 42 + (i % 3) * 24,
        speed: 7 + (i % 4) * 3.5,
        alpha: 0.08 + (i % 3) * 0.025,
        lobes: 3 + (i % 3),
      });
    }

    this.weatherParticles = [];
    for (let i = 0; i < 160; i++) {
      this.weatherParticles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        speedX: -12 + Math.random() * 24,
        speedY: 40 + Math.random() * 60,
        size: 1 + Math.random() * 2.2,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.25 + Math.random() * 0.55,
      });
    }
  }

  ensureBuilt(world: WorldMap, width: number, height: number): void {
    const w = Math.max(1, Math.floor(width));
    const h = Math.max(1, Math.floor(height));
    if (this.builtSeed === world.seed && this.builtWidth === w && this.builtHeight === h) {
      return;
    }

    this.builtSeed = world.seed;
    this.builtWidth = w;
    this.builtHeight = h;

    this.baseCanvas.width = w;
    this.baseCanvas.height = h;
    this.autumnCanvas.width = w;
    this.autumnCanvas.height = h;
    this.winterCanvas.width = w;
    this.winterCanvas.height = h;
    this.fertilityCanvas.width = Math.max(32, world.cols);
    this.fertilityCanvas.height = Math.max(24, world.rows);

    this.buildTerrainLayers(world, w, h);
    this.fertilityTimer = 2.0;
    world.fertilityDirty = true;
    this.updateFertilityOverlay(world, 2.0);
    this.initWeatherArrays(w, h);
  }

  updateFertilityOverlay(world: WorldMap, dt: number): void {
    this.fertilityTimer += dt;
    if (!world.fertilityDirty || this.fertilityTimer < 1.5) return;
    this.fertilityTimer = 0;
    world.fertilityDirty = false;

    const ctx = this.fertilityCanvas.getContext('2d');
    if (!ctx) return;

    const cw = this.fertilityCanvas.width;
    const ch = this.fertilityCanvas.height;
    const img = ctx.createImageData(cw, ch);
    const data = img.data;
    const { cols, rows, elevation, soilFertility, baseFertility } = world;
    const maxCells = cols * rows;

    for (let y = 0; y < ch; y++) {
      const r = Math.min(rows - 1, y);
      for (let x = 0; x < cw; x++) {
        const c = Math.min(cols - 1, x);
        const wIdx = r * cols + c;
        const pIdx = (y * cw + x) * 4;
        if (wIdx >= maxCells || elevation[wIdx] < 0.47 || elevation[wIdx] > 0.76) {
          data[pIdx + 3] = 0;
          continue;
        }
        const bonus = soilFertility[wIdx] - baseFertility[wIdx];
        if (bonus <= 0.04) {
          data[pIdx + 3] = 0;
          continue;
        }
        const strength = clamp(bonus / 0.35, 0, 1);
        data[pIdx] = 44;
        data[pIdx + 1] = 148;
        data[pIdx + 2] = 66;
        data[pIdx + 3] = Math.round(strength * 92);
      }
    }

    ctx.putImageData(img, 0, 0);
  }

  private sampleBilinear(
    arr: ArrayLike<number>,
    x: number,
    y: number,
    cellSize: number,
    cols: number,
    rows: number,
  ): number {
    const gx = clamp(x / cellSize, 0, cols - 1);
    const gy = clamp(y / cellSize, 0, rows - 1);
    const x0 = Math.floor(gx);
    const y0 = Math.floor(gy);
    const x1 = x0 + 1 < cols ? x0 + 1 : x0;
    const y1 = y0 + 1 < rows ? y0 + 1 : y0;
    const fx = gx - x0;
    const fy = gy - y0;
    const row0 = y0 * cols;
    const row1 = y1 * cols;
    const top = arr[row0 + x0] * (1 - fx) + arr[row0 + x1] * fx;
    const bot = arr[row1 + x0] * (1 - fx) + arr[row1 + x1] * fx;
    return top * (1 - fy) + bot * fy;
  }

  private buildTerrainLayers(world: WorldMap, w: number, h: number): void {
    const baseCtx = this.baseCanvas.getContext('2d');
    const autumnCtx = this.autumnCanvas.getContext('2d');
    const winterCtx = this.winterCanvas.getContext('2d');
    if (!baseCtx || !autumnCtx || !winterCtx) return;

    const baseImg = baseCtx.createImageData(w, h);
    const autumnImg = autumnCtx.createImageData(w, h);
    const winterImg = winterCtx.createImageData(w, h);

    const bData = baseImg.data;
    const aData = autumnImg.data;
    const wiData = winterImg.data;
    const { cellSize, cols, rows, elevation, moisture, lakeMask, valleyMask, gradX, gradY, seed } = world;

    for (let y = 0; y < h; y++) {
      const northFactor = clamp(1 - (y / h) * 1.45, 0, 1);
      for (let x = 0; x < w; x++) {
        const idx = (y * w + x) * 4;
        const elev = this.sampleBilinear(elevation, x, y, cellSize, cols, rows);
        const moist = this.sampleBilinear(moisture, x, y, cellSize, cols, rows);
        const lakeV = this.sampleBilinear(lakeMask, x, y, cellSize, cols, rows);
        const valleyV = this.sampleBilinear(valleyMask, x, y, cellSize, cols, rows);
        const gx = this.sampleBilinear(gradX, x, y, cellSize, cols, rows);
        const gy = this.sampleBilinear(gradY, x, y, cellSize, cols, rows);

        const shade = clamp(gx * -6.5 + gy * -6.5, -0.24, 0.24);
        const grain = (hash2d(x, y, seed) - 0.5) * 6;
        const lightMult = 1 + shade;

        // Smooth vegetation / aridity gradient across desert -> savanna -> grassland -> forest
        const desertRgb = lerpRgb([184, 146, 86], [210, 170, 106], elev);
        const duneRipple = Math.sin(x * 0.085 + y * 0.045 + moist * 8) * 5.5;
        const savRgb = lerpRgb([118, 104, 50], [142, 124, 58], elev);
        const grassRgb = lerpRgb([46, 94, 52], [72, 126, 62], moist);
        const forestRgb = lerpRgb([26, 66, 40], [42, 92, 50], moist);

        let landRgb: [number, number, number];
        if (moist < 0.27) {
          const dT = clamp((moist - 0.21) / 0.06, 0, 1);
          const dCol: [number, number, number] = [
            clamp(Math.round(desertRgb[0] + duneRipple), 0, 255),
            clamp(Math.round(desertRgb[1] + duneRipple * 0.8), 0, 255),
            clamp(Math.round(desertRgb[2] + duneRipple * 0.4), 0, 255),
          ];
          landRgb = lerpRgb(dCol, savRgb, dT);
        } else if (moist < 0.42) {
          landRgb = lerpRgb(savRgb, grassRgb, clamp((moist - 0.34) / 0.08, 0, 1));
        } else {
          landRgb = lerpRgb(grassRgb, forestRgb, clamp((moist - 0.52) / 0.1, 0, 1));
        }

        // Lush valleys blend emerald highlights
        if (elev >= 0.52 && elev <= 0.74 && valleyV > 0.46 && moist >= 0.36) {
          const valMix = clamp((valleyV - 0.46) / 0.22, 0, 1) * clamp((moist - 0.36) / 0.12, 0, 1);
          const valRgb = lerpRgb([48, 122, 62], [76, 146, 72], moist);
          landRgb = lerpRgb(landRgb, valRgb, valMix * 0.82);
        }

        // Swampy lowland wetlands near high moisture shores
        const swampBlend =
          clamp((0.56 - elev) / 0.035, 0, 1) * clamp((moist - 0.51) / 0.06, 0, 1);
        if (swampBlend > 0.02 && elev >= 0.47) {
          const swampRgb = lerpRgb([30, 62, 46], [46, 82, 56], hash2d(x >> 2, y >> 2, seed + 55));
          landRgb = lerpRgb(landRgb, swampRgb, swampBlend * 0.9);
        }

        let rgb: [number, number, number];
        if (lakeV > 0.42 && elev < 0.472) {
          // Carved freshwater inland lake (clear azure-turquoise)
          const lakeT = clamp((0.47 - elev) / 0.12, 0, 1);
          rgb = lerpRgb([42, 144, 158], [18, 92, 128], lakeT);
          const lakeShore = clamp((elev - 0.456) / 0.016, 0, 1);
          if (lakeShore > 0) {
            rgb = lerpRgb(rgb, [74, 146, 118], lakeShore * 0.48);
          }
        } else if (elev < 0.28) {
          const t = clamp((elev - 0.08) / 0.2, 0, 1);
          rgb = lerpRgb([7, 20, 38], [13, 46, 74], t);
          const contour = Math.abs(((elev * 26) % 1) - 0.5);
          if (contour < 0.03) {
            rgb = [rgb[0] + 4, rgb[1] + 8, rgb[2] + 12];
          }
        } else if (elev < 0.464) {
          const t = clamp((elev - 0.28) / 0.184, 0, 1);
          rgb = lerpRgb([13, 50, 76], [32, 118, 132], t);
        } else if (elev < 0.476) {
          // Smooth shoreline surf & wet sand/peat transition
          const shoreT = clamp((elev - 0.464) / 0.012, 0, 1);
          const shoreTarget: [number, number, number] = swampBlend > 0.4 ? [52, 84, 58] : [174, 156, 116];
          rgb = lerpRgb([38, 134, 144], shoreTarget, shoreT);
        } else if (elev < 0.525) {
          const sandRgb = lerpRgb([172, 154, 114], [194, 176, 130], clamp((elev - 0.476) / 0.049, 0, 1));
          const vegBlend = Math.max(swampBlend, clamp((elev - 0.506) / 0.019, 0, 1));
          rgb = lerpRgb(sandRgb, landRgb, vegBlend);
        } else if (elev < 0.78) {
          const rockBlend = clamp((elev - 0.735) / 0.045, 0, 1);
          const rockRgb = lerpRgb([74, 80, 90], [108, 114, 124], clamp((elev - 0.73) / 0.22, 0, 1));
          rgb = lerpRgb(landRgb, rockRgb, rockBlend);
        } else {
          const t = clamp((elev - 0.73) / 0.25, 0, 1);
          rgb = lerpRgb([74, 80, 90], [112, 118, 128], t);
          if (elev > 0.825) {
            rgb = lerpRgb(rgb, [224, 234, 244], clamp((elev - 0.825) * 6.5, 0, 1));
          }
        }

        bData[idx] = clamp(Math.round(rgb[0] * lightMult + grain), 0, 255);
        bData[idx + 1] = clamp(Math.round(rgb[1] * lightMult + grain), 0, 255);
        bData[idx + 2] = clamp(Math.round(rgb[2] * lightMult + grain), 0, 255);
        bData[idx + 3] = 255;

        // Smooth autumn foliage overlay on non-desert vegetated land
        const vegMask =
          clamp((elev - 0.505) / 0.025, 0, 1) *
          (1 - clamp((elev - 0.73) / 0.05, 0, 1)) *
          clamp((moist - 0.24) / 0.12, 0, 1);
        if (vegMask > 0.02) {
          const hueNoise = this.sampleBilinear(moisture, x + 7, y + 7, cellSize, cols, rows);
          const forestMask = clamp((moist - 0.5) / 0.14, 0, 1);
          const autSavGrass = lerpRgb([138, 112, 48], [164, 116, 46], hueNoise);
          const autForest = lerpRgb([146, 76, 36], [198, 128, 42], hueNoise);
          const autumnTone = lerpRgb(autSavGrass, autForest, forestMask);
          aData[idx] = clamp(Math.round(autumnTone[0] * lightMult + grain), 0, 255);
          aData[idx + 1] = clamp(Math.round(autumnTone[1] * lightMult + grain), 0, 255);
          aData[idx + 2] = clamp(Math.round(autumnTone[2] * lightMult + grain), 0, 255);
          aData[idx + 3] = Math.round(vegMask * (135 + forestMask * 55));
        } else {
          aData[idx + 3] = 0;
        }

        // Smooth winter frost & alpine snowline overlay (lighter over dry desert)
        if (elev >= 0.42 && !(lakeV > 0.5 && elev < 0.44)) {
          let snowAlpha = 0;
          if (elev < 0.472) {
            const coastT = clamp((elev - 0.42) / 0.052, 0, 1);
            snowAlpha = northFactor * 0.2 * coastT;
          } else if (elev > 0.73) {
            snowAlpha = clamp((elev - 0.62) * 3.8 + northFactor * 0.35, 0.25, 0.94);
          } else {
            const frostWave = Math.sin(x * 0.035 + y * 0.025 + seed) * 0.08;
            const aridReduction = moist < 0.26 ? 0.34 : 1.0;
            snowAlpha = clamp(northFactor * 0.85 + (elev - 0.49) * 1.15 + frostWave, 0.1, 0.88) * aridReduction;
          }
          wiData[idx] = 222;
          wiData[idx + 1] = 235;
          wiData[idx + 2] = 247;
          wiData[idx + 3] = clamp(Math.round(snowAlpha * 232), 0, 255);
        } else {
          wiData[idx + 3] = 0;
        }
      }
    }

    baseCtx.putImageData(baseImg, 0, 0);
    autumnCtx.putImageData(autumnImg, 0, 0);
    winterCtx.putImageData(winterImg, 0, 0);

    // Subtle ground geological & shallow water textures (living plants are rendered dynamically by FloraRenderer)
    this.paintBiomeDetails(world, baseCtx, w, h);
  }

  private paintBiomeDetails(
    world: WorldMap,
    baseCtx: CanvasRenderingContext2D,
    w: number,
    h: number,
  ): void {
    const step = 16;
    for (let y = 8; y < h - 8; y += step) {
      for (let x = 8; x < w - 8; x += step) {
        const jx = x + (hash2d(x, y, world.seed + 3) - 0.5) * 10;
        const jy = y + (hash2d(x, y, world.seed + 7) - 0.5) * 10;
        const biome = world.getBiomeAt(jx, jy);
        const rRand = hash2d(x, y, world.seed + 11);

        if (biome === 'shallow_water' && rRand > 0.88) {
          const cr = 2 + rRand * 2.5;
          baseCtx.fillStyle = rRand > 0.94 ? 'rgba(244, 134, 104, 0.42)' : 'rgba(56, 198, 178, 0.36)';
          baseCtx.beginPath();
          baseCtx.arc(jx, jy, cr, 0, Math.PI * 2);
          baseCtx.fill();
        } else if (biome === 'swamp' && rRand > 0.72) {
          const pr = 3.2 + rRand * 3.8;
          baseCtx.fillStyle = 'rgba(20, 48, 44, 0.48)';
          baseCtx.beginPath();
          baseCtx.ellipse(jx, jy, pr * 1.3, pr * 0.78, rRand * Math.PI, 0, Math.PI * 2);
          baseCtx.fill();
        } else if (biome === 'desert' && rRand > 0.84) {
          baseCtx.fillStyle = 'rgba(130, 96, 54, 0.38)';
          baseCtx.beginPath();
          baseCtx.arc(jx, jy, 1.4 + rRand * 1.2, 0, Math.PI * 2);
          baseCtx.fill();
        }
      }
    }
  }

  drawTerrain(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    season: SeasonState,
  ): void {
    ctx.drawImage(this.baseCanvas, 0, 0, width, height);

    // Enriched humus tint where dung and plant senescence fertilized land
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(this.fertilityCanvas, 0, 0, width, height);
    ctx.restore();

    const p = season.yearProgress;
    let autumnAlpha = 0;
    if (p >= 0.45 && p < 0.75) {
      autumnAlpha = Math.sin(((p - 0.45) / 0.3) * Math.PI) * 0.88;
    } else if (p >= 0.75 && p < 0.84) {
      autumnAlpha = (1 - (p - 0.75) / 0.09) * 0.25;
    }

    if (autumnAlpha > 0.02) {
      ctx.save();
      ctx.globalAlpha = clamp(autumnAlpha, 0, 0.9);
      ctx.drawImage(this.autumnCanvas, 0, 0, width, height);
      ctx.restore();
    }

    if (season.snowCoverage > 0.015) {
      ctx.save();
      ctx.globalAlpha = clamp(season.snowCoverage, 0, 0.95);
      ctx.drawImage(this.winterCanvas, 0, 0, width, height);
      ctx.restore();
    }
  }

  updateAndDrawWeather(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    dt: number,
    season: SeasonState,
    activeEvent: ActiveWorldEvent
  ): void {
    this.elapsed += dt;

    // 1. Clouds
    const isMonsoon = activeEvent.kind === 'monsoon';
    const isDrought = activeEvent.kind === 'drought';
    const cloudSpeedMult = isMonsoon ? 2.4 : isDrought ? 0.45 : 1;
    const cloudAlphaMult = isMonsoon ? 2.1 : isDrought ? 0.35 : season.id === 'winter' ? 1.35 : 1;

    ctx.save();
    for (const cloud of this.clouds) {
      cloud.x += cloud.speed * cloudSpeedMult * dt;
      if (cloud.x - cloud.radius * 2 > width) {
        cloud.x = -cloud.radius * 2;
      }

      const alpha = clamp(cloud.alpha * cloudAlphaMult, 0.02, 0.26);
      const tint = isMonsoon ? `rgba(182, 204, 228, ${alpha.toFixed(3)})` : `rgba(236, 244, 252, ${alpha.toFixed(3)})`;
      ctx.fillStyle = tint;
      for (let i = 0; i < cloud.lobes; i++) {
        const ox = (i - (cloud.lobes - 1) * 0.5) * cloud.radius * 0.65;
        const oy = Math.sin(i * 1.9) * cloud.radius * 0.22;
        const r = cloud.radius * (0.68 + (i % 2) * 0.26);
        ctx.beginPath();
        ctx.ellipse(cloud.x + ox, cloud.y + oy, r * 1.25, r * 0.72, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 2. Precipitation / atmospheric event effects
    const isSnow = season.id === 'winter' || activeEvent.kind === 'cold_snap';

    if (isMonsoon) {
      ctx.strokeStyle = 'rgba(147, 197, 253, 0.34)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (const p of this.weatherParticles) {
        p.x += (-95 + p.speedX * 0.5) * dt;
        p.y += (320 + p.speedY * 2.2) * dt;
        if (p.y > height) p.y -= height;
        if (p.x < 0) p.x += width;
        if (p.x > width) p.x -= width;
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - 6, p.y + 16);
      }
      ctx.stroke();
    } else if (isSnow) {
      const intensity = activeEvent.kind === 'cold_snap' ? 1 : clamp(season.snowCoverage * 1.15, 0.25, 0.9);
      const count = Math.floor(this.weatherParticles.length * intensity);
      for (let i = 0; i < count; i++) {
        const p = this.weatherParticles[i];
        p.phase += dt * 1.8;
        p.x += (Math.sin(p.phase) * 18 - 10) * dt;
        p.y += (26 + p.speedY * 0.35) * dt;
        if (p.y > height) p.y -= height;
        if (p.x < 0) p.x += width;
        if (p.x > width) p.x -= width;

        ctx.fillStyle = `rgba(235, 245, 255, ${(p.alpha * 0.65).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 3. Special event visual signatures
    if (activeEvent.kind === 'drought') {
      const shimmerAlpha = 0.07 + Math.sin(this.elapsed * 2.2) * 0.025;
      ctx.fillStyle = `rgba(245, 158, 11, ${shimmerAlpha.toFixed(3)})`;
      ctx.fillRect(0, 0, width, height);
    } else if (activeEvent.kind === 'cold_snap') {
      ctx.fillStyle = 'rgba(125, 211, 252, 0.07)';
      ctx.fillRect(0, 0, width, height);
    } else if (activeEvent.kind === 'algal_bloom') {
      ctx.fillStyle = 'rgba(16, 185, 129, 0.05)';
      ctx.fillRect(0, 0, width, height);
    } else if (activeEvent.kind === 'meteor_surge') {
      const prog = 1 - activeEvent.remainingSec / Math.max(1, activeEvent.durationSec);
      const maxR = Math.max(width, height) * 0.42;
      const waveR = 24 + prog * maxR;
      const ringAlpha = clamp((1 - prog) * 0.65, 0.08, 0.65);

      const g = ctx.createRadialGradient(
        activeEvent.epicX,
        activeEvent.epicY,
        4,
        activeEvent.epicX,
        activeEvent.epicY,
        90
      );
      g.addColorStop(0, `rgba(251, 146, 60, ${(ringAlpha * 0.55).toFixed(3)})`);
      g.addColorStop(0.5, `rgba(245, 158, 11, ${(ringAlpha * 0.25).toFixed(3)})`);
      g.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(activeEvent.epicX, activeEvent.epicY, 90, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(253, 186, 116, ${(ringAlpha * 0.8).toFixed(3)})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(activeEvent.epicX, activeEvent.epicY, waveR, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }
}
