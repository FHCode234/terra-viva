import type { BodyPlan, SpeciesInfo } from '../simulation/types.ts';
import { clamp, speciesPrimaryColor } from './colorUtils.ts';

export interface PhyloNodeHitbox {
  speciesId: number;
  name: string;
  bodyPlan: BodyPlan;
  extinct: boolean;
  population: number;
  x: number;
  y: number;
  r: number;
}

export class PhyloTreeRenderer {
  render(
    canvas: HTMLCanvasElement,
    allSpecies: readonly SpeciesInfo[],
    simTime: number,
    selectedSpeciesId: number | null
  ): PhyloNodeHitbox[] {
    const rect = canvas.getBoundingClientRect();
    const cssWidth = Math.max(240, Math.round(rect.width || canvas.clientWidth || 300));
    const cssHeight = Math.max(160, Math.round(rect.height || canvas.clientHeight || 220));
    const dpr = clamp(window.devicePixelRatio || 1, 1, 2);

    const targetW = Math.round(cssWidth * dpr);
    const targetH = Math.round(cssHeight * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return [];

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssWidth, cssHeight);

    // Subtle dark slate backdrop matching HUD surfaces
    ctx.fillStyle = 'rgba(7, 13, 22, 0.72)';
    ctx.fillRect(0, 0, cssWidth, cssHeight);

    if (allSpecies.length === 0) {
      ctx.fillStyle = 'rgba(148, 163, 184, 0.7)';
      ctx.font = '11px system-ui, sans-serif';
      ctx.fillText('Noch keine Arten entstanden…', 14, 28);
      return [];
    }

    const byId = new Map<number, SpeciesInfo>();
    for (const sp of allSpecies) {
      byId.set(sp.id, sp);
    }

    // Select nodes to display: all living species + ancestor chains + notable extinct branches up to cap
    const includeIds = new Set<number>();
    const addWithAncestors = (sp: SpeciesInfo): void => {
      let cur: SpeciesInfo | undefined = sp;
      let guard = 0;
      while (cur && guard < 40) {
        includeIds.add(cur.id);
        cur = cur.parentSpeciesId !== null ? byId.get(cur.parentSpeciesId) : undefined;
        guard++;
      }
    };

    for (const sp of allSpecies) {
      if (!sp.extinct) {
        addWithAncestors(sp);
      }
    }

    const extinctSorted = allSpecies
      .filter((s) => s.extinct && !includeIds.has(s.id))
      .sort((a, b) => b.peakPopulation - a.peakPopulation || b.foundedTime - a.foundedTime);

    const maxNodes = 28;
    for (const sp of extinctSorted) {
      if (includeIds.size >= maxNodes) break;
      addWithAncestors(sp);
    }

    const visible = allSpecies.filter((s) => includeIds.has(s.id));
    const childrenMap = new Map<number | null, SpeciesInfo[]>();
    for (const sp of visible) {
      const parentKey =
        sp.parentSpeciesId !== null && includeIds.has(sp.parentSpeciesId) ? sp.parentSpeciesId : null;
      let list = childrenMap.get(parentKey);
      if (!list) {
        list = [];
        childrenMap.set(parentKey, list);
      }
      list.push(sp);
    }

    for (const list of childrenMap.values()) {
      list.sort((a, b) => a.foundedTime - b.foundedTime || a.id - b.id);
    }

    // Pre-order DFS produces a clean vertical layout without crossed branches
    const ordered: SpeciesInfo[] = [];
    const visit = (parentId: number | null): void => {
      const kids = childrenMap.get(parentId);
      if (!kids) return;
      for (const child of kids) {
        ordered.push(child);
        visit(child.id);
      }
    };
    visit(null);

    const padLeft = 14;
    const padRight = 84;
    const padTop = 16;
    const padBottom = 22;
    const plotW = Math.max(60, cssWidth - padLeft - padRight);
    const plotH = Math.max(40, cssHeight - padTop - padBottom);
    const maxTime = Math.max(15, simTime);

    const xForTime = (t: number): number => padLeft + (clamp(t, 0, maxTime) / maxTime) * plotW;

    // Vertical baseline gridlines
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const gx = padLeft + (i / 4) * plotW;
      ctx.beginPath();
      ctx.moveTo(gx, padTop - 4);
      ctx.lineTo(gx, padTop + plotH);
      ctx.stroke();
    }

    const yById = new Map<number, number>();
    const count = ordered.length;
    for (let i = 0; i < count; i++) {
      const y = count === 1 ? padTop + plotH * 0.5 : padTop + ((i + 0.5) / count) * plotH;
      yById.set(ordered[i].id, y);
    }

    const hitboxes: PhyloNodeHitbox[] = [];
    const liveLabels: Array<{ x: number; y: number; name: string; color: string; selected: boolean }> = [];

    // Draw parent-to-child cladogram edges + horizontal lifespan segments
    for (const sp of ordered) {
      const y = yById.get(sp.id) ?? padTop;
      const startX = xForTime(sp.foundedTime);
      const endTime = sp.extinct && sp.extinctTime !== null ? sp.extinctTime : maxTime;
      const endX = Math.max(startX + 3, xForTime(endTime));
      const color = speciesPrimaryColor(sp.visual);

      ctx.save();
      if (sp.extinct) {
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.32)';
        ctx.lineWidth = 1.2;
      } else {
        ctx.strokeStyle = color;
        ctx.lineWidth = sp.id === selectedSpeciesId ? 2.6 : 1.7;
      }

      if (sp.parentSpeciesId !== null && yById.has(sp.parentSpeciesId)) {
        const py = yById.get(sp.parentSpeciesId)!;
        const forkX = Math.max(padLeft, startX - 6);
        ctx.beginPath();
        ctx.moveTo(forkX, py);
        ctx.bezierCurveTo(forkX + 3, py, forkX + 3, y, startX, y);
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.moveTo(startX, y);
      ctx.lineTo(endX, y);
      ctx.stroke();
      ctx.restore();

      if (sp.extinct) {
        // Muted extinction dead-end bar
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.42)';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(endX - 2.5, y - 2.5);
        ctx.lineTo(endX + 2.5, y + 2.5);
        ctx.moveTo(endX - 2.5, y + 2.5);
        ctx.lineTo(endX + 2.5, y - 2.5);
        ctx.stroke();

        hitboxes.push({
          speciesId: sp.id,
          name: sp.name,
          bodyPlan: sp.bodyPlan,
          extinct: true,
          population: 0,
          x: endX,
          y,
          r: 7,
        });
      } else {
        const nodeR = clamp(3.0 + Math.sqrt(sp.population) * 0.42, 3.2, 6.4);
        const selected = sp.id === selectedSpeciesId;

        if (selected) {
          ctx.fillStyle = 'rgba(248, 250, 252, 0.24)';
          ctx.beginPath();
          ctx.arc(endX, y, nodeR + 4, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(endX, y, nodeR, 0, Math.PI * 2);
        ctx.fill();

        if (selected) {
          ctx.strokeStyle = '#f8fafc';
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }

        hitboxes.push({
          speciesId: sp.id,
          name: sp.name,
          bodyPlan: sp.bodyPlan,
          extinct: false,
          population: sp.population,
          x: endX,
          y,
          r: Math.max(9, nodeR + 4),
        });

        liveLabels.push({
          x: endX + nodeR + 4,
          y,
          name: sp.name,
          color,
          selected,
        });
      }
    }

    // Draw non-overlapping live species labels on the right gutter
    liveLabels.sort((a, b) => a.y - b.y);
    let lastLabelY = -100;
    ctx.font = '10px system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    for (const lbl of liveLabels) {
      if (lbl.y - lastLabelY < 10.5 && !lbl.selected) continue;
      lastLabelY = lbl.y;
      ctx.fillStyle = lbl.selected ? '#f8fafc' : 'rgba(226, 232, 240, 0.86)';
      const text = lbl.name.length > 13 ? `${lbl.name.slice(0, 12)}…` : lbl.name;
      ctx.fillText(text, lbl.x, lbl.y);
    }

    // Time axis footer legend
    ctx.fillStyle = 'rgba(148, 163, 184, 0.72)';
    ctx.font = '9.5px system-ui, sans-serif';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText('0s', padLeft, cssHeight - 6);
    const curLabel = `${Math.round(simTime)}s  (● Klick zum Verfolgen)`;
    ctx.fillText(curLabel, Math.min(padLeft + 34, cssWidth - 155), cssHeight - 6);

    return hitboxes;
  }
}
