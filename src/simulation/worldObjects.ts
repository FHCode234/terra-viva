import type {
  BiomeType,
  Creature,
  SeasonState,
  WorldInteractable,
  WorldInteractableKind,
} from './types.ts';
import type { WorldMap } from './worldMap.ts';

export interface GripCapabilityHint {
  canUseTools: boolean;
  shortLabel: string;
}

export class WorldObjectSystem {
  objects: WorldInteractable[] = [];
  private nextId = 1;

  reset(worldMap: WorldMap): void {
    this.objects = [];
    this.nextId = 1;

    const areaScale = Math.max(0.75, Math.min(2.8, (worldMap.width * worldMap.height) / (1280 * 720)));

    this.placeKind(
      worldMap,
      'shelter_cave',
      Math.round(6 * areaScale),
      ['mountain', 'forest', 'savanna', 'valley', 'desert'],
      14,
      1,
      95,
    );
    this.placeKind(
      worldMap,
      'berry_grove',
      Math.round(8 * areaScale),
      ['grassland', 'valley', 'forest', 'savanna'],
      11,
      4,
      78,
    );
    this.placeKind(
      worldMap,
      'fallen_log',
      Math.round(5 * areaScale),
      ['forest', 'swamp', 'valley', 'grassland'],
      12,
      3,
      80,
    );
    this.placeKind(
      worldMap,
      'mineral_spring',
      Math.max(4, Math.round(3 * areaScale)),
      ['valley', 'savanna', 'desert', 'grassland'],
      13,
      2,
      165,
    );
    this.placeKind(
      worldMap,
      'tool_stones',
      Math.round(6 * areaScale),
      ['mountain', 'savanna', 'valley', 'beach', 'forest'],
      10,
      3,
      90,
    );
  }

  private placeKind(
    worldMap: WorldMap,
    kind: WorldInteractableKind,
    count: number,
    biomes: readonly BiomeType[],
    radius: number,
    maxCharges: number,
    minDist: number,
  ): void {
    const minDistSq = minDist * minDist;
    const tries = count * 8;
    let placed = 0;

    for (let i = 0; i < tries && placed < count; i++) {
      const pt = worldMap.findRandomPointInBiomes(biomes, 90);
      const biome = worldMap.getBiomeAt(pt.x, pt.y);
      if (!worldMap.isLandBiome(biome)) continue;

      let blocked = false;
      for (let j = 0; j < this.objects.length; j++) {
        const o = this.objects[j];
        const dx = o.x - pt.x;
        const dy = o.y - pt.y;
        const reqSq = o.kind === kind ? minDistSq : 36 * 36;
        if (dx * dx + dy * dy < reqSq) {
          blocked = true;
          break;
        }
      }
      if (blocked) continue;

      this.objects.push({
        id: this.nextId++,
        kind,
        x: pt.x,
        y: pt.y,
        radius,
        biome,
        charges: maxCharges,
        maxCharges,
        regenTimer: 0,
        cooldownSec: 0,
      });
      placed++;
    }
  }

  resizePositions(scaleX: number, scaleY: number, worldMap: WorldMap): void {
    for (let i = 0; i < this.objects.length; i++) {
      const obj = this.objects[i];
      obj.x = Math.min(worldMap.width - 24, Math.max(24, obj.x * scaleX));
      obj.y = Math.min(worldMap.height - 24, Math.max(24, obj.y * scaleY));
      obj.biome = worldMap.getBiomeAt(obj.x, obj.y);
    }
  }

  step(dt: number, season: SeasonState): void {
    const rechargeRate =
      season.id === 'winter' ? 0.45 : season.id === 'spring' ? 1.25 : 1.0;

    for (let i = 0; i < this.objects.length; i++) {
      const obj = this.objects[i];
      if (obj.cooldownSec > 0) {
        obj.cooldownSec = Math.max(0, obj.cooldownSec - dt);
      }
      if (obj.charges < obj.maxCharges) {
        const interval =
          obj.kind === 'berry_grove'
            ? 24
            : obj.kind === 'mineral_spring'
              ? 18
              : 28;
        obj.regenTimer += dt * rechargeRate;
        if (obj.regenTimer >= interval) {
          obj.regenTimer = 0;
          obj.charges = Math.min(obj.maxCharges, obj.charges + 1);
        }
      }
    }
  }

  findNearest(
    x: number,
    y: number,
    maxDist: number,
    kinds?: readonly WorldInteractableKind[],
  ): { obj: WorldInteractable; dist: number } | null {
    let best: WorldInteractable | null = null;
    let bestDistSq = maxDist * maxDist;

    for (let i = 0; i < this.objects.length; i++) {
      const o = this.objects[i];
      if (kinds && !kinds.includes(o.kind)) continue;
      if (Math.abs(o.x - x) > maxDist || Math.abs(o.y - y) > maxDist) continue;
      const dSq = (o.x - x) ** 2 + (o.y - y) ** 2;
      if (dSq <= bestDistSq) {
        bestDistSq = dSq;
        best = o;
      }
    }

    return best ? { obj: best, dist: Math.sqrt(bestDistSq) } : null;
  }

  static getLabel(kind: WorldInteractableKind): string {
    switch (kind) {
      case 'shelter_cave':
        return 'Schutzhöhle';
      case 'berry_grove':
        return 'Beerenstrauch';
      case 'fallen_log':
        return 'Hohler Baumstamm';
      case 'mineral_spring':
        return 'Mineralquelle';
      case 'tool_stones':
        return 'Werkzeugsteine';
    }
  }

  static getIcon(kind: WorldInteractableKind): string {
    switch (kind) {
      case 'shelter_cave':
        return '🪨';
      case 'berry_grove':
        return '🫐';
      case 'fallen_log':
        return '🪵';
      case 'mineral_spring':
        return '♨';
      case 'tool_stones':
        return '🪨';
    }
  }

  static getPromptHint(
    obj: WorldInteractable,
    c: Creature,
    grip: GripCapabilityHint,
  ): string {
    switch (obj.kind) {
      case 'shelter_cave':
        if (c.shelteredInId === obj.id) return '[Q] Höhle verlassen';
        return c.traits.radius <= 14.5
          ? '[Q] In Schutzhöhle kriechen (Schutz vor Jägern)'
          : 'Schutzhöhle (du bist zu groß für diese Höhle)';
      case 'berry_grove':
        return obj.charges > 0
          ? `[Q] Beerenstrauch schütteln (${obj.charges}/${obj.maxCharges})`
          : 'Beerenstrauch (wächst bald nach)';
      case 'fallen_log':
        if (c.shelteredInId === obj.id) return '[Q] Baumstamm verlassen';
        return c.traits.radius <= 9.2
          ? '[Q] In hohlem Stamm verstecken / stöbern'
          : obj.charges > 0
            ? `[Q] Rinde aufbrechen (${obj.charges}/${obj.maxCharges})`
            : 'Hohler Baumstamm (abgesucht)';
      case 'mineral_spring':
        return obj.cooldownSec <= 0
          ? '[Q] Aus Mineralquelle trinken & heilen'
          : `Mineralquelle erholt sich (${Math.ceil(obj.cooldownSec)}s)`;
      case 'tool_stones':
        return grip.canUseTools
          ? '[Q] Werkzeug-Stein aufnehmen / Nuss knacken'
          : 'Werkzeugsteine (benötigt Greifhände Stufe 5)';
    }
  }
}
