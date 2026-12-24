import { Check } from 'lucide-react';
import type { CardState, ComparisonRow } from '../../types/card';
import { THEMES } from '../../constants/presets';

export default function ComparisonCard({ state }: { state: CardState }) {
  const theme = THEMES[state.theme];

  return (
    <div
      className={`relative flex flex-col rounded-2xl border ${theme.borderColor} ${theme.cardBg} p-6`}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium tracking-wide text-zinc-500">
              COMPARISON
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
          className={`grid grid-cols-12 divide-x divide-y divide-zinc-800 rounded-lg border ${theme.borderColor} bg-zinc-900/40`}
        >
          <div className="col-span-12 grid grid-cols-12 px-4 py-3">
            <div className="col-span-4">
              <span
                className={`text-sm font-semibold tracking-wide ${theme.textSecondary}`}
              >
                Feature
              </span>
            </div>
            <div className="col-span-4 text-center">
              <span
                className={`text-sm font-semibold ${theme.textPrimary}`}
              >
                {state.comparisonLeftTitle}
              </span>
            </div>
            <div className="col-span-4 text-center">
              <span
                className={`text-sm font-semibold ${theme.textPrimary}`}
              >
                {state.comparisonRightTitle}
              </span>
            </div>
          </div>

          {state.comparisonRows.map((row: ComparisonRow) => {
            const leftWinner = row.winner === 'left';
            const rightWinner = row.winner === 'right';

            return (
              <div key={row.id} className="col-span-12 grid grid-cols-12 items-center px-4 py-3">
                <div className="col-span-4">
                  <span className={`text-sm ${theme.textPrimary}`}>
                    {row.feature}
                  </span>
                </div>
                <div className="col-span-4 text-center">
                  {leftWinner ? (
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md bg-[var(--tw-gradient-from,transparent)] ${theme.accent} px-2 py-0.5 text-xs font-semibold`}
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      {row.leftValue}
                    </span>
                  ) : (
                    <span className={`text-sm ${theme.textSecondary}`}>
                      {row.leftValue}
                    </span>
                  )}
                </div>
                <div className="col-span-4 text-center">
                  {rightWinner ? (
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md ${theme.accent} px-2 py-0.5 text-xs font-semibold`}
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      {row.rightValue}
                    </span>
                  ) : (
                    <span className={`text-sm ${theme.textSecondary}`}>
                      {row.rightValue}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
