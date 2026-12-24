import { Zap } from 'lucide-react';
import type { CardState, BenchmarkItem } from '../../types/card';
import { THEMES } from '../../constants/presets';

export default function BenchmarkCard({ state }: { state: CardState }) {
  const theme = THEMES[state.theme];

  return (
    <div
      className={`relative flex flex-col rounded-2xl border ${theme.borderColor} ${theme.cardBg} p-6`}
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium tracking-wide text-zinc-500">
              BENCHMARK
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

        <div className="flex flex-col gap-4">
          {state.benchmarkItems.map((item: BenchmarkItem) => {
            const percent = Math.min(
              100,
              Math.max(4, (item.value / Math.max(1, item.maxValue)) * 100),
            );
            const isHighlight = !!item.highlight;

            return (
              <div key={item.id} className="flex flex-col gap-2">
                <div className="flex items-baseline justify-between">
                  <span
                    className={`text-sm font-medium ${theme.textPrimary}`}
                  >
                    {item.label}
                  </span>
                  <span
                    className={`text-sm font-semibold tabular-nums ${theme.textPrimary}`}
                  >
                    {item.value} {item.unit}
                  </span>
                </div>

                <div className="relative h-3 w-full overflow-hidden rounded-full bg-zinc-800/60">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${theme.progressGradient}`}
                    style={{ width: `${percent}%` }}
                  />
                </div>

                {isHighlight && (
                  <div className="flex items-center gap-1.5">
                    <Zap
                      className={`h-4 w-4 ${theme.accent}`}
                      aria-hidden="true"
                    />
                    <span
                      className={`text-xs font-semibold ${theme.accent}`}
                    >
                      Best
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
