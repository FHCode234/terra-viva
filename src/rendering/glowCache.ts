export class GlowCache {
  private readonly glowSprites = new Map<number, HTMLCanvasElement>();
  readonly planktonGlow: HTMLCanvasElement;
  readonly clusterGlow: HTMLCanvasElement;

  constructor() {
    for (let deg = 0; deg < 360; deg += 10) {
      this.glowSprites.set(deg, this.createGlowCanvas(64, deg, 90, 62, 0.55));
    }
    this.planktonGlow = this.createGlowCanvas(32, 162, 92, 68, 0.62);
    this.clusterGlow = this.createClusterCanvas(256);
  }

  getGlowSprite(hue: number): HTMLCanvasElement {
    const normalized = ((Math.round(hue / 10) * 10) % 360 + 360) % 360;
    return this.glowSprites.get(normalized) ?? this.planktonGlow;
  }

  private createGlowCanvas(
    size: number,
    hue: number,
    sat: number,
    light: number,
    peakAlpha: number,
  ): HTMLCanvasElement {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return canvas;

    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, `hsla(${hue}, ${sat}%, ${Math.min(86, light + 14)}%, ${peakAlpha})`);
    grad.addColorStop(0.28, `hsla(${hue}, ${sat}%, ${light}%, ${peakAlpha * 0.52})`);
    grad.addColorStop(0.65, `hsla(${hue}, ${sat}%, ${Math.max(36, light - 10)}%, ${peakAlpha * 0.14})`);
    grad.addColorStop(1, `hsla(${hue}, ${sat}%, ${Math.max(30, light - 14)}%, 0)`);

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    return canvas;
  }

  private createClusterCanvas(size: number): HTMLCanvasElement {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return canvas;

    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, 'rgba(32, 210, 178, 0.065)');
    grad.addColorStop(0.45, 'rgba(20, 160, 155, 0.032)');
    grad.addColorStop(1, 'rgba(10, 80, 95, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    return canvas;
  }
}
