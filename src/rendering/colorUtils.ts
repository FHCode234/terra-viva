import type { BodyPlan, FoodKind, SeasonId, SpeciesVisualStyle } from '../simulation/types.ts';

export function clamp(value: number, min: number, max: number): number {
  return value < min ? min : value > max ? max : value;
}

export function creatureHue(diet: number, hueShift: number): number {
  const base = 156 - clamp(diet, 0, 1) * 144;
  const raw = base + hueShift * 48;
  return ((raw % 360) + 360) % 360;
}

export function creatureCssColor(
  diet: number,
  hueShift: number,
  lightness = 60,
  alpha = 1,
  saturation = 78
): string {
  const h = Math.round(creatureHue(diet, hueShift));
  return alpha >= 1
    ? `hsl(${h} ${saturation}% ${lightness}%)`
    : `hsl(${h} ${saturation}% ${lightness}% / ${alpha.toFixed(3)})`;
}

export function speciesPrimaryColor(
  style: SpeciesVisualStyle,
  alpha = 1,
  lightOffset = 0,
): string {
  const l = clamp(Math.round(style.lightness + lightOffset), 16, 86);
  return alpha >= 1
    ? `hsl(${style.primaryHue} ${style.saturation}% ${l}%)`
    : `hsl(${style.primaryHue} ${style.saturation}% ${l}% / ${alpha.toFixed(3)})`;
}

export function speciesAccentColor(style: SpeciesVisualStyle, alpha = 1): string {
  const s = Math.min(96, style.saturation + 10);
  const l = clamp(style.lightness + 10, 22, 82);
  return alpha >= 1
    ? `hsl(${style.accentHue} ${s}% ${l}%)`
    : `hsl(${style.accentHue} ${s}% ${l}% / ${alpha.toFixed(3)})`;
}

export function bodyPlanLabel(plan: BodyPlan): string {
  switch (plan) {
    case 'microbe':
      return 'Einzeller';
    case 'fish':
      return 'Fisch';
    case 'amphibian':
      return 'Amphibie';
    case 'insect':
      return 'Insekt';
    case 'land_vertebrate':
      return 'Landtier';
    case 'flier':
      return 'Flugtier';
  }
}

export function bodyPlanColor(plan: BodyPlan): string {
  switch (plan) {
    case 'microbe':
      return '#34d399';
    case 'fish':
      return '#38bdf8';
    case 'amphibian':
      return '#2dd4bf';
    case 'insect':
      return '#facc15';
    case 'land_vertebrate':
      return '#fb923c';
    case 'flier':
      return '#bae6fd';
  }
}

export function dietLabel(diet: number): string {
  if (diet < 0.28) return 'Pflanzenfresser';
  if (diet < 0.62) return 'Allesfresser';
  return 'Jäger';
}

export function seasonColor(id: SeasonId): string {
  switch (id) {
    case 'spring':
      return '#4ade80';
    case 'summer':
      return '#fbbf24';
    case 'autumn':
      return '#fb923c';
    case 'winter':
      return '#7dd3fc';
  }
}

export function foodColor(kind: FoodKind): { fill: string; glow: string } {
  switch (kind) {
    case 'plankton':
      return { fill: 'rgba(110, 243, 214, 0.92)', glow: 'rgba(56, 189, 248, 0.35)' };
    case 'kelp':
      return { fill: 'rgba(34, 197, 154, 0.92)', glow: 'rgba(16, 185, 129, 0.35)' };
    case 'nectar':
      return { fill: 'rgba(253, 224, 71, 0.95)', glow: 'rgba(250, 204, 21, 0.42)' };
    case 'berries':
      return { fill: 'rgba(217, 70, 239, 0.94)', glow: 'rgba(232, 121, 249, 0.36)' };
    case 'flora':
      return { fill: 'rgba(132, 225, 92, 0.92)', glow: 'rgba(74, 222, 128, 0.32)' };
    case 'fruit':
      return { fill: 'rgba(249, 115, 22, 0.94)', glow: 'rgba(251, 146, 60, 0.34)' };
    case 'canopy_leaves':
      return { fill: 'rgba(22, 163, 74, 0.94)', glow: 'rgba(74, 222, 128, 0.36)' };
    case 'detritus':
      return { fill: 'rgba(232, 148, 92, 0.9)', glow: 'rgba(217, 119, 6, 0.30)' };
    case 'carrion':
      return { fill: 'rgba(185, 76, 82, 0.92)', glow: 'rgba(159, 54, 62, 0.28)' };
  }
}
