import type { TelemetryPoint } from '../simulation/types.ts';

function setupHiDpiChart(canvas: HTMLCanvasElement): {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
} | null {
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(120, Math.round(rect.width || canvas.clientWidth || 220));
  const height = Math.max(36, Math.round(rect.height || canvas.clientHeight || 48));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const targetW = Math.round(width * dpr);
  const targetH = Math.round(height * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  return { ctx, width, height };
}

export function renderPopulationChart(canvas: HTMLCanvasElement, history: TelemetryPoint[]): void {
  const setup = setupHiDpiChart(canvas);
  if (!setup) return;
  const { ctx, width, height } = setup;

  const padTop = 5;
  const padBottom = 4;
  const drawH = height - padTop - padBottom;

  // Subtle baseline
  ctx.strokeStyle = 'rgba(180, 220, 235, 0.08)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, height - padBottom);
  ctx.lineTo(width, height - padBottom);
  ctx.stroke();

  if (history.length < 2) return;

  let maxVal = 10;
  for (let i = 0; i < history.length; i++) {
    if (history[i].population > maxVal) maxVal = history[i].population;
  }
  maxVal = Math.ceil(maxVal * 1.12);

  const n = history.length;
  const xStep = width / Math.max(1, n - 1);

  const drawCurve = (
    accessor: (p: TelemetryPoint) => number,
    strokeStyle: string,
    lineWidth: number,
    fillGradient?: CanvasGradient,
  ): void => {
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const x = i * xStep;
      const val = accessor(history[i]);
      const y = padTop + drawH * (1 - val / maxVal);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    if (fillGradient) {
      ctx.save();
      ctx.lineTo((n - 1) * xStep, height - padBottom);
      ctx.lineTo(0, height - padBottom);
      ctx.closePath();
      ctx.fillStyle = fillGradient;
      ctx.fill();
      ctx.restore();

      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const x = i * xStep;
        const val = accessor(history[i]);
        const y = padTop + drawH * (1 - val / maxVal);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
    }

    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.lineJoin = 'round';
    ctx.stroke();
  };

  // Herbivore and predator sub-curves
  drawCurve((p) => p.herbivores, 'rgba(54, 235, 194, 0.42)', 1.0);
  drawCurve((p) => p.predators, 'rgba(255, 114, 92, 0.50)', 1.0);

  // Total population area + stroke
  const grad = ctx.createLinearGradient(0, padTop, 0, height - padBottom);
  grad.addColorStop(0, 'rgba(116, 228, 255, 0.24)');
  grad.addColorStop(1, 'rgba(116, 228, 255, 0.01)');
  drawCurve((p) => p.population, 'rgba(145, 236, 255, 0.92)', 1.7, grad);

  // Live glowing end dot
  const last = history[n - 1];
  const endX = (n - 1) * xStep;
  const endY = padTop + drawH * (1 - last.population / maxVal);
  ctx.fillStyle = '#a8f2ff';
  ctx.beginPath();
  ctx.arc(endX - 1.5, endY, 2.3, 0, Math.PI * 2);
  ctx.fill();
}

export function renderMetricChart(
  canvas: HTMLCanvasElement,
  history: TelemetryPoint[],
  accessor: (p: TelemetryPoint) => number,
  strokeColor: string,
  fillTopColor: string,
  fixedMin?: number,
  fixedMax?: number,
): void {
  const setup = setupHiDpiChart(canvas);
  if (!setup) return;
  const { ctx, width, height } = setup;

  const padTop = 5;
  const padBottom = 4;
  const drawH = height - padTop - padBottom;

  ctx.strokeStyle = 'rgba(180, 220, 235, 0.08)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, height - padBottom);
  ctx.lineTo(width, height - padBottom);
  ctx.stroke();

  if (history.length < 2) return;

  let minV = fixedMin ?? Infinity;
  let maxV = fixedMax ?? -Infinity;
  if (fixedMin === undefined || fixedMax === undefined) {
    for (let i = 0; i < history.length; i++) {
      const v = accessor(history[i]);
      if (fixedMin === undefined && v < minV) minV = v;
      if (fixedMax === undefined && v > maxV) maxV = v;
    }
    const span = Math.max(1, maxV - minV);
    if (fixedMin === undefined) minV = Math.max(0, minV - span * 0.25);
    if (fixedMax === undefined) maxV = maxV + span * 0.25;
  }
  const range = Math.max(0.001, maxV - minV);

  const n = history.length;
  const xStep = width / Math.max(1, n - 1);

  const grad = ctx.createLinearGradient(0, padTop, 0, height - padBottom);
  grad.addColorStop(0, fillTopColor);
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const x = i * xStep;
    const norm = Math.min(1, Math.max(0, (accessor(history[i]) - minV) / range));
    const y = padTop + drawH * (1 - norm);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }

  ctx.save();
  ctx.lineTo((n - 1) * xStep, height - padBottom);
  ctx.lineTo(0, height - padBottom);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();

  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const x = i * xStep;
    const norm = Math.min(1, Math.max(0, (accessor(history[i]) - minV) / range));
    const y = padTop + drawH * (1 - norm);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.65;
  ctx.lineJoin = 'round';
  ctx.stroke();

  const lastNorm = Math.min(1, Math.max(0, (accessor(history[n - 1]) - minV) / range));
  const endY = padTop + drawH * (1 - lastNorm);
  ctx.fillStyle = strokeColor;
  ctx.beginPath();
  ctx.arc((n - 1) * xStep - 1.5, endY, 2.2, 0, Math.PI * 2);
  ctx.fill();
}
