# serve-my-md

A tiny CLI that generates fast, SEO-friendly static docs websites from markdown files.

## Documentation

Full docs are at [https://serve-my-md.ashishantil.dev/v2](https://serve-my-md.ashishantil.dev/v2).

## Install

```bash
npm i -g serve-my-md
```

## Quick start

Build your site from the folder that contains your markdown docs:

```bash
serve-my-md build
```

Or point it at a directory:

```bash
serve-my-md build --directory ./docs
```

Preview and iterate with the local development server:

```bash
serve-my-md dev --directory ./docs --port 3000
```

The dev server builds the site in memory, watches your files, and refreshes open pages in place after changes — no full page reload and no prior `build` needed. It does not write a deployable `dist/` directory.

## Commands and options

`serve-my-md` has two commands: `build` and `dev`.

### `serve-my-md build [options]`

Builds the static site for a directory.

- `-d, --directory <path>`: docs root path (default: `.`)
- `-i, --interactive`: prompt for the docs root interactively

The build scans markdown files, builds the route tree and search index, copies the packaged web bundle and `publicPath` assets, writes `page_data/` artefacts, and generates a pre-rendered HTML file for every route. The default output directory is `dist/`, configurable with `outDir`.

### `serve-my-md dev [options]`

Starts a local development server that rebuilds in memory and refreshes connected browsers in place.

- `-d, --directory <path>`: docs root path (default: `.`)
- `-p, --port <port>`: port to listen on (default: `3000`)

### Global options

- `-h, --help`: show help for the CLI or a command
- `-V, --version`: print the CLI version

Enable debug logging with `DEBUG=true serve-my-md build -d ./docs`.

> v2 note: bare `serve-my-md --directory .` no longer builds; use `serve-my-md build --directory .` instead. `--skip-build` has been removed.

## Output

```text
dist/
  index.html
  getting-started.html
  guides/
    index.html
    installation.html
  assets/
    index-*.css
    index-*.js
  page_data/
    meta.json
    paths.json
    registry.json
    search_index.json
    routes/
      *.json
```

- Every route gets its own standalone `.html` file with pre-rendered content.
- `page_data/` holds site metadata, the sidebar route tree, the route registry, the build-time search index, and serialized route content.
- When `baseRoute` is set (for example `/docs`), routes and internal links are prefixed with it and output is nested under `<outDir>/<baseRoute>/`.

## Configuration

Place an optional `smm.config.json` at your docs root. Your config is merged over built-in defaults, so you only need to specify overrides.

Supported options: `rootTitle`, `description`, `markdownItOptions`, `baseRoute`, `outDir`, `publicPath`, `defaultTheme`, `favicon`, `logo`, `name`, `showNameWithLogo`, `og`, `sortRoutes`, `trimIndexFromPath`, `version`, and `fonts` (title/body/mono names with optional stylesheet URLs).

Example:

```json
{
  "rootTitle": "My Docs",
  "description": "Team documentation",
  "baseRoute": "/docs",
  "outDir": "dist",
  "defaultTheme": "dark",
  "sortRoutes": true,
  "trimIndexFromPath": true,
  "publicPath": "public"
}
```

- `baseRoute` prefixes links and nests the output directory; trailing slashes are normalized.
- `publicPath` is copied into `<outDir>/<baseRoute>/` and excluded from markdown scanning automatically.
- `markdownItOptions` overrides markdown-it behavior (`linkify` is enabled by default; `fuzzyEmail` is disabled).

### `.smmignore`

Create an optional `.smmignore` at your docs root to exclude paths from markdown traversal and dev-server watching. It uses minimatch glob syntax (including dotfiles), `#` comments, `!` negation, and top-to-bottom evaluation where the last matching rule wins. Patterns are relative to the docs root without a leading slash (for example `dist/**`, not `/dist/**`).

## Routing and sidebar

- `index.md` is the landing page for its directory and is never included in the URL pathname.
- Directories named `(Name)` are **groupers**: they render as labeled, non-collapsible sidebar sections, are skipped from URL pathnames, and cannot contain `index.md`.
- Regular directories render as collapsible sidebar containers and are included in child URLs.
- Numeric filename prefixes (`1. Intro.md`) control ordering. Set `trimIndexFromPath: true` to strip the prefixes from emitted routes.
- With `sortRoutes: true`, `index.md` comes first, regular files/directories next, and groupers last (within each tier, ordered by numeric prefixes and `localeCompare`).
- Route segments are auto-slugified: lowercased, spaces/underscores become `-`, punctuation is removed, and grouper names are excluded.

Link to the markdown source files in your docs (for example `[CLI Reference](/2. CLI Reference.md)`), not the generated routes. The build rewrites `.md` links to final routes, applying `baseRoute`, `trimIndexFromPath`, grouper rules, fragments, and query strings. Absolute, remote, and non-`.md` links are left untouched.

## Features

- **Static site generation** — every page is a standalone `.html` file with pre-rendered content
- **Development server** — in-memory builds, file watching, and in-place refresh without full reloads
- **Build-time search index** — section-level full-text search with direct anchors, toggled with `Ctrl+Shift+F`
- **Broken reference markers** — unresolved `.md` links get `data-invalid-reference` and render as `href="#"`; missing images get `data-invalid-source`
- **In-page Orb** — floating per-page list of broken links and images, included in both dev and production builds
- **Groupers** — directory-based sidebar grouping with `(Name)` syntax, excluded from URLs
- **Keyboard shortcuts** — search (`Ctrl+Shift+F`), close search (`Esc`), next page (`Alt+Enter`), previous page (`Alt+Shift+Enter`)
- **Light/dark themes** — automatic or user-toggleable
- **Responsive** — works on desktop and mobile
- **Accessibility** — keyboard navigation, ARIA labels, semantic landmarks
- **Breadcrumbs** — clear navigation context
- **Custom ordering** — numeric filename prefixes with `trimIndexFromPath` config
- **Rich markdown** — footnotes, task lists, Prism syntax highlighting, auto-generated heading anchors
- **SEO** — per-page titles/descriptions, Open Graph tags, pre-rendered content
- **Font customization** — configurable title/body/mono fonts
- **Public assets** — copy static files via `publicPath` config
- **Base route support** — `baseRoute`-aware links, assets, and nested output

## Future goals

- **Config validation** — Zod-based schema validation of `smm.config.json` with JSON Schema export
- **Sitemap** — automatic `sitemap.xml` generation
- **Per-page Open Graph** — page-level OG tags from frontmatter
- **Doctor command** — health checks: config validation, route discovery, broken link detection, and more
- **Optional RSS** — config-enableable RSS feed for blog/changelog content
- **SchemaStore upload** — publish JSON Schema to SchemaStore once stable
