import type { RefObject } from 'react';
import type { CardState } from '../types/card';
import { THEMES } from '../constants/presets';
import BenchmarkCard from './templates/BenchmarkCard';
import ComparisonCard from './templates/ComparisonCard';
import ReleaseCard from './templates/ReleaseCard';

export default function CanvasStage({
  state,
  canvasRef,
}: {
  state: CardState;
  canvasRef: RefObject<HTMLDivElement | null>;
}) {
  const theme = THEMES[state.theme];

  const fontClass =
    state.fontFamily === 'mono' ? 'font-mono' : 'font-sans';

  const cardStyle: React.CSSProperties =
    state.showGrid
      ? {
          backgroundImage: `linear-gradient(${theme.borderColor.replace('border-', 'rgba(255,255,255,0.06)')},
            ${theme.borderColor.replace('border-', 'rgba(255,255,255,0.06)')})`,
          backgroundSize: '24px 24px',
        }
      : {};

  return (
    <div className="flex-1 overflow-auto bg-zinc-900/60 p-8 flex items-center justify-center">
      <div
        ref={canvasRef}
        className={`w-[800px] min-h-[450px] rounded-2xl border ${theme.borderColor} ${theme.canvasBg} p-10 ${fontClass}`}
        style={cardStyle}
      >
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            {state.badge ? (
              <span
                className={`inline-flex items-center gap-1.5 rounded-md border border-zinc-700 px-2.5 py-1 text-xs font-semibold ${theme.textSecondary}`}
              >
                {state.badge}
              </span>
            ) : null}
            <h1
              className={`text-3xl font-bold tracking-tight ${theme.textPrimary}`}
            >
              {state.title}
            </h1>
            {state.subtitle ? (
              <p className={`text-base ${theme.textSecondary}`}>
                {state.subtitle}
              </p>
            ) : null}
          </div>

          {state.template === 'benchmark' && (
            <BenchmarkCard state={state} />
          )}
          {state.template === 'comparison' && (
            <ComparisonCard state={state} />
          )}
          {state.template === 'release' && (
            <ReleaseCard state={state} />
          )}

          <div className="flex items-center gap-6 border-t border-zinc-800 pt-5">
            <span
              className={`text-xs font-medium ${theme.textSecondary}`}
            >
              {state.footerLeft}
            </span>
            <span
              className={`text-xs font-medium ${theme.textSecondary}`}
            >
              {state.footerRight}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
