import type { SeasonId, SeasonState } from './types.ts';

export const YEAR_DURATION = 120; // 30s per season

export function seasonLabel(id: SeasonId): string {
  switch (id) {
    case 'spring':
      return 'Frühling';
    case 'summer':
      return 'Sommer';
    case 'autumn':
      return 'Herbst';
    case 'winter':
      return 'Winter';
  }
}

export class SeasonController {
  state: SeasonState;

  constructor() {
    this.state = this.computeState(0);
  }

  update(simTime: number): SeasonState {
    this.state = this.computeState(simTime);
    return this.state;
  }

  private computeState(simTime: number): SeasonState {
    const year = Math.floor(simTime / YEAR_DURATION) + 1;
    const yearProgress = (simTime % YEAR_DURATION) / YEAR_DURATION;

    let id: SeasonId;
    let seasonProgress: number;
    if (yearProgress < 0.25) {
      id = 'spring';
      seasonProgress = yearProgress / 0.25;
    } else if (yearProgress < 0.5) {
      id = 'summer';
      seasonProgress = (yearProgress - 0.25) / 0.25;
    } else if (yearProgress < 0.75) {
      id = 'autumn';
      seasonProgress = (yearProgress - 0.5) / 0.25;
    } else {
      id = 'winter';
      seasonProgress = (yearProgress - 0.75) / 0.25;
    }

    // Smooth sinusoidal climate curve: Spring ~14°C -> Summer ~26°C -> Autumn ~10°C -> Winter ~-5°C
    const wave = Math.sin(yearProgress * Math.PI * 2);
    const temperatureC = Math.round((10.5 + 15.5 * wave) * 10) / 10;
    const waterTempC = Math.round((11.5 + 7.5 * Math.sin((yearProgress - 0.05) * Math.PI * 2)) * 10) / 10;

    // Seasonal resource multipliers
    const landGrowthMult =
      id === 'spring'
        ? 1.45
        : id === 'summer'
          ? 1.2
          : id === 'autumn'
            ? 0.92
            : 0.48;

    const waterGrowthMult =
      id === 'spring'
        ? 1.35
        : id === 'summer'
          ? 1.12
          : id === 'autumn'
            ? 0.95
            : 0.58;

    const nectarMult =
      id === 'spring'
        ? 1.65
        : id === 'summer'
          ? 1.35
          : id === 'autumn'
            ? 0.5
            : 0.26;

    // Smooth snow expansion in late autumn -> mid-winter -> early spring melt
    let snowCoverage = 0;
    if (yearProgress >= 0.68) {
      const t = Math.min(1, (yearProgress - 0.68) / 0.16);
      snowCoverage = t * t * (3 - 2 * t);
    } else if (yearProgress <= 0.12) {
      const t = 1 - yearProgress / 0.12;
      snowCoverage = t * t * (3 - 2 * t);
    }

    return {
      id,
      year,
      yearProgress,
      seasonProgress,
      temperatureC,
      waterTempC,
      landGrowthMult,
      waterGrowthMult,
      nectarMult,
      snowCoverage,
    };
  }
}
