# Development Server

`serve-my-md dev` runs a local development server for your docs site, watches your files, and reloads open pages when something changes.

## Usage

```bash
serve-my-md dev --directory ./docs --port 3000
```

## Options

| Option                   | Description                         |
| ------------------------ | ----------------------------------- |
| `-d, --directory <path>` | Docs root path (default: `.`)       |
| `-p, --port <port>`      | Port to listen on (default: `3000`) |

## First run

The dev server serves the packaged web assets from the output directory. If `outDir` does not exist yet, run `serve-my-md build` once before starting the dev server.

## What it does

- Builds the site into memory instead of writing files to `outDir`.
- Watches the docs root for changes, respecting `.smmignore`.
- Debounces rapid changes (300ms), rebuilds, then notifies connected browsers.
- Injects a small WebSocket reload script into HTML responses only — the production build never contains it.
- Resolves requests in this order: exact path, `<path>.html`, `<path>/index.html`.
- Serves public assets with their proper MIME types.
- Serves the packaged CSS and JS bundles under `<baseRoute>/assets/`.

## Live reload

A WebSocket server runs on the same port. After a rebuild, every connected client receives a `reload` message and refreshes the page. If the connection drops, the injected script reconnects automatically.

## `baseRoute` behavior

The dev server understands `baseRoute`. Requests outside the configured base are redirected (301) to the base-prefixed URL:

```text
GET /            →  301  /docs
GET /docs/       →  200
```

This mirrors how the built site is expected to be served.

## What it is not

- It is not a Vite dev server and does not provide hot module replacement. Changes trigger a full page reload.
- It does not write a deployable `dist/` directory. Use `serve-my-md build` for that.

## Typical workflow

```bash
# once, to create the output directory and packaged assets
serve-my-md build -d ./docs

# then iterate
serve-my-md dev -d ./docs -p 3000
```
