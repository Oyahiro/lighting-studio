# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Lighting Studio is an interactive portrait photography lighting simulator with real-time 3D preview. It lets users design lighting setups with 14 professional modifiers and 9 classic presets (Rembrandt, Butterfly, Split, etc.). Bilingual interface (Spanish primary, English secondary).

## Commands

- `pnpm dev` — Start dev server
- `pnpm build` — Production build
- `pnpm start` — Serve production build

No test runner or linter scripts are configured beyond the default `eslint-config-next`.

## Architecture

Single-page Next.js 14 App Router application. The entire interactive UI is a single client-side bundle loaded with `next/dynamic` (SSR disabled). The page in `app/page.tsx` renders hidden SEO content server-side and the `<LightingStudio>` component client-side.

### State Management

All application state lives in a single Zustand store (`store/useLightingStore.ts`). This includes: lights array, selected light, background color, ambient intensity, model config (skin/eyes), locale, and subject-to-background distance. No server state or API routes.

### Key Data Flow

1. **Types** (`lib/types.ts`) — Core types: `StudioLight`, `ModifierType` (14 variants), `ModifierConfig`, `LightingPreset`, `ModelConfig`, `Locale`
2. **Modifiers** (`lib/modifiers.ts`) — Static config for each of the 14 light modifiers (angle, penumbra, decay, etc.). Also exports `kelvinToHex()` for color temperature conversion
3. **Presets** (`lib/presets.ts`) — 9 predefined lighting setups, each an array of `StudioLightPreset`
4. **i18n** (`lib/i18n.ts`) — Simple key-value translation function `t(locale, key)`, no external i18n library

### Components

- **LightingStudio** — Root layout: header toolbar, mobile tab bar, three-panel desktop layout (diagram | 3D | controls)
- **Scene3D** — Three.js canvas via `@react-three/fiber`. Renders head model (geometric primitives, not a mesh file), studio environment (floor + back wall), and all lights. Exports `exportCanvasAsPNG()` for PNG download
- **DiagramView** — SVG-based 2D top-down lighting diagram. Lights are draggable to reposition (updates angle + distance in store)
- **LightPanel** — Right sidebar: light list, modifier picker, sliders for all light properties, grid attachment controls
- **AddLightMenu** — Dropdown menus for adding lights by modifier type or loading presets

### 3D Rendering Details

- Lights render as Three.js `SpotLight` (most modifiers) or `PointLight` (bare bulb only)
- Custom canvas-generated textures (`getLightMap`) shape the light beam for strip and square modifiers
- Honeycomb grid attachment narrows beam angle and reduces penumbra
- Head model is built from geometric primitives (spheres, cylinders, box) with `MeshPhysicalMaterial`

### Styling

Tailwind CSS with CSS custom properties defined in `app/globals.css` for theming (dark theme: `--bg-primary`, `--accent`, `--border`, etc.). No component library.
