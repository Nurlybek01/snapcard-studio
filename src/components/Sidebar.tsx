import type { ReactNode } from 'react';
import {
  Trash2,
  Plus,
  Layers,
  Palette,
  Type,
  Grid3X3,
  FileText,
  GitBranch,
} from 'lucide-react';
import type { CardState, BenchmarkItem, ComparisonRow, ReleaseItem } from '../types/card';
import { THEMES } from '../constants/presets';

export default function Sidebar({
  state,
  onChange,
}: {
  state: CardState;
  onChange: React.Dispatch<React.SetStateAction<CardState>>;
}) {
  const set = (
    patch: Partial<CardState> | ((prev: CardState) => Partial<CardState>),
  ) => {
    onChange((prev) => ({ ...prev, ...(typeof patch === 'function' ? patch(prev) : patch) }));
  };

  type ThemeKey = keyof typeof THEMES;

  const themeKeys = Object.keys(THEMES) as ThemeKey[];

  return (
    <aside className="w-96 shrink-0 bg-zinc-950 border-r border-zinc-800 h-full overflow-y-auto p-5 space-y-6 text-sm text-zinc-200">
      <FieldGroup label="Template">
        <div className="grid grid-cols-3 gap-2">
          {(['benchmark', 'comparison', 'release'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => set({ template: t })}
              className={`flex items-center justify-center gap-2 rounded-lg border text-sm font-medium transition-colors ${
                state.template === t
                  ? 'border-violet-500 bg-violet-500/10 text-violet-200'
                  : 'border-zinc-700 bg-zinc-900 text-zinc-400 hover:bg-zinc-800'
              }`}
            >
              {t === 'benchmark' && <Layers className="h-4 w-4" aria-hidden="true" />}
              {t === 'comparison' && <GitBranch className="h-4 w-4" aria-hidden="true" />}
              {t === 'release' && <FileText className="h-4 w-4" aria-hidden="true" />}
              {t}
            </button>
          ))}
        </div>
      </FieldGroup>

      <FieldGroup label="Theme & Style">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-zinc-400">Theme</span>
            <div className="grid grid-cols-4 gap-2">
              {themeKeys.map((tk) => (
                <button
                  key={tk}
                  type="button"
                  onClick={() => set({ theme: tk })}
                  className={`rounded-md border text-xs font-medium uppercase ${
                    state.theme === tk
                      ? 'border-violet-500 bg-violet-500/15 text-violet-200'
                      : 'border-zinc-700 bg-zinc-900 text-zinc-400 hover:bg-zinc-800'
                  }`}
                >
                  {tk}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-zinc-400">Font</span>
            <div className="grid grid-cols-2 gap-2">
              {(['sans', 'mono'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => set({ fontFamily: f })}
                  className={`flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium ${
                    state.fontFamily === f
                      ? 'border-violet-500 bg-violet-500/15 text-violet-200'
                      : 'border-zinc-700 bg-zinc-900 text-zinc-400 hover:bg-zinc-800'
                  }`}
                >
                  {f === 'sans' ? (
                    <Type className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Type className="h-4 w-4" aria-hidden="true" />
                  )}
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2">
            <span className="flex items-center gap-2 text-zinc-400">
              <Grid3X3 className="h-4 w-4" aria-hidden="true" />
              Background Grid
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={state.showGrid}
              onClick={() => set({ showGrid: !state.showGrid })}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                state.showGrid ? 'bg-violet-600' : 'bg-zinc-700'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
                  state.showGrid ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </FieldGroup>

      <FieldGroup label="General Content">
        <div className="space-y-4">
          <TextInput label="Badge" value={state.badge} onChange={(v) => set({ badge: v })} />
          <TextInput label="Title" value={state.title} onChange={(v) => set({ title: v })} />
          <TextInput label="Subtitle" value={state.subtitle} onChange={(v) => set({ subtitle: v })} />
          <TextInput label="Footer Left" value={state.footerLeft} onChange={(v) => set({ footerLeft: v })} />
          <TextInput label="Footer Right" value={state.footerRight} onChange={(v) => set({ footerRight: v })} />
        </div>
      </FieldGroup>

      <FieldGroup label="Template Data">
        {state.template === 'benchmark' && (
          <BenchmarkData state={state} set={set} />
        )}
        {state.template === 'comparison' && (
          <ComparisonData state={state} set={set} />
        )}
        {state.template === 'release' && (
          <ReleaseData state={state} set={set} />
        )}
      </FieldGroup>
    </aside>
  );
}

function FieldGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
        <Palette className="h-3.5 w-3.5" aria-hidden="true" />
        {label}
      </h3>
      {children}
    </section>
  );
}

interface TextInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

function TextInput({ label, value, onChange }: TextInputProps) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs text-zinc-500">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 focus:border-violet-500 focus:outline-none"
        placeholder="—"
      />
    </div>
  );
}

interface BenchmarkDataProps {
  state: CardState;
  set: (
    patch: Partial<CardState> | ((prev: CardState) => Partial<CardState>),
  ) => void;
}

function BenchmarkData({ state, set }: BenchmarkDataProps) {
  const byId = new Map(state.benchmarkItems.map((item) => [item.id, item]));
  const ordering = state.benchmarkItems.map((item) => item.id);

  const updateItem = (id: string, patch: Partial<BenchmarkItem>) => {
    set((prev) => {
      const next = prev.benchmarkItems.map((item) =>
        item.id === id ? { ...item, ...patch } : item,
      );
      return { benchmarkItems: next };
    });
  };

  const addItem = () => {
    const id = crypto.randomUUID();
    set((prev) => ({
      benchmarkItems: [
        ...prev.benchmarkItems,
        {
          id,
          label: 'New metric',
          value: 0,
          maxValue: 100,
          unit: 'ms',
        },
      ],
    }));
  };

  const removeItem = (id: string) => {
    set((prev) => ({
      benchmarkItems: prev.benchmarkItems.filter((item) => item.id !== id),
    }));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-zinc-400">Metrics</span>
        <button
          type="button"
          onClick={addItem}
          className="flex items-center gap-1 rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-300 hover:bg-zinc-800"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          Add Metric
        </button>
      </div>

      {ordering.map((id) => {
        const item = byId.get(id);
        if (!item) return null;

        return (
          <div key={id} className="rounded-md border border-zinc-700 bg-zinc-900 p-3 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <input
                type="text"
                value={item.label}
                onChange={(e) => updateItem(id, { label: e.target.value })}
                className="flex-1 rounded-md border border-zinc-700 bg-zinc-800 px-2 py-1 text-xs text-zinc-100 focus:border-violet-500 focus:outline-none"
                placeholder="Label"
              />
              <label className="flex items-center gap-2 text-xs text-zinc-400">
                <input
                  type="checkbox"
                  checked={!!item.highlight}
                  onChange={(e) => updateItem(id, { highlight: e.target.checked })}
                  className="h-4 w-4 rounded border-zinc-600 bg-zinc-700 text-violet-500 focus:ring-violet-500"
                />
                Highlight
              </label>
              <button
                type="button"
                onClick={() => removeItem(id)}
                className="flex items-center justify-center rounded-md p-1 text-zinc-400 hover:bg-zinc-700 hover:text-red-400"
                aria-label="Remove metric"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-xs text-zinc-500">Value</label>
                <input
                  type="number"
                  value={item.value}
                  onChange={(e) => updateItem(id, { value: Number(e.target.value) })}
                  className="w-full rounded-md border border-zinc-700 bg-zinc-800 px-2 py-1 text-xs text-zinc-100 focus:border-violet-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-500">Max</label>
                <input
                  type="number"
                  value={item.maxValue}
                  onChange={(e) => updateItem(id, { maxValue: Number(e.target.value) })}
                  className="w-full rounded-md border border-zinc-700 bg-zinc-800 px-2 py-1 text-xs text-zinc-100 focus:border-violet-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-500">Unit</label>
                <input
                  type="text"
                  value={item.unit}
                  onChange={(e) => updateItem(id, { unit: e.target.value })}
                  className="w-full rounded-md border border-zinc-700 bg-zinc-800 px-2 py-1 text-xs text-zinc-100 focus:border-violet-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

interface ComparisonDataProps {
  state: CardState;
  set: (
    patch: Partial<CardState> | ((prev: CardState) => Partial<CardState>),
  ) => void;
}

function ComparisonData({ state, set }: ComparisonDataProps) {
  const byId = new Map(state.comparisonRows.map((row) => [row.id, row]));
  const ordering = state.comparisonRows.map((row) => row.id);

  const updateRow = (id: string, patch: Partial<ComparisonRow>) => {
    set((prev) => {
      const next = prev.comparisonRows.map((row) =>
        row.id === id ? { ...row, ...patch } : row,
      );
      return { comparisonRows: next };
    });
  };

  const addRow = () => {
    const id = crypto.randomUUID();
    set((prev) => ({
      comparisonRows: [
        ...prev.comparisonRows,
        {
          id,
          feature: 'New feature',
          leftValue: '—',
          rightValue: '—',
          winner: undefined,
        },
      ],
    }));
  };

  const removeRow = (id: string) => {
    set((prev) => ({
      comparisonRows: prev.comparisonRows.filter((row) => row.id !== id),
    }));
  };

  return (
    <div className="space-y-3">
      <div className="space-y-2">
        <TextInput
          label="Left Title"
          value={state.comparisonLeftTitle}
          onChange={(v) => set({ comparisonLeftTitle: v })}
        />
        <TextInput
          label="Right Title"
          value={state.comparisonRightTitle}
          onChange={(v) => set({ comparisonRightTitle: v })}
        />
      </div>

      <div className="flex items-center justify-between">
        <span className="text-xs text-zinc-400">Rows</span>
        <button
          type="button"
          onClick={addRow}
          className="flex items-center gap-1 rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-300 hover:bg-zinc-800"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          Add Row
        </button>
      </div>

      {ordering.map((id) => {
        const row = byId.get(id);
        if (!row) return null;

        return (
          <div key={id} className="rounded-md border border-zinc-700 bg-zinc-900 p-3 space-y-3">
            <div className="grid grid-cols-4 gap-2">
              <div className="col-span-1">
                <label className="text-xs text-zinc-500">Feature</label>
                <input
                  type="text"
                  value={row.feature}
                  onChange={(e) => updateRow(id, { feature: e.target.value })}
                  className="w-full rounded-md border border-zinc-700 bg-zinc-800 px-2 py-1 text-xs text-zinc-100 focus:border-violet-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-500">Left</label>
                <input
                  type="text"
                  value={row.leftValue}
                  onChange={(e) => updateRow(id, { leftValue: e.target.value })}
                  className="w-full rounded-md border border-zinc-700 bg-zinc-800 px-2 py-1 text-xs text-zinc-100 focus:border-violet-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-500">Right</label>
                <input
                  type="text"
                  value={row.rightValue}
                  onChange={(e) => updateRow(id, { rightValue: e.target.value })}
                  className="w-full rounded-md border border-zinc-700 bg-zinc-800 px-2 py-1 text-xs text-zinc-100 focus:border-violet-500 focus:outline-none"
                />
              </div>
              <div className="flex items-end pb-1">
                <select
                  value={row.winner ?? ''}
                  onChange={(e) =>
                    updateRow(id, {
                      winner: (e.target.value as 'left' | 'right' | 'tie' | '') || undefined,
                    })
                  }
                  className="w-full rounded-md border border-zinc-700 bg-zinc-800 px-2 py-1 text-xs text-zinc-100 focus:border-violet-500 focus:outline-none"
                >
                  <option value="">—</option>
                  <option value="left">Left</option>
                  <option value="right">Right</option>
                  <option value="tie">Tie</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={() => removeRow(id)}
              className="flex items-center justify-end gap-1 text-xs text-zinc-400 hover:text-red-400"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Remove row
            </button>
          </div>
        );
      })}
    </div>
  );
}

interface ReleaseDataProps {
  state: CardState;
  set: (
    patch: Partial<CardState> | ((prev: CardState) => Partial<CardState>),
  ) => void;
}

function ReleaseData({ state, set }: ReleaseDataProps) {
  const byId = new Map(state.releaseItems.map((item) => [item.id, item]));
  const ordering = state.releaseItems.map((item) => item.id);

  const updateItem = (id: string, patch: Partial<ReleaseItem>) => {
    set((prev) => {
      const next = prev.releaseItems.map((item) =>
        item.id === id ? { ...item, ...patch } : item,
      );
      return { releaseItems: next };
    });
  };

  const addItem = () => {
    const id = crypto.randomUUID();
    set((prev) => ({
      releaseItems: [
        ...prev.releaseItems,
        {
          id,
          badge: 'New',
          title: 'New feature',
          description: '',
        },
      ],
    }));
  };

  const removeItem = (id: string) => {
    set((prev) => ({
      releaseItems: prev.releaseItems.filter((item) => item.id !== id),
    }));
  };

  return (
    <div className="space-y-3">
      <div className="space-y-2">
        <TextInput
          label="Version"
          value={state.releaseVersion}
          onChange={(v) => set({ releaseVersion: v })}
        />
        <TextInput
          label="Date"
          value={state.releaseDate}
          onChange={(v) => set({ releaseDate: v })}
        />
      </div>

      <div className="flex items-center justify-between">
        <span className="text-xs text-zinc-400">Items</span>
        <button
          type="button"
          onClick={addItem}
          className="flex items-center gap-1 rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-300 hover:bg-zinc-800"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          Add Item
        </button>
      </div>

      {ordering.map((id) => {
        const item = byId.get(id);
        if (!item) return null;

        return (
          <div key={id} className="rounded-md border border-zinc-700 bg-zinc-900 p-3 space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-1">
                <label className="text-xs text-zinc-500">Badge</label>
                <input
                  type="text"
                  value={item.badge}
                  onChange={(e) => updateItem(id, { badge: e.target.value })}
                  className="w-full rounded-md border border-zinc-700 bg-zinc-800 px-2 py-1 text-xs text-zinc-100 focus:border-violet-500 focus:outline-none"
                />
              </div>
              <div className="col-span-2">
                <label className="text-xs text-zinc-500">Title</label>
                <input
                  type="text"
                  value={item.title}
                  onChange={(e) => updateItem(id, { title: e.target.value })}
                  className="w-full rounded-md border border-zinc-700 bg-zinc-800 px-2 py-1 text-xs text-zinc-100 focus:border-violet-500 focus:outline-none"
                />
              </div>
              <div className="col-span-3">
                <label className="text-xs text-zinc-500">Description</label>
                <textarea
                  value={item.description}
                  onChange={(e) => updateItem(id, { description: e.target.value })}
                  rows={2}
                  className="w-full rounded-md border border-zinc-700 bg-zinc-800 px-2 py-1 text-xs text-zinc-100 focus:border-violet-500 focus:outline-none resize-none"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => removeItem(id)}
              className="flex items-center justify-end gap-1 text-xs text-zinc-400 hover:text-red-400"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Remove item
            </button>
          </div>
        );
      })}
    </div>
  );
}
