import type { CardState, ThemeId } from '../types/card';

export interface ThemeConfig {
  canvasBg: string;
  cardBg: string;
  borderColor: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  progressGradient: string;
}

export const THEMES: Record<ThemeId, ThemeConfig> = {
  obsidian: {
    canvasBg: 'bg-neutral-950',
    cardBg: 'bg-neutral-900',
    borderColor: 'border-neutral-700',
    textPrimary: 'text-neutral-100',
    textSecondary: 'text-neutral-400',
    accent: 'text-violet-400',
    progressGradient:
      'from-violet-500 via-purple-500 to-fuchsia-500',
  },
  snow: {
    canvasBg: 'bg-neutral-50',
    cardBg: 'bg-white',
    borderColor: 'border-neutral-200',
    textPrimary: 'text-neutral-900',
    textSecondary: 'text-neutral-500',
    accent: 'text-indigo-600',
    progressGradient:
      'from-indigo-500 via-blue-500 to-cyan-400',
  },
  terminal: {
    canvasBg: 'bg-gray-950',
    cardBg: 'bg-gray-900',
    borderColor: 'border-green-800',
    textPrimary: 'text-green-400',
    textSecondary: 'text-green-700',
    accent: 'text-green-300',
    progressGradient:
      'from-green-400 to-emerald-500',
  },
  sunset: {
    canvasBg: 'bg-orange-950',
    cardBg: 'bg-orange-900',
    borderColor: 'border-orange-600',
    textPrimary: 'text-orange-100',
    textSecondary: 'text-orange-300',
    accent: 'text-amber-300',
    progressGradient:
      'from-amber-400 via-orange-400 to-rose-500',
  },
};

export const DEFAULT_CARD_STATE: CardState = {
  template: 'benchmark',
  theme: 'obsidian',
  fontFamily: 'sans',
  badge: 'v2.4.0',
  title: 'Build Pipeline Benchmark',
  subtitle: 'Vite vs Webpack 5 — production build on a mid-range laptop',
  footerLeft: 'SnapCard Studio',
  footerRight: 'Generated 2026-12-24',
  showGrid: true,
  benchmarkItems: [
    {
      id: 'build-cold',
      label: 'Cold build',
      value: 840,
      maxValue: 1200,
      unit: 'ms',
      highlight: true,
    },
    {
      id: 'build-warm',
      label: 'Warm build',
      value: 320,
      maxValue: 600,
      unit: 'ms',
    },
    {
      id: 'bundlesize',
      label: 'Bundle size',
      value: 142,
      maxValue: 240,
      unit: 'KB',
    },
    {
      id: 'hmr-latency',
      label: 'HMR latency',
      value: 95,
      maxValue: 300,
      unit: 'ms',
    },
  ],
  comparisonLeftTitle: 'REST',
  comparisonRightTitle: 'GraphQL',
  comparisonRows: [
    {
      id: 'overfetch',
      feature: 'Overfetching',
      leftValue: 'Common',
      rightValue: 'Avoided',
      winner: 'right',
    },
    {
      id: 'roundtrips',
      feature: 'Round trips',
      leftValue: 'Multiple',
      rightValue: 'Single',
      winner: 'right',
    },
    {
      id: 'caching',
      feature: 'HTTP caching',
      leftValue: 'Native',
      rightValue: 'Client-side',
      winner: 'left',
    },
    {
      id: 'schema',
      feature: 'Typed schema',
      leftValue: 'Optional',
      rightValue: 'Built-in',
      winner: 'right',
    },
    {
      id: 'complexity',
      feature: 'Setup complexity',
      leftValue: 'Low',
      rightValue: 'Medium',
      winner: 'left',
    },
  ],
  releaseVersion: 'v2.4.0',
  releaseDate: '2026-12-20',
  releaseItems: [
    {
      id: 'r1',
      badge: 'New',
      title: 'Template marketplace',
      description:
        'Import community templates and publish your own card designs.',
    },
    {
      id: 'r2',
      badge: 'Improved',
      title: 'Progress animation',
      description:
        'Smoother benchmarks with cubic easing and live value updates.',
    },
    {
      id: 'r3',
      badge: 'Fixed',
      title: 'Canvas export',
      description:
        'Fixed crop margins and dark theme inversion for SVG output.',
    },
  ],
};

export {};
