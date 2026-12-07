import type { Creature, EvolutionFeatureId } from '../simulation/types.ts';
import { clamp, speciesAccentColor, speciesPrimaryColor } from './colorUtils.ts';
import type { GlowCache } from './glowCache.ts';

function hasFeat(c: Creature, id: EvolutionFeatureId): boolean {
  return c.traits.activeFeatures.includes(id);
}

export class CreatureRenderer {
  private readonly glowCache: GlowCache;

  constructor(glowCache: GlowCache) {
    this.glowCache = glowCache;
  }

  drawCreature(
    ctx: CanvasRenderingContext2D,
    c: Creature,
    isSelected: boolean,
    isSelectedSpecies: boolean,
    showVision: boolean,
    timeSec: number,
  ): void {
    const matScale = 0.62 + 0.38 * c.maturity;
    const r = Math.max(1.5, c.traits.radius * matScale);
    const style = c.speciesStyle;
    const hue = style.primaryHue;

    const bodyColor = speciesPrimaryColor(style);
    const darkColor = speciesPrimaryColor(style, 1, -22);
    const highlightColor = speciesPrimaryColor(style, 1, 18);
    const accentColor = speciesAccentColor(style);

    // Vision cone (optional or selected)
    if (showVision || isSelected) {
      this.drawVisionCone(ctx, c, hue, isSelected);
    }

    // Highlight kin belonging to currently selected species
    if (isSelectedSpecies && !isSelected) {
      ctx.save();
      ctx.strokeStyle = speciesAccentColor(style, 0.72);
      ctx.lineWidth = 1.25;
      ctx.setLineDash([2.5, 2.5]);
      ctx.beginPath();
      ctx.arc(c.x, c.y, Math.max(8, r * 1.75), 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Hurt or sprint halo
    if (c.hurtFlash > 0.05) {
      ctx.save();
      ctx.fillStyle = `rgba(248, 113, 113, ${(c.hurtFlash * 0.42).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(c.x, c.y, r * 1.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (c.sprintTimer > 0) {
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.heading);
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.48)';
      ctx.lineWidth = 1.4;
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.moveTo(-r * 1.1, i * r * 0.42);
        ctx.lineTo(-r * 2.4, i * r * 0.56);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Subtle bioluminescent ambient glow for microbes, deep fish, or selected
    if (c.bodyPlan === 'microbe' || hasFeat(c, 'biolum_lure') || isSelected) {
      const glowSprite = this.glowCache.getGlowSprite(hue);
      const gs = r * (c.bodyPlan === 'microbe' ? 3.0 : 3.6);
      ctx.save();
      ctx.globalAlpha = c.bodyPlan === 'microbe' ? 0.34 : isSelected ? 0.55 : 0.28;
      ctx.drawImage(glowSprite, c.x - gs * 0.5, c.y - gs * 0.5, gs, gs);
      ctx.restore();
    }

    // Ground/altitude shadow (strongest for fliers & land animals)
    if (c.bodyPlan !== 'microbe') {
      const shadowOffset = c.bodyPlan === 'flier' ? r * 1.35 : c.bodyPlan === 'fish' ? r * 0.25 : r * 0.42;
      ctx.save();
      ctx.translate(c.x + shadowOffset * 0.7, c.y + shadowOffset);
      ctx.rotate(c.heading);
      ctx.fillStyle = c.bodyPlan === 'flier' ? 'rgba(5, 10, 18, 0.26)' : 'rgba(5, 10, 18, 0.20)';
      ctx.beginPath();
      if (c.bodyPlan === 'flier') {
        ctx.ellipse(0, 0, r * 0.9, r * 1.65, 0, 0, Math.PI * 2);
      } else {
        ctx.ellipse(0, 0, r * 1.12 * style.bodyAspect, r * 0.65, 0, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(c.heading);

    // Ornamental courtship plumage/crest for expressive displays
    if (c.traits.canCourt && c.genome.display > 0.35 && c.bodyPlan !== 'microbe') {
      const flair = (c.sex === 'M' ? 1.15 : 0.72) * c.genome.display * (c.courtshipTimer > 0 ? 1.32 : 1.0);
      ctx.strokeStyle = speciesAccentColor(style, 0.85);
      ctx.lineWidth = Math.max(1.0, r * 0.15);
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.moveTo(-r * 0.55, i * r * 0.2);
        ctx.lineTo(-r * (0.95 + flair * 0.62), i * r * (0.38 + flair * 0.22));
        ctx.stroke();
      }
    }

    switch (c.bodyPlan) {
      case 'microbe':
        this.drawMicrobe(ctx, c, r, hue, bodyColor, highlightColor, accentColor, timeSec);
        break;
      case 'fish':
        this.drawFish(ctx, c, r, bodyColor, darkColor, highlightColor, accentColor);
        break;
      case 'amphibian':
        this.drawAmphibian(ctx, c, r, bodyColor, darkColor, highlightColor, accentColor);
        break;
      case 'insect':
        this.drawInsect(ctx, c, r, bodyColor, darkColor, highlightColor, accentColor);
        break;
      case 'land_vertebrate':
        this.drawLandVertebrate(ctx, c, r, bodyColor, darkColor, highlightColor, accentColor);
        break;
      case 'flier':
        this.drawFlier(ctx, c, r, bodyColor, darkColor, highlightColor, accentColor);
        break;
    }

    ctx.restore();

    // Hibernation, drowning, drinking, ambushing, courtship, nesting, or guarding status overlays
    if (c.isHibernating) {
      const pulse = 0.5 + 0.5 * Math.sin(timeSec * 2.4 + c.id);
      ctx.save();
      ctx.strokeStyle = `rgba(125, 211, 252, ${(0.35 + pulse * 0.35).toFixed(2)})`;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.arc(c.x, c.y, r * 1.55, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else if (c.behavior === 'drowning') {
      const wave = (timeSec * 2.6 + c.id * 0.3) % 1;
      ctx.save();
      ctx.strokeStyle = `rgba(186, 230, 253, ${((1 - wave) * 0.65).toFixed(2)})`;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(c.x, c.y, r * (1.2 + wave * 1.5), 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else if (c.behavior === 'drinking') {
      const sip = (timeSec * 2.0 + c.id * 0.25) % 1;
      ctx.save();
      ctx.strokeStyle = `rgba(56, 189, 248, ${((1 - sip) * 0.62).toFixed(2)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(c.x, c.y, r * (1.1 + sip * 0.9), 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else if (c.behavior === 'ambushing') {
      const stalk = 0.5 + 0.5 * Math.sin(timeSec * 3.8 + c.id);
      ctx.save();
      ctx.strokeStyle = `rgba(248, 113, 113, ${(0.35 + stalk * 0.32).toFixed(2)})`;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(c.x, c.y, r * 1.35, c.heading - 0.85, c.heading + 0.85);
      ctx.stroke();
      ctx.restore();
    } else if (c.behavior === 'courting' || c.courtshipTimer > 0.25) {
      const pulse = 0.5 + 0.5 * Math.sin(timeSec * 6.5 + c.id);
      ctx.save();
      ctx.strokeStyle = `rgba(244, 114, 182, ${(0.42 + pulse * 0.38).toFixed(2)})`;
      ctx.lineWidth = 1.35;
      ctx.beginPath();
      ctx.arc(c.x, c.y, r * (1.45 + pulse * 0.22), 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else if (c.behavior === 'guarding') {
      ctx.save();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.58)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(c.x, c.y, r * 1.5, -0.7, 0.7);
      ctx.arc(c.x, c.y, r * 1.5, Math.PI - 0.7, Math.PI + 0.7);
      ctx.stroke();
      ctx.restore();
    } else if (c.behavior === 'nesting') {
      ctx.save();
      ctx.strokeStyle = 'rgba(134, 239, 172, 0.55)';
      ctx.lineWidth = 1.25;
      ctx.setLineDash([2, 3]);
      ctx.beginPath();
      ctx.arc(c.x, c.y, r * 1.48, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    if (isSelected) {
      this.drawSelectionReticle(ctx, c, r, timeSec);
    }
  }

  private drawVisionCone(
    ctx: CanvasRenderingContext2D,
    c: Creature,
    hue: number,
    isSelected: boolean
  ): void {
    const startAngle = c.heading - c.traits.visionHalfAngle;
    const endAngle = c.heading + c.traits.visionHalfAngle;
    const dist = c.traits.visionPx;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(c.x, c.y);
    ctx.arc(c.x, c.y, dist, startAngle, endAngle);
    ctx.closePath();

    ctx.fillStyle = isSelected
      ? `hsla(${Math.round(hue)}, 85%, 65%, 0.13)`
      : `hsla(${Math.round(hue)}, 75%, 60%, 0.055)`;
    ctx.fill();

    if (isSelected) {
      ctx.strokeStyle = `hsla(${Math.round(hue)}, 90%, 72%, 0.38)`;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawSpeciesPattern(
    ctx: CanvasRenderingContext2D,
    c: Creature,
    cx: number,
    rx: number,
    ry: number,
    accentColor: string,
    darkColor: string,
    highlightColor: string,
  ): void {
    const pStyle = c.speciesStyle.patternStyle;
    ctx.save();
    if (pStyle === 0) {
      // Polka spots
      ctx.fillStyle = accentColor;
      for (const [ox, oy] of [
        [-rx * 0.36, -ry * 0.34],
        [-rx * 0.3, ry * 0.36],
        [rx * 0.14, -ry * 0.36],
        [rx * 0.14, ry * 0.34],
      ]) {
        ctx.beginPath();
        ctx.arc(cx + ox, oy, Math.max(0.9, ry * 0.24), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pStyle === 1) {
      // Contrast tiger stripes
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = Math.max(1.0, rx * 0.16);
      ctx.lineCap = 'round';
      for (let i = -1; i <= 1; i++) {
        const sx = cx + i * rx * 0.36;
        ctx.beginPath();
        ctx.moveTo(sx, -ry * 0.72);
        ctx.lineTo(sx - rx * 0.1, ry * 0.72);
        ctx.stroke();
      }
    } else if (pStyle === 2) {
      // Dorsal chevrons
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = Math.max(1.0, rx * 0.15);
      for (let i = -1; i <= 1; i++) {
        const sx = cx + i * rx * 0.34;
        ctx.beginPath();
        ctx.moveTo(sx - rx * 0.14, -ry * 0.56);
        ctx.lineTo(sx + rx * 0.15, 0);
        ctx.lineTo(sx - rx * 0.14, ry * 0.56);
        ctx.stroke();
      }
    } else if (pStyle === 3) {
      // Dorsal longitudinal racing stripe
      ctx.fillStyle = accentColor;
      ctx.beginPath();
      ctx.ellipse(cx, 0, rx * 0.72, ry * 0.26, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (pStyle === 4) {
      // Ringed ocelli (peacock spots)
      for (const oy of [-ry * 0.34, ry * 0.34]) {
        ctx.fillStyle = darkColor;
        ctx.beginPath();
        ctx.arc(cx - rx * 0.08, oy, Math.max(1.2, ry * 0.32), 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = accentColor;
        ctx.beginPath();
        ctx.arc(cx - rx * 0.08, oy, Math.max(0.7, ry * 0.16), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pStyle === 5) {
      // Bicolor contrast saddle patch
      ctx.fillStyle = accentColor;
      ctx.beginPath();
      ctx.ellipse(cx + rx * 0.24, 0, rx * 0.42, ry * 0.74, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (pStyle === 6) {
      // Geometric dorsal diamonds
      ctx.fillStyle = accentColor;
      for (const ox of [-rx * 0.32, rx * 0.22]) {
        const dx = cx + ox;
        ctx.beginPath();
        ctx.moveTo(dx + rx * 0.18, 0);
        ctx.lineTo(dx, -ry * 0.42);
        ctx.lineTo(dx - rx * 0.18, 0);
        ctx.lineTo(dx, ry * 0.42);
        ctx.closePath();
        ctx.fill();
      }
    } else {
      // Iridescent bright rim trim + dual dots
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = Math.max(0.95, ry * 0.2);
      ctx.beginPath();
      ctx.ellipse(cx, 0, rx * 0.78, ry * 0.74, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = highlightColor;
      ctx.beginPath();
      ctx.arc(cx, 0, Math.max(0.9, ry * 0.2), 0, Math.PI * 2);
      ctx.fill();
    }

    if (c.traits.hasMimicry) {
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = Math.max(1.0, ry * 0.18);
      ctx.beginPath();
      ctx.moveTo(cx - rx * 0.2, -ry * 0.75);
      ctx.lineTo(cx - rx * 0.2, ry * 0.75);
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawCrest(
    ctx: CanvasRenderingContext2D,
    c: Creature,
    headX: number,
    torsoX: number,
    r: number,
    accentColor: string,
  ): void {
    const crest = c.speciesStyle.crestStyle;
    if (crest === 0 || c.isHibernating) return;

    ctx.save();
    ctx.fillStyle = accentColor;
    ctx.strokeStyle = accentColor;
    if (crest === 1) {
      // Dorsal ridge fin
      ctx.beginPath();
      ctx.ellipse(torsoX, 0, r * 0.44, r * 0.14, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (crest === 2) {
      // Paired head ear/plume tufts
      for (const side of [-1, 1] as const) {
        ctx.beginPath();
        ctx.moveTo(headX - r * 0.05, side * r * 0.2);
        ctx.lineTo(headX - r * 0.34, side * r * 0.56);
        ctx.lineTo(headX + r * 0.12, side * r * 0.32);
        ctx.closePath();
        ctx.fill();
      }
    } else {
      // 3 spiky nape/back ridges
      for (let i = 0; i < 3; i++) {
        const sx = torsoX + (1 - i) * r * 0.28;
        ctx.beginPath();
        ctx.moveTo(sx + r * 0.12, 0);
        ctx.lineTo(sx - r * 0.12, -r * 0.34);
        ctx.lineTo(sx - r * 0.12, 0);
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.restore();
  }

  private drawMicrobe(
    ctx: CanvasRenderingContext2D,
    c: Creature,
    r: number,
    hue: number,
    bodyColor: string,
    highlightColor: string,
    accentColor: string,
    timeSec: number
  ): void {
    const aspect = c.speciesStyle.bodyAspect;
    // Undulating flagellum
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = Math.max(1, r * 0.22);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-r * 0.75 * aspect, 0);
    for (let i = 1; i <= 5; i++) {
      const fx = -r * (0.75 * aspect + i * 0.36);
      const fy = Math.sin(c.swimPhase - i * 0.72) * r * (0.18 + i * 0.08);
      ctx.lineTo(fx, fy);
    }
    ctx.stroke();

    // Cilia hair bristles around rim if cilia_propulsion or segmented
    if (hasFeat(c, 'cilia_propulsion') || c.genome.segmentation > 0.28) {
      ctx.strokeStyle = `hsla(${Math.round(hue)}, 85%, 78%, 0.56)`;
      ctx.lineWidth = 0.8;
      const bristles = 10;
      for (let i = 0; i < bristles; i++) {
        const a = (i / bristles) * Math.PI * 2;
        const wiggle = Math.sin(timeSec * 8 + i) * 0.16;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r * 0.92 * aspect, Math.sin(a) * r * 0.92);
        ctx.lineTo(Math.cos(a + wiggle) * r * 1.28 * aspect, Math.sin(a + wiggle) * r * 1.28);
        ctx.stroke();
      }
    }

    // Translucent cytoplasm membrane
    const squish = Math.sin(c.swimPhase * 0.7) * 0.08;
    ctx.fillStyle = speciesPrimaryColor(c.speciesStyle, 0.38);
    ctx.strokeStyle = bodyColor;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(0, 0, r * (1.06 + squish) * aspect, r * (0.88 - squish * 0.5), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Organelle vacuoles or green chloroplasts
    ctx.fillStyle = hasFeat(c, 'photosynthesis_plastids') ? '#4ade80' : highlightColor;
    ctx.beginPath();
    ctx.arc(-r * 0.28 * aspect, r * 0.25, r * 0.18, 0, Math.PI * 2);
    ctx.arc(r * 0.32 * aspect, -r * 0.22, r * 0.16, 0, Math.PI * 2);
    ctx.fill();

    // Pulsing nucleus
    if (hasFeat(c, 'cell_nucleus')) {
      const pulse = 1 + Math.sin(timeSec * 4 + c.id) * 0.12;
      ctx.fillStyle = accentColor;
      ctx.beginPath();
      ctx.arc(r * 0.05, 0, r * 0.38 * pulse, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private drawFish(
    ctx: CanvasRenderingContext2D,
    c: Creature,
    r: number,
    bodyColor: string,
    darkColor: string,
    highlightColor: string,
    accentColor: string,
  ): void {
    const aspect = c.speciesStyle.bodyAspect;
    const finSpread = hasFeat(c, 'fins_tail') ? 1.25 : 0.85;
    const w1 = Math.sin(c.swimPhase) * r * 0.22;
    const w2 = Math.sin(c.swimPhase - 0.9) * r * 0.42;

    // Pectoral fins with accent tip
    ctx.fillStyle = speciesAccentColor(c.speciesStyle, 0.72);
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(r * 0.22 * aspect, side * r * 0.38);
      ctx.quadraticCurveTo(
        -r * 0.12,
        side * r * (0.95 * finSpread),
        -r * 0.48,
        side * r * (0.68 * finSpread)
      );
      ctx.quadraticCurveTo(-r * 0.22, side * r * 0.42, r * 0.06, side * r * 0.28);
      ctx.fill();
    }

    // Species-specific caudal tail style (0=forked, 1=rounded fan paddle, 2=long ribbon)
    const tStyle = c.speciesStyle.tailStyle;
    const tailX = -r * (tStyle === 2 ? 1.72 : 1.48) * aspect;
    ctx.fillStyle = tStyle === 1 ? accentColor : darkColor;
    ctx.beginPath();
    ctx.moveTo(-r * 0.9 * aspect, w1);
    if (tStyle === 1) {
      ctx.quadraticCurveTo(tailX - r * 0.4, w2 - r * 0.55 * finSpread, tailX - r * 0.35, w2);
      ctx.quadraticCurveTo(tailX - r * 0.4, w2 + r * 0.55 * finSpread, -r * 0.9 * aspect, w1);
    } else {
      ctx.lineTo(tailX - r * 0.46, w2 - r * 0.54 * finSpread);
      ctx.lineTo(tailX - (tStyle === 2 ? r * 0.45 : r * 0.14), w2);
      ctx.lineTo(tailX - r * 0.46, w2 + r * 0.54 * finSpread);
    }
    ctx.closePath();
    ctx.fill();

    // Sleek tapered hydrofoil torso with crisp contrast outline
    ctx.fillStyle = bodyColor;
    ctx.strokeStyle = 'rgba(6, 12, 22, 0.56)';
    ctx.lineWidth = Math.max(0.85, r * 0.12);
    ctx.beginPath();
    ctx.moveTo(r * 1.18 * aspect, 0);
    ctx.bezierCurveTo(
      r * 0.72 * aspect,
      -r * 0.64,
      -r * 0.35 * aspect,
      -r * 0.52 + w1 * 0.5,
      -r * 1.05 * aspect,
      w1,
    );
    ctx.bezierCurveTo(
      -r * 0.35 * aspect,
      r * 0.52 + w1 * 0.5,
      r * 0.72 * aspect,
      r * 0.64,
      r * 1.18 * aspect,
      0,
    );
    ctx.fill();
    ctx.stroke();

    // Species marking pattern
    this.drawSpeciesPattern(ctx, c, 0, r * 0.78 * aspect, r * 0.44, accentColor, darkColor, highlightColor);

    // Spiny fins counter-defense
    if (hasFeat(c, 'spiny_fins')) {
      ctx.fillStyle = '#f8fafc';
      for (let i = -1; i <= 1; i++) {
        const sx = i * r * 0.32;
        ctx.beginPath();
        ctx.moveTo(sx + r * 0.1, w1 * 0.2);
        ctx.lineTo(sx - r * 0.12, -r * 0.62);
        ctx.lineTo(sx - r * 0.12, w1 * 0.2);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Dorsal armor scales if armor_shell active
    if (hasFeat(c, 'armor_shell')) {
      ctx.fillStyle = darkColor;
      ctx.strokeStyle = highlightColor;
      ctx.lineWidth = 0.8;
      for (let i = 0; i < 3; i++) {
        const px = r * (0.38 - i * 0.36);
        ctx.beginPath();
        ctx.ellipse(px, w1 * i * 0.15, r * 0.22, r * 0.34, 0, -Math.PI * 0.65, Math.PI * 0.65);
        ctx.fill();
        ctx.stroke();
      }
    }

    // Lateral line shimmer
    if (hasFeat(c, 'lateral_line')) {
      ctx.strokeStyle = highlightColor;
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(r * 0.55 * aspect, -r * 0.16);
      ctx.quadraticCurveTo(-r * 0.15, -r * 0.12 + w1 * 0.4, -r * 0.85 * aspect, w1);
      ctx.stroke();
    }

    this.drawCrest(ctx, c, r * 0.72 * aspect, -r * 0.1, r, accentColor);

    // Stalked glowing deep-sea lure
    if (hasFeat(c, 'biolum_lure')) {
      ctx.strokeStyle = highlightColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(r * 0.9 * aspect, 0);
      ctx.quadraticCurveTo(r * 1.35 * aspect, -r * 0.32, r * 1.62 * aspect, -r * 0.08);
      ctx.stroke();

      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath();
      ctx.arc(r * 1.64 * aspect, -r * 0.08, Math.max(1.5, r * 0.2), 0, Math.PI * 2);
      ctx.fill();
    }

    // Predatory jaw notch / teeth accent
    if (hasFeat(c, 'predation_jaws')) {
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(r * 1.05 * aspect, -r * 0.16);
      ctx.lineTo(r * 1.26 * aspect, 0);
      ctx.lineTo(r * 1.05 * aspect, r * 0.16);
      ctx.stroke();
    }

    this.drawEyes(ctx, c, r * 0.68 * aspect, r * 0.24, r * 0.15);
  }

  private drawAmphibian(
    ctx: CanvasRenderingContext2D,
    c: Creature,
    r: number,
    bodyColor: string,
    darkColor: string,
    highlightColor: string,
    accentColor: string,
  ): void {
    const aspect = c.speciesStyle.bodyAspect;
    const stride = Math.sin(c.swimPhase);
    const tailWag = Math.sin(c.swimPhase - 0.8) * r * 0.35;

    // 4 webbed sprawling limbs
    ctx.strokeStyle = darkColor;
    ctx.lineWidth = Math.max(1.4, r * 0.22);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    for (const [anchorX, phaseSign] of [
      [r * 0.28 * aspect, 1],
      [-r * 0.42 * aspect, -1],
    ] as const) {
      for (const side of [-1, 1] as const) {
        const swing = stride * phaseSign * side * r * 0.28;
        const kx = anchorX + swing * 0.5;
        const ky = side * r * 0.82;
        const fx = anchorX - r * 0.12 + swing;
        const fy = side * r * 1.18;

        ctx.beginPath();
        ctx.moveTo(anchorX, side * r * 0.26);
        ctx.lineTo(kx, ky);
        ctx.lineTo(fx, fy);
        ctx.stroke();

        ctx.fillStyle = accentColor;
        ctx.beginPath();
        ctx.arc(fx, fy, Math.max(1.2, r * 0.16), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Swimming tail (styled by tailStyle)
    const tStyle = c.speciesStyle.tailStyle;
    const tailLen = tStyle === 2 ? 1.92 : tStyle === 1 ? 1.48 : 1.72;
    ctx.fillStyle = tStyle === 1 ? accentColor : darkColor;
    ctx.beginPath();
    ctx.moveTo(-r * 0.65 * aspect, -r * 0.24);
    ctx.quadraticCurveTo(-r * 1.25 * aspect, tailWag * 0.6, -r * tailLen * aspect, tailWag);
    ctx.quadraticCurveTo(-r * 1.25 * aspect, tailWag * 0.6, -r * 0.65 * aspect, r * 0.24);
    ctx.fill();

    // Torso & head with contrast outline
    ctx.fillStyle = bodyColor;
    ctx.strokeStyle = 'rgba(6, 12, 22, 0.56)';
    ctx.lineWidth = Math.max(0.9, r * 0.12);
    ctx.beginPath();
    ctx.ellipse(-r * 0.12 * aspect, 0, r * 0.78 * aspect, r * 0.52, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(r * 0.66 * aspect, 0, r * 0.44, r * 0.42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    this.drawSpeciesPattern(ctx, c, -r * 0.12 * aspect, r * 0.66 * aspect, r * 0.42, accentColor, darkColor, highlightColor);

    if (hasFeat(c, 'spiny_fins')) {
      this.drawCrest(ctx, c, r * 0.66 * aspect, -r * 0.12 * aspect, r, '#f8fafc');
    } else {
      this.drawCrest(ctx, c, r * 0.66 * aspect, -r * 0.12 * aspect, r, accentColor);
    }

    // Aposematic poison spots
    if (hasFeat(c, 'venom_glands')) {
      ctx.fillStyle = '#fde047';
      for (const [sx, sy] of [
        [-r * 0.35, -r * 0.18],
        [-r * 0.35, r * 0.18],
        [r * 0.1, -r * 0.2],
        [r * 0.1, r * 0.2],
      ]) {
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(1.1, r * 0.14), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    this.drawEyes(ctx, c, r * 0.74 * aspect, r * 0.25, r * 0.17);
  }

  private drawInsect(
    ctx: CanvasRenderingContext2D,
    c: Creature,
    r: number,
    bodyColor: string,
    darkColor: string,
    highlightColor: string,
    accentColor: string,
  ): void {
    const isDrowning = c.behavior === 'drowning';
    const gaitFreq = isDrowning ? c.swimPhase * 3.4 : c.swimPhase * 1.4;

    // 6 Jointed chitin legs in alternating tripod gait
    ctx.strokeStyle = darkColor;
    ctx.lineWidth = Math.max(1.0, r * 0.15);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const anchors = [
      { x: r * 0.24, spread: 0.95, forwardBias: 0.38, tripod: 0 },
      { x: -r * 0.02, spread: 1.24, forwardBias: 0.04, tripod: 1 },
      { x: -r * 0.3, spread: 1.18, forwardBias: -0.45, tripod: 0 },
    ];

    for (const leg of anchors) {
      for (const side of [-1, 1] as const) {
        const tripodPhase = (leg.tripod + (side === 1 ? 1 : 0)) % 2;
        const swing = Math.sin(gaitFreq + tripodPhase * Math.PI) * r * (isDrowning ? 0.42 : 0.24);
        const kneeX = leg.x + r * leg.forwardBias * 0.55 + swing * 0.45;
        const kneeY = side * r * (leg.spread * 0.72);
        const footX = leg.x + r * leg.forwardBias + swing;
        const footY = side * r * (leg.spread * 1.16);

        ctx.beginPath();
        ctx.moveTo(leg.x, side * r * 0.22);
        ctx.lineTo(kneeX, kneeY);
        ctx.lineTo(footX, footY);
        ctx.stroke();
      }
    }

    // Curving antennae tinted with accent color
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = Math.max(0.85, r * 0.1);
    const antTwitch = Math.sin(c.swimPhase * 1.6) * r * 0.1;
    for (const side of [-1, 1] as const) {
      ctx.beginPath();
      ctx.moveTo(r * 0.78, side * r * 0.14);
      ctx.quadraticCurveTo(
        r * 1.18,
        side * r * 0.38 + antTwitch,
        r * 1.38,
        side * r * 0.28 + antTwitch * 1.3
      );
      ctx.stroke();
    }

    // Abdomen (rear oval with species marking)
    ctx.fillStyle = darkColor;
    ctx.strokeStyle = 'rgba(6, 12, 22, 0.56)';
    ctx.lineWidth = Math.max(0.75, r * 0.1);
    ctx.beginPath();
    ctx.ellipse(-r * 0.72, 0, r * 0.58 * c.speciesStyle.bodyAspect, r * 0.44, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    this.drawSpeciesPattern(ctx, c, -r * 0.72, r * 0.48, r * 0.34, accentColor, darkColor, highlightColor);

    // Venom stinger tip if venomous
    if (hasFeat(c, 'venom_glands')) {
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(-r * 1.24, -r * 0.1);
      ctx.lineTo(-r * 1.54, 0);
      ctx.lineTo(-r * 1.24, r * 0.1);
      ctx.closePath();
      ctx.fill();
    }

    // Thorax
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.ellipse(r * 0.04, 0, r * 0.38, r * 0.34, 0, 0, Math.PI * 2);
    ctx.fill();

    // Translucent buzzing insect wings if active
    if (hasFeat(c, 'wings_gliding') || c.genome.wings > 0.52) {
      const buzz = Math.sin(c.swimPhase * 3.8) * 0.14;
      ctx.fillStyle = 'rgba(236, 254, 255, 0.36)';
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 0.7;
      for (const side of [-1, 1] as const) {
        ctx.save();
        ctx.translate(-r * 0.04, side * r * 0.15);
        ctx.rotate(side * (0.42 + buzz));
        ctx.beginPath();
        ctx.ellipse(-r * 0.42, side * r * 0.46, r * 0.68, r * 0.25, side * -0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    // Head + mandibles
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.arc(r * 0.6, 0, r * 0.3, 0, Math.PI * 2);
    ctx.fill();

    if (hasFeat(c, 'predation_jaws') || hasFeat(c, 'chitin_mandibles')) {
      ctx.strokeStyle = hasFeat(c, 'chitin_mandibles') ? accentColor : '#fde68a';
      ctx.lineWidth = Math.max(1.1, r * 0.15);
      for (const side of [-1, 1] as const) {
        ctx.beginPath();
        ctx.moveTo(r * 0.82, side * r * 0.14);
        ctx.quadraticCurveTo(r * 1.12, side * r * 0.26, r * 1.18, side * r * 0.04);
        ctx.stroke();
      }
    }

    // Compound eyes
    ctx.fillStyle = c.genome.diet > 0.55 ? '#ef4444' : '#0f172a';
    ctx.beginPath();
    ctx.arc(r * 0.72, -r * 0.21, Math.max(1.0, r * 0.13), 0, Math.PI * 2);
    ctx.arc(r * 0.72, r * 0.21, Math.max(1.0, r * 0.13), 0, Math.PI * 2);
    ctx.fill();
  }

  private drawLandVertebrate(
    ctx: CanvasRenderingContext2D,
    c: Creature,
    r: number,
    bodyColor: string,
    darkColor: string,
    highlightColor: string,
    accentColor: string,
  ): void {
    const aspect = c.speciesStyle.bodyAspect;
    const stride = c.isHibernating ? 0 : Math.sin(c.swimPhase);
    const bodyStretch = c.isHibernating ? 0.78 : aspect;

    // 4 stepping quadruped legs
    ctx.strokeStyle = darkColor;
    ctx.lineWidth = Math.max(1.5, r * 0.25);
    ctx.lineCap = 'round';
    if (!c.isHibernating) {
      for (const [anchorX, phaseSign] of [
        [r * 0.38 * bodyStretch, 1],
        [-r * 0.42 * bodyStretch, -1],
      ] as const) {
        for (const side of [-1, 1] as const) {
          const swing = stride * phaseSign * side * r * 0.3;
          ctx.beginPath();
          ctx.moveTo(anchorX, side * r * 0.32);
          ctx.lineTo(anchorX + swing, side * r * 0.96);
          ctx.stroke();
        }
      }
    }

    // Distinct tail silhouette by species tailStyle
    const tStyle = c.speciesStyle.tailStyle;
    const tailEnd = tStyle === 2 ? 1.82 : tStyle === 1 ? 1.32 : 1.48;
    const tailWag = c.isHibernating ? r * 0.38 : Math.sin(c.swimPhase * 0.7) * r * 0.25;
    ctx.strokeStyle = darkColor;
    ctx.lineWidth = Math.max(1.2, r * (tStyle === 1 ? 0.32 : 0.2));
    ctx.beginPath();
    ctx.moveTo(-r * 0.75 * bodyStretch, 0);
    ctx.quadraticCurveTo(
      -r * 1.15 * bodyStretch,
      tailWag * 0.8,
      -r * tailEnd * bodyStretch,
      c.isHibernating ? r * 0.55 : tailWag,
    );
    ctx.stroke();
    if (tStyle === 2 && !c.isHibernating) {
      ctx.fillStyle = accentColor;
      ctx.beginPath();
      ctx.arc(-r * tailEnd * bodyStretch, tailWag, Math.max(1.4, r * 0.18), 0, Math.PI * 2);
      ctx.fill();
    }

    // Warm fur outer rim if fur_plumage evolved
    if (hasFeat(c, 'fur_plumage')) {
      ctx.fillStyle = darkColor;
      ctx.beginPath();
      ctx.ellipse(-r * 0.08, 0, r * 1.04 * bodyStretch, r * 0.74, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Main muscular torso with contrast outline
    ctx.fillStyle = bodyColor;
    ctx.strokeStyle = 'rgba(6, 12, 22, 0.56)';
    ctx.lineWidth = Math.max(1.0, r * 0.12);
    ctx.beginPath();
    ctx.ellipse(-r * 0.08, 0, r * 0.92 * bodyStretch, r * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Distinct 8-style species coat markings (always rendered!)
    this.drawSpeciesPattern(ctx, c, -r * 0.08, r * 0.78 * bodyStretch, r * 0.48, accentColor, darkColor, highlightColor);

    // Dorsal bony armor plates
    if (hasFeat(c, 'armor_shell')) {
      ctx.fillStyle = darkColor;
      ctx.strokeStyle = highlightColor;
      ctx.lineWidth = 0.9;
      for (let i = 0; i < 3; i++) {
        const px = r * (0.34 - i * 0.38) * bodyStretch;
        ctx.beginPath();
        ctx.ellipse(px, 0, r * 0.22, r * 0.44, 0, -Math.PI * 0.65, Math.PI * 0.65);
        ctx.fill();
        ctx.stroke();
      }
    }

    // Head + distinct species crest/ears
    const headX = c.isHibernating ? r * 0.45 : r * 0.86 * bodyStretch;
    const headY = c.isHibernating ? r * 0.28 : 0;

    ctx.fillStyle = bodyColor;
    ctx.strokeStyle = 'rgba(6, 12, 22, 0.56)';
    ctx.beginPath();
    ctx.ellipse(headX, headY, r * 0.44, r * 0.38, c.isHibernating ? 0.7 : 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    this.drawCrest(ctx, c, headX, -r * 0.08, r, accentColor);

    // Defensive horns or branched antlers
    if (hasFeat(c, 'horns_antlers') && !c.isHibernating) {
      ctx.strokeStyle = '#f1f5f9';
      ctx.lineWidth = Math.max(1.3, r * 0.18);
      ctx.lineCap = 'round';
      for (const side of [-1, 1] as const) {
        ctx.beginPath();
        ctx.moveTo(headX + r * 0.08, side * r * 0.24);
        ctx.quadraticCurveTo(headX + r * 0.56, side * r * 0.64, headX + r * 0.24, side * r * 0.88);
        ctx.stroke();
      }
    }

    // Fangs / snout highlight
    if (hasFeat(c, 'predation_jaws') && !c.isHibernating) {
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.arc(headX + r * 0.36, -r * 0.12, Math.max(1, r * 0.09), 0, Math.PI * 2);
      ctx.arc(headX + r * 0.36, r * 0.12, Math.max(1, r * 0.09), 0, Math.PI * 2);
      ctx.fill();
    }

    if (!c.isHibernating) {
      this.drawEyes(ctx, c, headX + r * 0.14, r * 0.2, r * 0.13);
    }
  }

  private drawFlier(
    ctx: CanvasRenderingContext2D,
    c: Creature,
    r: number,
    bodyColor: string,
    darkColor: string,
    highlightColor: string,
    accentColor: string,
  ): void {
    const aspect = c.speciesStyle.bodyAspect;
    const flap = Math.sin(c.swimPhase * 1.35);
    const wingSpan = r * (2.25 + flap * 0.42);
    const sweepBack = -r * (0.45 - flap * 0.22);

    // Wide feathered/membranous wings with species accent bars
    ctx.fillStyle = bodyColor;
    ctx.strokeStyle = darkColor;
    ctx.lineWidth = 1;
    for (const side of [-1, 1] as const) {
      ctx.beginPath();
      ctx.moveTo(r * 0.34, side * r * 0.14);
      ctx.quadraticCurveTo(
        r * 0.18,
        side * wingSpan * 0.72,
        sweepBack - r * 0.55,
        side * wingSpan
      );
      ctx.quadraticCurveTo(
        -r * 0.48,
        side * wingSpan * 0.45,
        -r * 0.45,
        side * r * 0.2
      );
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Accent wing band
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = Math.max(1.0, r * 0.16);
      ctx.beginPath();
      ctx.moveTo(r * 0.22, side * r * 0.22);
      ctx.lineTo(sweepBack - r * 0.42, side * wingSpan * 0.86);
      ctx.stroke();
      ctx.strokeStyle = darkColor;
      ctx.lineWidth = 1;
    }

    // Fanned tail feathers
    ctx.fillStyle = c.speciesStyle.tailStyle === 1 ? accentColor : darkColor;
    ctx.beginPath();
    ctx.moveTo(-r * 0.65, 0);
    ctx.lineTo(-r * 1.48 * aspect, -r * 0.44);
    ctx.lineTo(-r * 1.32 * aspect, 0);
    ctx.lineTo(-r * 1.48 * aspect, r * 0.44);
    ctx.closePath();
    ctx.fill();

    // Aerodynamic streamlined torso & crest
    ctx.fillStyle = highlightColor;
    ctx.beginPath();
    ctx.ellipse(r * 0.12, 0, r * 0.85 * aspect, r * 0.32, 0, 0, Math.PI * 2);
    ctx.fill();

    this.drawCrest(ctx, c, r * 0.54, r * 0.1, r * 0.85, accentColor);

    // Beak
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.moveTo(r * 0.92 * aspect, -r * 0.14);
    ctx.lineTo(r * (hasFeat(c, 'predation_jaws') ? 1.38 : 1.28) * aspect, 0);
    ctx.lineTo(r * 0.92 * aspect, r * 0.14);
    ctx.closePath();
    ctx.fill();

    this.drawEyes(ctx, c, r * 0.64 * aspect, r * 0.16, r * 0.11);
  }

  private drawEyes(
    ctx: CanvasRenderingContext2D,
    c: Creature,
    ex: number,
    ey: number,
    size: number
  ): void {
    const eyeScale = clamp(0.75 + c.genome.eyeLevel * 0.5, 0.7, 1.35);
    const er = Math.max(0.95, size * eyeScale);
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(ex, -ey, er, 0, Math.PI * 2);
    ctx.arc(ex, ey, er, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#090d16';
    ctx.beginPath();
    ctx.arc(ex + er * 0.25, -ey, er * 0.56, 0, Math.PI * 2);
    ctx.arc(ex + er * 0.25, ey, er * 0.56, 0, Math.PI * 2);
    ctx.fill();
  }

  private drawSelectionReticle(
    ctx: CanvasRenderingContext2D,
    c: Creature,
    r: number,
    timeSec: number,
  ): void {
    const reticleR = Math.max(10, r * 2.15) + Math.sin(timeSec * 4) * 1.4;
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(timeSec * 0.85);
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 4; i++) {
      const a0 = (i * Math.PI) / 2 + 0.2;
      const a1 = a0 + 0.72;
      ctx.beginPath();
      ctx.arc(0, 0, reticleR, a0, a1);
      ctx.stroke();
    }
    ctx.restore();
  }
}
