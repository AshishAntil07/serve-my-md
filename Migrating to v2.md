# Migrating to v2

v2 keeps the markdown, routing, and configuration model from v1, but the CLI surface and build output changed. This page lists everything you need to update.

## The CLI now has subcommands

In v1 a bare invocation built the site:

```bash
# v1
serve-my-md --directory ./docs
```

In v2 you must choose a command:

```bash
# v2
serve-my-md build --directory ./docs
serve-my-md dev --directory ./docs
```

`serve-my-md build -d .` is the direct replacement for the old default behavior.

## `--skip-build` was removed

`--skip-build` was a test-only escape hatch and is no longer accepted. Remove it from scripts and CI.

## The output layout changed

v1 wrote generated data into the web app (`web/src/.generated/output.json` and `paths.json`) and copied `dist/` to your docs root.

v2 writes everything under `<outDir>/<baseRoute>/`:

```text
dist/
  index.html
  getting-started.html
  assets/
  page_data/
    meta.json
    paths.json
    registry.json
    search_index.json
    routes/
      *.json
```

There is no `output.json` anymore. If you consumed `.generated/output.json`, read from `page_data/` instead:

| Old | New |
| --- | --- |
| `.generated/output.json` | `page_data/routes/*.json` (joined through `page_data/registry.json`) |
| `.generated/paths.json` | `page_data/paths.json` |
| — | `page_data/meta.json` |
| — | `page_data/search_index.json` |

See [Build Output and Assets](</(1. Guide)/8. Build Output and Assets.md>).

## `baseRoute` now nests output

In v2, `baseRoute` both prefixes links and nests the output directory. If you set `baseRoute: "/docs"` and `outDir: "dist"`, the site is written to `dist/docs/` instead of `dist/`.

If your host already serves the site from that sub-path this is exactly what you want. If you previously stripped the base prefix before deploying, adjust your deploy configuration or remove `baseRoute`.

## `publicPath` is copied directly to the output

v1 copied `publicPath` into the web app's `public/` directory before a Vite build. v2 copies it straight into `<outDir>/<baseRoute>/`. It is still excluded from markdown scanning automatically.

## Search index is generated for you

Search indexing used to be a future goal. v2 builds `page_data/search_index.json` on every build, and the search UI consumes it. No configuration is required.

## New in v2

- `dev` command with file watching and in-place refresh (no full page reload).
- Build-time search index and section-level search results.
- Heading anchors generated automatically.
- `data-invalid-reference` / `data-invalid-source` markers for broken links and images; invalid links render as `href="#"`.
- In-page Orb that lists broken references per page in both dev and production.

## Migration checklist

1. Replace `serve-my-md --directory <dir>` with `serve-my-md build --directory <dir>`.
2. Remove `--skip-build` from test and CI scripts.
3. Update any tooling that read `web/src/.generated/output.json` or `paths.json`.
4. Check deploy paths if you use `baseRoute`.
5. Rebuild public assets — `publicPath` now lands directly in the output.
6. Optionally adopt `serve-my-md dev` for local development.
