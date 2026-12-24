import { Sparkles } from 'lucide-react';
import type { CardState, ReleaseItem } from '../../types/card';
import { THEMES } from '../../constants/presets';

function badgeClass(badge?: string): string {
  const id = badge?.toUpperCase().replace(/[^A-Z0-9]/g, '') ?? 'DEFAULT';
  return `badge-${id}`;
}

export default function ReleaseCard({ state }: { state: CardState }) {
  const theme = THEMES[state.theme];

  return (
    <div
      className={`relative flex flex-col rounded-2xl border ${theme.borderColor} ${theme.cardBg} p-6`}
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium tracking-wide text-zinc-500">
              RELEASE
            </span>
            <h2
              className={`text-2xl font-bold tracking-tight ${theme.textPrimary}`}
            >
              {state.title}
            </h2>
            <p className={`text-sm ${theme.textSecondary}`}>{state.subtitle}</p>
          </div>
          <span
            className={`rounded-md border border-zinc-700 px-2.5 py-1 text-xs font-semibold ${theme.textSecondary}`}
          >
            {state.badge}
          </span>
        </div>

        <div
          className={`flex items-center gap-3 rounded-xl border ${theme.borderColor} bg-zinc-900/40 px-4 py-3`}
        >
          <Sparkles className={`h-5 w-5 ${theme.accent}`} aria-hidden="true" />
          <div className="flex items-baseline gap-2">
            <span
              className={`text-sm font-semibold ${theme.textPrimary}`}
            >
              {state.releaseVersion}
            </span>
            <span className={`text-sm ${theme.textSecondary}`}>
              {state.releaseDate}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {state.releaseItems.map((item: ReleaseItem) => (
            <div key={item.id} className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center rounded-md border border-zinc-700 bg-zinc-800/60 px-2 py-0.5 text-xs font-semibold text-zinc-300 ${badgeClass(item.badge)}`}
                >
                  {item.badge.toUpperCase()}
                </span>
                <h3
                  className={`text-base font-semibold ${theme.textPrimary}`}
                >
                  {item.title}
                </h3>
              </div>
              <p className={`text-sm leading-relaxed ${theme.textSecondary}`}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
