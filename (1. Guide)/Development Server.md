# Development Server

`serve-my-md dev` runs a local development server for your docs site, watches your files, and refreshes open pages when something changes.

## Usage

```bash
serve-my-md dev --directory ./docs --port 3000
```

## Options

| Option                   | Description                         |
| ------------------------ | ----------------------------------- |
| `-d, --directory <path>` | Docs root path (default: `.`)       |
| `-p, --port <port>`      | Port to listen on (default: `3000`) |

You do not need to run `serve-my-md build` first. The dev server uses the web assets bundled with the CLI and builds your site in memory, so it works on a fresh checkout.

## What it does

- Builds the site into memory instead of writing files to `outDir`.
- Watches the docs root for changes, respecting `.smmignore`.
- Debounces rapid changes (300ms), rebuilds, then notifies connected browsers.
- Injects a small WebSocket script into HTML responses only — the production build never contains it.
- Resolves requests in this order: exact path, `<path>.html`, `<path>/index.html`.
- Serves public assets with their proper MIME types.
- Serves the packaged CSS and JS bundles under `<baseRoute>/assets/`.

## Live reload

A WebSocket server runs on the same port. After a rebuild, every connected client receives a `reload` message. Instead of reloading the whole browser tab, the injected script clears the client-side route cache and app data store. The app immediately re-fetches the latest `page_data/` and re-renders the current page in place.

That means your browser stays on the same URL and the page updates without a full reload. If the connection drops, the injected script reconnects automatically.

## Finding issues with the Orb

The dev server page includes the same **Orb** that ships in production builds. When the current page contains unresolved internal links or missing image sources, a small floating button appears in the bottom-right corner with the number of issues.

- Click the Orb to see a list of the issues on the page.
- Each entry describes the problem, for example a link target that does not exist.
- Click an entry to scroll to the offending element and briefly highlight it.

The Orb only inspects the current page's rendered HTML and only renders when issues are present, so it is very lightweight. It is not a dev-only tool: the same Orb is included in every production build, so broken references stay visible even after deployment. See [Broken link and image markers](</Key Behaviors.md>) for the underlying `data-*` attributes.

## `baseRoute` behavior

The dev server understands `baseRoute`. Requests outside the configured base are redirected (301) to the base-prefixed URL:

```text
GET /            →  301  /docs
GET /docs/       →  200
```

Trailing slashes on the configured `baseRoute` are normalized, so `/docs` and `/docs/` behave the same. Pages, public assets, and the packaged CSS/JS bundles are all served under the base prefix, matching how the built site is expected to be served.

## What it is not

- It is not a Vite dev server and does not provide hot module replacement (HMR). Changes trigger an in-place data refresh, not a full browser reload.
- It does not write a deployable `dist/` directory. Use `serve-my-md build` for that.

## Typical workflow

```bash
serve-my-md dev -d ./docs -p 3000
```

Edit your markdown, save, and the open page updates. When you are ready to deploy, run `serve-my-md build -d ./docs`.

## Related

- [Markdown and Rendering](</(1. Guide)/7. Markdown and Rendering.md>)
- [Key Behaviors](</Key Behaviors.md>)
- [Build Output and Assets](</(1. Guide)/8. Build Output and Assets.md>)
