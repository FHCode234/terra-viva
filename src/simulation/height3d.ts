import type { PlantEntity } from './types.ts';
import type { WorldMap } from './worldMap.ts';

export const SEA_LEVEL_ELEV = 0.47;
export const SEA_LEVEL_Y = 0;

/** Maps normalized WorldMap elevation [0, 1] into dramatic 3D Y world coordinates. */
export function elevationToWorldY(elev: number): number {
  if (elev < 0.28) {
    // Deep ocean floor: -22 to -11
    return -22 + (elev / 0.28) * 11;
  }
  if (elev < SEA_LEVEL_ELEV) {
    // Shallow water / lakes: -11 to -0.7
    return -11 + ((elev - 0.28) / (SEA_LEVEL_ELEV - 0.28)) * 10.3;
  }
  if (elev <= 0.76) {
    // Coastal beach, swamp, valley, grassland, forest, savanna, desert: +0.3 to +34
    return 0.3 + ((elev - SEA_LEVEL_ELEV) / (0.76 - SEA_LEVEL_ELEV)) * 33.7;
  }
  // Alpine peaks & ridges: +34 to +86
  return 34 + Math.min(1, (elev - 0.76) / 0.24) * 52;
}

/** Bilinear terrain elevation height (in 3D Y units) with smooth watering hole basins. */
export function sampleTerrainY(worldMap: WorldMap, x: number, y: number): number {
  const cs = worldMap.cellSize;
  const cols = worldMap.cols;
  const rows = worldMap.rows;
  const gx = Math.max(0, Math.min(cols - 1.001, x / cs));
  const gy = Math.max(0, Math.min(rows - 1.001, y / cs));

  const c0 = Math.floor(gx);
  const r0 = Math.floor(gy);
  const c1 = Math.min(cols - 1, c0 + 1);
  const r1 = Math.min(rows - 1, r0 + 1);
  const tx = gx - c0;
  const ty = gy - r0;

  const e00 = worldMap.elevation[r0 * cols + c0] ?? 0.35;
  const e10 = worldMap.elevation[r0 * cols + c1] ?? 0.35;
  const e01 = worldMap.elevation[r1 * cols + c0] ?? 0.35;
  const e11 = worldMap.elevation[r1 * cols + c1] ?? 0.35;

  const top = e00 + (e10 - e00) * tx;
  const bot = e01 + (e11 - e01) * tx;
  const elev = top + (bot - top) * ty;
  let wy = elevationToWorldY(elev);

  // Carve a subtle oasis basin around each watering hole
  for (let i = 0; i < worldMap.wateringHoles.length; i++) {
    const hole = worldMap.wateringHoles[i];
    const dx = x - hole.x;
    const dy = y - hole.y;
    const rim = hole.shoreRadius + 6;
    const dSq = dx * dx + dy * dy;
    if (dSq < rim * rim) {
      const dist = Math.sqrt(dSq);
      const t = 1 - dist / rim;
      const depthFactor = t * t * (3 - 2 * t);
      wy -= depthFactor * Math.min(5.2, Math.max(1.4, wy * 0.25 + 1.8));
    }
  }

  return wy;
}

/** Canopy height in 3D Y offset units above terrain for climbable trees. */
export function treeCanopyHeight(plant: Pick<PlantEntity, 'kind' | 'growth'>): number {
  if (plant.kind !== 'tree') return 0;
  return 10 + plant.growth * 24;
}

/** Converts 2D simulation coordinates (x, y) + vertical offset zOffset into Three.js world space. */
export function worldToThreeCoords(
  worldMap: WorldMap,
  x: number,
  y: number,
  zOffset: number,
  isSwimmerOrWater = false,
): { wx: number; wy: number; wz: number } {
  const wx = x - worldMap.width * 0.5;
  const wz = y - worldMap.height * 0.5;
  const groundY = sampleTerrainY(worldMap, x, y);

  let wy: number;
  if (isSwimmerOrWater) {
    // Keep underwater creatures comfortably between floor + 1.2 and just below water surface (0)
    const floorMin = groundY + 1.4;
    const surfaceMax = SEA_LEVEL_Y - 0.8;
    const desired = groundY < SEA_LEVEL_Y ? Math.max(floorMin, Math.min(surfaceMax, zOffset)) : groundY + zOffset;
    wy = desired;
  } else {
    wy = Math.max(SEA_LEVEL_Y + 0.35, groundY) + zOffset;
  }

  return { wx, wy, wz };
}
