import { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import CanvasStage from './components/CanvasStage';
import { exportCardElement } from './utils/exportImage';
import { DEFAULT_CARD_STATE } from './constants/presets';
import type { CardState } from './types/card';

const STORAGE_KEY = 'snapcard_studio_state_v1';

function slugify(value: string): string {
  const trimmed = value.trim() || 'snapcard';
  return trimmed
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-');
}

function loadState(): CardState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CARD_STATE;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return DEFAULT_CARD_STATE;
    }
    return {
      ...DEFAULT_CARD_STATE,
      ...(parsed as Partial<CardState>),
    };
  } catch {
    return DEFAULT_CARD_STATE;
  }
}

function saveState(state: CardState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

export default function App() {
  const [state, setState] = useState<CardState>(loadState);
  const [isExporting, setIsExporting] = useState(false);
  const canvasRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const handleReset = () => {
    setState(DEFAULT_CARD_STATE);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleExport = async (format: 'png' | 'svg') => {
    const element = canvasRef.current;
    if (!element) {
      console.error('Cannot export: canvas ref is null');
      return;
    }

    setIsExporting(true);
    try {
      const fileName = slugify(state.title) || 'snapcard';
      await exportCardElement(element, format, fileName);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-zinc-950 text-zinc-100 overflow-hidden">
      <Header
        isExporting={isExporting}
        onReset={handleReset}
        onExport={handleExport}
      />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar state={state} onChange={setState} />
        <CanvasStage state={state} canvasRef={canvasRef} />
      </div>
    </div>
  );
}
