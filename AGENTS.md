# Stepfield Engineering Rules (`AGENTS.md`)

## Package Manager & Runtime
- **Node.js**: 22+ required.
- **Package Manager**: `pnpm` strictly. Never use `npm` or `yarn` to install dependencies or manage lockfiles.
- **Monorepo**: Turborepo v2 (`turbo.json` using `tasks`: `build`, `dev`, `lint`, `typecheck`).
- **TypeScript**: Use the latest TypeScript release (`^7.1.2`) consistently across workspace packages (`.pnpmfile.cjs` provides TS 6 API strictly to `typescript-eslint` until upstream TS 7 support ships).

## Workspace Layout & Product Boundaries
- `apps/web` (`stepfield.dev`): Public multi-page marketing, product, integrations, MCP, and docs site + client-side early-access waitlist only.
  - **Routes**: `/` (Landing), `/product`, `/integrations`, `/mcp`, `/docs`.
  - **Hard boundary**: Do **not** add authentication, databases, ORM clients, or backend API routes to `apps/web`.
  - All primary CTAs target the client-side waitlist modal or `#early-access` until the product app is connected.
- `packages/ui` (`@stepfield/ui`): Internal JIT package (no separate build step). Apps consume TypeScript/CSS directly via `transpilePackages: ["@stepfield/ui"]`.
  - Exports `./tokens.css` (Swiss-industrial dark Stepfield CSS tokens) and `./logo` (pure white monochrome inline SVG staircase mark and wordmark lockup).
- **Future product slots (do not scaffold in `apps/web`)**:
  - `apps/app`: TanStack Start + Clerk auth (imports `@stepfield/ui`).
  - `apps/api`: Hono + Clerk JWT verification + Inngest + Remote MCP server.
  - `packages/db`: Drizzle ORM + Neon PostgreSQL.

## Brand & Frontend Standards
- Read `PRODUCT.md`, `DESIGN.md`, and `docs/mockups/` before modifying any UI.
- **Design skills**: Strictly `design-taste-frontend` and `impeccable`.
- **Palette & Logo**: Strictly use CSS custom properties in `packages/ui/src/tokens.css` (`#0B0B0A` obsidian ground, `#111110` surface, `#242220` hairlines, `#F5F2EC` warm white ink, `#F25420` signal orange, `#2B110E` oxblood) and the pure white `StepfieldLogo`.
- **Hard bans**: Zero purple-to-blue gradients, zero AI sparkles, zero stock photos of people, zero nested cards, zero eyebrows/kickers above headings, zero uppercase tracked mono labels, zero invented testimonials/metrics.
- **React & Next.js**: Server Components by default; isolate `"use client"` strictly to interactive islands; zero async waterfalls; minimal client JS.
- **Verification**: Always run `pnpm typecheck`, `pnpm lint`, `pnpm build`, `design-taste-frontend` headless browser checks across desktop and mobile viewports, and `impeccable detect` before considering UI changes complete.
