import { Layers, RotateCcw } from 'lucide-react';

interface HeaderProps {
  isExporting: boolean;
  onReset: () => void;
  onExport: (format: 'png' | 'svg') => void;
}

export default function Header({
  isExporting,
  onReset,
  onExport,
}: HeaderProps) {
  return (
    <header className="h-14 bg-zinc-950 border-b border-zinc-800 px-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Layers className="h-5 w-5 text-zinc-400" aria-hidden="true" />
        <span className="text-zinc-200 text-sm font-semibold">
          SnapCard Studio
        </span>
        <span className="text-xs text-zinc-500 border border-zinc-700 rounded px-2 py-0.5">
          v1.0
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-zinc-300 text-sm hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-zinc-500"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reset
        </button>
        <button
          type="button"
          disabled={isExporting}
          onClick={() => onExport('svg')}
          className="flex items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-zinc-300 text-sm hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-zinc-500 disabled:opacity-50"
        >
          Export SVG
        </button>
        <button
          type="button"
          disabled={isExporting}
          onClick={() => onExport('png')}
          className="flex items-center gap-1.5 rounded-md border border-violet-600 bg-violet-600 px-3 py-1.5 text-white text-sm hover:bg-violet-500 focus-visible:outline-2 focus-visible:outline-violet-400 disabled:opacity-50"
        >
          {isExporting ? 'Exporting...' : 'Export PNG'}
        </button>
      </div>
    </header>
  );
}
