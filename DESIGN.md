# Design System — Stepfield (`DESIGN.md`)

## Visual World & Palette

Light-first architectural surface paired with deep obsidian contrast blocks (`#111110`), warm bone cards (`#F5F3EE`), and living Stepfield Signal Orange (`#FF541F`) atmospheric WebGL2 horizon fields. Supports seamless dark polarity (`.dark`) rooted in `#0A0A09` obsidian and `#361411` deep rust.

- **Tokens (`packages/ui/src/tokens.css`)**:
  - **Light polarity (default)**: `--background: #FFFFFF`, `--foreground: #0C0C0D`, `--muted: #F5F3EE`, `--muted-foreground: #5C5954`, `--card: #FFFFFF`, `--border: #E8E5DE`, `--surface: #111110`, `--surface-foreground: #F7F3EC`, `--nav: #111110`.
  - **Dark polarity (`.dark`)**: `--background: #0A0A09`, `--foreground: #F7F3EC`, `--muted: #151413`, `--muted-foreground: #A39E96`, `--card: #1C1B19`, `--border: #282624`, `--surface: #1C1B19`, `--nav: #1F1E1C`.
  - **Brand Signal & Ember**: `--accent: #FF541F`, `--accent-soft: #FDECE3`, `--accent-ink: #B8380D`, `--rust: #361411`.
  - **Atmospheric Horizon Field (`LightField`)**: `--field-base: #F4F1EB`, `--field-warm: #FFE0BD`, `--field-mid: #FFB482`, `--field-deep: #FF7B52`, `--field-spark: #FF7E47`, `--field-spark-lit: #FFFFFF`, `--grid-line: rgba(255, 255, 255, 0.36)`.
  - **Obsidian Card Glow (`CardGlow`)**: `--glow-core: #FFF2E3`, `--glow-warm: #FFB169`, `--glow-mid: #FF541F`, `--glow-deep: #361411`.

## Identity & Typography

- **Logo (`packages/ui/src/logo.tsx`)**: Monochrome negative-space stepped staircase square mark paired with tight geometric `Stepfield` wordmark (`currentColor`).
- **Typography**:
  - **Display & UI (`--font-sans`)**: `Schibsted Grotesk` (`400`, `500`, `600`, `700`) with balanced headings and `-0.04em` display tracking (`clamp(2.5rem, 5.6vw, 4.5rem)` hero H1; `clamp(2rem, 4vw, 3.25rem)` section H2).
  - **Code & Telemetry (`--font-mono`)**: `JetBrains Mono` (`400`, `500`, `tabular-nums`) for commit SHAs, timestamps, command shortcuts, and MCP payloads.

## Signature Surfaces & Motion

- **Floating Obsidian Pill Navigation**: Centered fixed dark pill (`rounded-[26px] bg-nav`) with sliding active/hover highlight indicator and white pill CTA.
- **Luminous Horizon Field + 28px Grid**: Full-bleed rounded Hero and Closing CTA canvases backed by a WebGL2 fBM horizon shader with pointer-reactive grid cell shimmer and a masked `28px × 28px` fine square grid.
- **Rising Ember Rim Glow**: Featured dark governance card illuminated from below by a WebGL2 SDF rounded-box rim + rising flame shader (`--glow-core` → `--glow-warm` → `--glow-mid` → `--glow-deep`).
- **Motion & Accessibility**: Exponential ease-out (`cubic-bezier(0.22, 1, 0.36, 1)`), Motion springs (`stiffness: 480, damping: 40`), full `prefers-reduced-motion: reduce` support, WCAG 2.1 AA contrast, and zero fabricated metrics, customer quotes, stock photos, eyebrows, or uppercase mono labels.
