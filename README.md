# serve-my-md landing page

Single-page React + TypeScript + Tailwind landing page for `serve-my-md`.

## Develop

```bash
pnpm install
pnpm --filter serve-my-md-landing dev
```

## Build

```bash
pnpm --filter serve-my-md-landing build
pnpm --filter serve-my-md-landing preview
```

The production build is written to `landing/dist/`.

## Editing content

Every piece of page copy lives in `src/content/*.json`. Components only read
those files — no copy is hardcoded in the React components.

| File | What it controls |
| --- | --- |
| `site.json` | Page title/meta, navigation links, footer links, copyright |
| `hero.json` | Hero tagline, description, CTAs, terminal snippet, quick facts |
| `problems.json` | "What do current solutions lack?" section |
| `solutions.json` | "How serve-my-md closes every gap" section (matched to problems by `id`) |
| `performance.json` | Benchmark numbers, range meter, build/production pillars, stats |
| `versions.json` | Documentation version links (`/v2`, `/v1`) in the nav, cards, and footer |

### Adding a future major version

Add one entry to the `versions` array in `src/content/versions.json`:

```json
{
  "id": "v3",
  "version": "v3.0.0",
  "name": "v3 docs",
  "status": "Latest",
  "href": "/v3",
  "description": "What changed in v3.",
  "cta": "Open v3 docs",
  "featured": true
}
```

Set `featured: true` on the new version and `false` on the previous one. The
navigation, version cards, and footer update automatically.
