export type TemplateId = 'benchmark' | 'comparison' | 'release';

export type ThemeId = 'obsidian' | 'snow' | 'terminal' | 'sunset';

export type FontFamilyId = 'sans' | 'mono';

export interface BenchmarkItem {
  id: string;
  label: string;
  value: number;
  maxValue: number;
  unit: string;
  highlight?: boolean;
}

export interface ComparisonRow {
  id: string;
  feature: string;
  leftValue: string;
  rightValue: string;
  winner?: 'left' | 'right' | 'tie';
}

export interface ReleaseItem {
  id: string;
  badge: string;
  title: string;
  description: string;
}

export interface CardState {
  template: TemplateId;
  theme: ThemeId;
  fontFamily: FontFamilyId;
  badge: string;
  title: string;
  subtitle: string;
  footerLeft: string;
  footerRight: string;
  showGrid: boolean;

  benchmarkItems: BenchmarkItem[];
  comparisonLeftTitle: string;
  comparisonRightTitle: string;
  comparisonRows: ComparisonRow[];
  releaseVersion: string;
  releaseDate: string;
  releaseItems: ReleaseItem[];
}
