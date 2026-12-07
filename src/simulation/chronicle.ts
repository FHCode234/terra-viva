import type { ChronicleCategory, ChronicleEntry, SeasonId } from './types.ts';

const MAX_CHRONICLE_ENTRIES = 70;

export class ChronicleLog {
  private entries: ChronicleEntry[] = [];
  private nextId = 1;
  private lastCategoryTime = new Map<ChronicleCategory, number>();
  version = 0;

  reset(): void {
    this.entries = [];
    this.nextId = 1;
    this.lastCategoryTime.clear();
    this.version++;
  }

  add(
    simTime: number,
    year: number,
    seasonId: SeasonId,
    category: ChronicleCategory,
    text: string,
    minCooldownSec = 0,
  ): boolean {
    if (minCooldownSec > 0) {
      const prev = this.lastCategoryTime.get(category) ?? -9999;
      if (simTime - prev < minCooldownSec) {
        return false;
      }
    }
    this.lastCategoryTime.set(category, simTime);
    this.entries.push({
      id: this.nextId++,
      simTime,
      year,
      seasonId,
      category,
      text,
    });
    if (this.entries.length > MAX_CHRONICLE_ENTRIES) {
      this.entries.shift();
    }
    this.version++;
    return true;
  }

  getEntries(): readonly ChronicleEntry[] {
    return this.entries;
  }
}
