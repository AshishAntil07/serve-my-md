# Key Behaviors

## `baseRoute` prefixes links and nests output

Set `baseRoute` in `smm.config.json` (for example `/docs`) when the site is served from a sub-path.

- Internal markdown links such as `[text](/some-page.md)` are rewritten with the base prefix automatically.
- Output is written under `<outDir>/<baseRoute>/`, so `outDir: "dist"` and `baseRoute: "/docs"` produces `dist/docs/`.
- The generated HTML references assets under the base route as well.

Change the base in one place and every link and output file follows. Trailing slashes in `baseRoute` are normalized when the CLI loads config, so `/docs` and `/docs/` behave the same.

## Sorting and indexing

Pages, directories, and groupers are sorted automatically when `sortRoutes: true`:

1. `index.md` always comes first.
2. Regular files and directories come next, sorted lexicographically.
3. Groupers `(Name)` come last, after all regular items.

Numeric prefixes on filenames (`1. intro.md`, `2. setup.md`) control ordering within each tier. The prefix is stripped from the emitted URL when `trimIndexFromPath: true`.

Grouper indexes only affect order among other groupers — they never collide with file/directory indexes since groupers always sort after regular items.

## SSG pre-rendering

Every page is a standalone `.html` file with pre-rendered markdown content baked into the DOM. Search engines see the full content immediately. After the page loads, the React SPA hydrates and takes over for seamless client-side navigation.

## Groupers

Directories named `(Name)` act as groupers:

- Rendered as a labeled section in the sidebar (not collapsible).
- Skipped from URL pathnames — files inside sit at the grouper's parent URL level.
- Cannot contain `index.md`.
- Can be ordered with numeric prefixes: `(1. Guide)`, `(2. Reference)`.

## Client-side link interception

Internal markdown links (`[text](/path.md)`) are intercepted by the SPA router — navigating them does not cause a full page reload. External links (`https://...`) open normally.

## Intent-based preloading

When you hover over or touch a link, its content is preloaded in the background. Navigation feels instant because the data is ready before you click.

## Auto-slug generation

Route path segments are automatically normalized:

- Lowercased
- Spaces and underscores become `-`
- Punctuation (`.,;"'\\:<>`?!` and a few others) is removed
- Grouper directory names like `(Group)` are excluded entirely

No need to manually craft URL-safe filenames.

## `index.md` as landing page

- `index.md` represents the landing page for its directory.
- It is never included in the URL pathname — internally maps to `""`.
- If a directory contains only `index.md` and no other files, it collapses to a leaf node (no collapsible).

## `publicPath` is copied into the output

If `publicPath` is set in config, that directory is:

- Copied into `<outDir>/<baseRoute>/` during the build.
- Automatically excluded from markdown scanning — no need to also add it to `.smmignore`.
- Served by the dev server as-is.

In v1 this directory was copied into the web app before a Vite build. In v2 the CLI uses the packaged web bundle and copies public files directly into the output.

## Config merge with sensible defaults

`smm.config.json` is merged over built-in defaults. You only need to specify what you want to override. Missing options fall back to the CLI's internal defaults — the config file is entirely optional.

## `.smmignore` glob patterns

Create `.smmignore` at your docs root to exclude paths during markdown traversal:

- Lines starting with `#` are comments.
- Empty lines are ignored.
- Patterns are matched with minimatch (including dotfiles).
- Prefix with `!` to un-ignore.
- Rules are evaluated top-to-bottom; the last matching rule wins.

## Build-time search index

Every build writes `page_data/search_index.json`, containing a record per page with:

- Page title and route
- Section headings with anchors
- Text previews and keywords

The search UI queries this index locally, so no external search service is required.

## Broken link and image markers

- Unresolved internal `.md` links receive `data-invalid-reference` and render with `href="#"` so they cannot navigate to a wrong page.
- Image sources not found under `publicPath` receive `data-invalid-source`.
- Invalid internal links are also styled as errors in the rendered page.

These attributes make broken references easy to find and style without making the build fail. The in-page **Orb** uses them to show a per-page issue list in both the dev server and production builds. See [Development Server](</(1. Guide)/Development Server.md>).

## Development server live reload

`serve-my-md dev` rebuilds the site in memory when watched files change, then notifies connected browsers over a WebSocket. Instead of reloading the whole browser tab, the injected script clears the client-side route cache and app data store; the app then re-fetches the latest route data and re-renders the current page in place. The reload script is injected before `</head>` only in dev responses — it is never written into the production build.
