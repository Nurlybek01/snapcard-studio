# SnapCard Studio

A browser-based generator for technical cards, infographics, comparisons, and release notes with export to PNG (3x DPI) and SVG. It provides three card templates, four color themes, font selection, and a fixed canvas that renders without external URL resources to avoid CORS artifacts.

## Features

- **Three templates:** `Benchmark`, `Comparison`, `Release` — each a pure presentational component with no external image dependencies.
- **Four color themes:** `Obsidian`, `Snow`, `Terminal`, `Sunset`. Choose between `Inter` and `JetBrains Mono` fonts, with an optional background grid.
- **Fixed canvas:** 800×450px (16:9) inside `CanvasStage`. No external URL resources in templates — only `lucide-react` SVG icons and CSS gradients, so PNG/SVG export stays stable without CORS artifacts.
- **Auto-save and export:** state persists to `localStorage`, and you can export the canvas to PNG (3x DPI) or SVG.

## Tech Stack

- **React** 19.3.1
- **React DOM** 19.3.1
- **TypeScript** ~7.1.2 (strict mode)
- **Vite** 8.4.5
- **Tailwind CSS** v4 (`@tailwindcss/vite` 4.3.5)
- **lucide-react** 1.96.0 — SVG icons
- **html-to-image** 2.3.3 — PNG/SVG export
- **@vitejs/plugin-react** 6.3.1
- **oxlint** 1.98.0 — linting

## Project Structure

```
src/
├── App.tsx                          # State owner for CardState and canvasRef
├── main.tsx                         # React 19 entry point
├── index.css                        # Tailwind v4 base styles
├── types/
│   └── card.ts                      # TypeScript types and card data contracts
├── constants/
│   └── presets.ts                   # Default states and color themes
├── utils/
│   └── exportImage.ts               # DOM-to-PNG/SVG rendering utilities
└── components/
    ├── Header.tsx                   # Top bar and export triggers
    ├── Sidebar.tsx                  # Content and style editor controls
    ├── CanvasStage.tsx              # Preview canvas wrapper with fixed proportions
    └── templates/
        ├── BenchmarkCard.tsx        # Benchmark template component
        ├── ComparisonCard.tsx       # Comparison template component
        └── ReleaseCard.tsx          # Release notes template component
```

## Getting Started

```bash
git clone https://github.com/Nurlybek01/snapcard-studio.git
cd snapcard-studio
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`) to start editing.

### Build

```bash
npm run build
```

The production build outputs to `dist/`.

### Preview

```bash
npm run preview
```

Serves the built output locally.
