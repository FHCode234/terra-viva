import type { ChronicleLog } from '../simulation/chronicle.ts';
import type { ChronicleCategory, ChronicleEntry } from '../simulation/types.ts';

function categoryLabel(cat: ChronicleCategory): string {
  switch (cat) {
    case 'evolution':
      return 'Evo';
    case 'flora':
      return 'Flora';
    case 'behavior':
      return 'Balz';
    case 'climate':
      return 'Klima';
    case 'nest':
      return 'Nest';
    case 'user':
      return 'Notiz';
  }
}

export class ChronicleController {
  private readonly panel: HTMLElement;
  private readonly btnCollapse: HTMLButtonElement;
  private readonly logEl: HTMLElement;
  private readonly countEl: HTMLElement;
  private readonly formEl: HTMLFormElement;
  private readonly inputEl: HTMLInputElement;
  private readonly onCommand: (text: string) => void;

  private lastVersion = -1;

  constructor(onCommand: (text: string) => void) {
    this.onCommand = onCommand;
    this.panel = this.mustGet('chronicle-panel');
    this.btnCollapse = this.mustGet('btn-chronicle-collapse') as HTMLButtonElement;
    this.logEl = this.mustGet('chronicle-log');
    this.countEl = this.mustGet('chronicle-count');
    this.formEl = this.mustGet('chronicle-form') as HTMLFormElement;
    this.inputEl = this.mustGet('chronicle-input') as HTMLInputElement;

    this.btnCollapse.addEventListener('click', () => {
      const collapsed = this.panel.classList.toggle('is-collapsed');
      this.btnCollapse.textContent = collapsed ? '▸' : '▾';
      this.btnCollapse.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    });

    this.inputEl.addEventListener('keydown', (ev) => {
      ev.stopPropagation();
    });

    this.formEl.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const val = this.inputEl.value.trim();
      if (!val) return;
      this.inputEl.value = '';
      this.onCommand(val);
    });
  }

  private mustGet(id: string): HTMLElement {
    const el = document.getElementById(id);
    if (!el) throw new Error(`Missing DOM element #${id}`);
    return el;
  }

  reset(): void {
    this.lastVersion = -1;
    this.logEl.innerHTML = '';
    this.countEl.textContent = '0';
  }

  update(chronicle: ChronicleLog): void {
    if (chronicle.version === this.lastVersion) return;
    this.lastVersion = chronicle.version;

    const entries = chronicle.getEntries();
    this.countEl.textContent = `${entries.length}`;

    const wasNearBottom =
      this.logEl.scrollHeight - this.logEl.scrollTop - this.logEl.clientHeight <= 24;

    this.logEl.innerHTML = '';
    const recent = entries.slice(-45);
    for (let i = 0; i < recent.length; i++) {
      this.logEl.appendChild(this.renderEntry(recent[i]));
    }

    if (wasNearBottom) {
      this.logEl.scrollTop = this.logEl.scrollHeight;
    }
  }

  private renderEntry(entry: ChronicleEntry): HTMLElement {
    const row = document.createElement('div');
    row.className = `chronicle-entry cat-${entry.category}`;

    const tag = document.createElement('span');
    tag.className = `chronicle-tag tag-${entry.category}`;
    tag.textContent = `J.${entry.year} · ${categoryLabel(entry.category)}`;

    const msg = document.createElement('span');
    msg.className = 'chronicle-text';
    msg.textContent = entry.text;

    row.append(tag, msg);
    return row;
  }
}
