import type { ActiveWorldEvent, WorldEventKind } from './types.ts';

export interface EventModifiers {
  waterFoodMult: number;
  landFoodMult: number;
  nectarFoodMult: number;
  tempOffsetC: number;
  mutationBoost: number;
}

const EVENT_METADATA: Record<
  Exclude<WorldEventKind, 'none'>,
  {
    name: string;
    description: string;
    durationSec: number;
    waterFoodMult: number;
    landFoodMult: number;
    nectarFoodMult: number;
    tempOffsetC: number;
    mutationBoost: number;
  }
> = {
  algal_bloom: {
    name: 'Algenblüte',
    description: 'Nährstoffschub lässt Küsten-Plankton stark wachsen.',
    durationSec: 22,
    waterFoodMult: 2.25,
    landFoodMult: 1.0,
    nectarFoodMult: 1.0,
    tempOffsetC: 1,
    mutationBoost: 1.0,
  },
  monsoon: {
    name: 'Monsunregen',
    description: 'Starker Regen belebt Wälder, Wiesen und Amphibien.',
    durationSec: 24,
    waterFoodMult: 1.15,
    landFoodMult: 1.85,
    nectarFoodMult: 1.4,
    tempOffsetC: -2,
    mutationBoost: 1.0,
  },
  drought: {
    name: 'Hitzewelle',
    description: 'Trockenheit begünstigt effiziente Savannen- und Insektenarten.',
    durationSec: 20,
    waterFoodMult: 0.9,
    landFoodMult: 0.45,
    nectarFoodMult: 0.55,
    tempOffsetC: 9,
    mutationBoost: 1.05,
  },
  cold_snap: {
    name: 'Kälteeinbruch',
    description: 'Plötzlicher Frost prüft Fell, Gefieder, Migration und Winterschlaf.',
    durationSec: 18,
    waterFoodMult: 0.8,
    landFoodMult: 0.45,
    nectarFoodMult: 0.2,
    tempOffsetC: -11,
    mutationBoost: 1.05,
  },
  meteor_surge: {
    name: 'Meteoritenschauer',
    description: 'Mineralischer Impakt erhöht kurzzeitig die Mutationsrate.',
    durationSec: 18,
    waterFoodMult: 1.25,
    landFoodMult: 1.25,
    nectarFoodMult: 1.2,
    tempOffsetC: 2,
    mutationBoost: 1.75,
  },
};

const AUTO_EVENT_POOL: readonly Exclude<WorldEventKind, 'none'>[] = [
  'algal_bloom',
  'monsoon',
  'drought',
  'cold_snap',
  'meteor_surge',
];

export class WorldEventController {
  activeEvent: ActiveWorldEvent = {
    kind: 'none',
    name: '',
    description: '',
    remainingSec: 0,
    durationSec: 0,
    epicX: 0,
    epicY: 0,
  };

  private nextAutoTimer = 42;

  reset(): void {
    this.activeEvent = {
      kind: 'none',
      name: '',
      description: '',
      remainingSec: 0,
      durationSec: 0,
      epicX: 0,
      epicY: 0,
    };
    this.nextAutoTimer = 42 + Math.random() * 18;
  }

  triggerEvent(
    kind: Exclude<WorldEventKind, 'none'>,
    width: number,
    height: number,
    customX?: number,
    customY?: number,
  ): ActiveWorldEvent {
    const meta = EVENT_METADATA[kind];
    const epicX = customX ?? width * (0.25 + Math.random() * 0.5);
    const epicY = customY ?? height * (0.25 + Math.random() * 0.5);
    this.activeEvent = {
      kind,
      name: meta.name,
      description: meta.description,
      remainingSec: meta.durationSec,
      durationSec: meta.durationSec,
      epicX,
      epicY,
    };
    this.nextAutoTimer = 50 + Math.random() * 30;
    return this.activeEvent;
  }

  step(dt: number, width: number, height: number): ActiveWorldEvent | null {
    if (this.activeEvent.kind !== 'none') {
      this.activeEvent.remainingSec -= dt;
      if (this.activeEvent.remainingSec <= 0) {
        this.activeEvent = {
          kind: 'none',
          name: '',
          description: '',
          remainingSec: 0,
          durationSec: 0,
          epicX: 0,
          epicY: 0,
        };
      }
      return null;
    }

    this.nextAutoTimer -= dt;
    if (this.nextAutoTimer <= 0) {
      const pick = AUTO_EVENT_POOL[Math.floor(Math.random() * AUTO_EVENT_POOL.length)];
      return this.triggerEvent(pick, width, height);
    }
    return null;
  }

  getModifiers(): EventModifiers {
    if (this.activeEvent.kind === 'none') {
      return {
        waterFoodMult: 1,
        landFoodMult: 1,
        nectarFoodMult: 1,
        tempOffsetC: 0,
        mutationBoost: 1,
      };
    }
    const meta = EVENT_METADATA[this.activeEvent.kind];
    return {
      waterFoodMult: meta.waterFoodMult,
      landFoodMult: meta.landFoodMult,
      nectarFoodMult: meta.nectarFoodMult,
      tempOffsetC: meta.tempOffsetC,
      mutationBoost: meta.mutationBoost,
    };
  }
}
