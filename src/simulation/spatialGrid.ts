export interface Positioned {
  x: number;
  y: number;
}

export class SpatialGrid<T extends Positioned> {
  private readonly cellSize: number;
  private cols = 1;
  private rows = 1;
  private buckets: T[][] = [];
  private usedIndices: number[] = [];

  constructor(width: number, height: number, cellSize = 80) {
    this.cellSize = cellSize;
    this.resize(width, height);
  }

  resize(width: number, height: number): void {
    const nextCols = Math.max(1, Math.ceil(width / this.cellSize));
    const nextRows = Math.max(1, Math.ceil(height / this.cellSize));
    if (nextCols === this.cols && nextRows === this.rows && this.buckets.length === nextCols * nextRows) {
      return;
    }
    this.cols = nextCols;
    this.rows = nextRows;
    const total = this.cols * this.rows;
    this.buckets = new Array<T[]>(total);
    for (let i = 0; i < total; i++) {
      this.buckets[i] = [];
    }
    this.usedIndices.length = 0;
  }

  clear(): void {
    for (let i = 0; i < this.usedIndices.length; i++) {
      this.buckets[this.usedIndices[i]].length = 0;
    }
    this.usedIndices.length = 0;
  }

  insert(item: T): void {
    let cx = Math.floor(item.x / this.cellSize);
    let cy = Math.floor(item.y / this.cellSize);
    if (cx < 0) cx = 0;
    else if (cx >= this.cols) cx = this.cols - 1;
    if (cy < 0) cy = 0;
    else if (cy >= this.rows) cy = this.rows - 1;

    const idx = cy * this.cols + cx;
    const bucket = this.buckets[idx];
    if (bucket.length === 0) {
      this.usedIndices.push(idx);
    }
    bucket.push(item);
  }

  queryRadius(x: number, y: number, radius: number, out: T[]): T[] {
    out.length = 0;
    const minCx = Math.max(0, Math.floor((x - radius) / this.cellSize));
    const maxCx = Math.min(this.cols - 1, Math.floor((x + radius) / this.cellSize));
    const minCy = Math.max(0, Math.floor((y - radius) / this.cellSize));
    const maxCy = Math.min(this.rows - 1, Math.floor((y + radius) / this.cellSize));
    const rSq = radius * radius;

    for (let cy = minCy; cy <= maxCy; cy++) {
      const rowOffset = cy * this.cols;
      for (let cx = minCx; cx <= maxCx; cx++) {
        const bucket = this.buckets[rowOffset + cx];
        for (let i = 0; i < bucket.length; i++) {
          const item = bucket[i];
          const dx = item.x - x;
          const dy = item.y - y;
          if (dx * dx + dy * dy <= rSq) {
            out.push(item);
          }
        }
      }
    }
    return out;
  }
}
