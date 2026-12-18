# serve-my-md Docs

Welcome to the docs for `serve-my-md` **v2.0.0**.

A tiny CLI that turns markdown files into a fast, SEO-friendly static docs site.

## Start here

- [Why serve-my-md?](</Why serve-my-md.md>)
- [Getting Started](</1. Getting Started.md>)
- [CLI Reference](</2. CLI Reference.md>)
- [Migrating to v2](</Migrating to v2.md>)
- [Key Behaviors](</Key Behaviors.md>)

### Guide

- [Routing and Sidebar Patterns](</(1. Guide)/3. Routing and Sidebar Patterns.md>)
- [Markdown and Rendering](</(1. Guide)/7. Markdown and Rendering.md>)
- [Build Output and Assets](</(1. Guide)/8. Build Output and Assets.md>)
- [Development Server](</(1. Guide)/Development Server.md>)

### Configuration

- [SMM Config](</(2. Configuration)/4. SMM Config/index.md>)
- [SMM Ignore](</(2. Configuration)/5. SMM Ignore/index.md>)

### Examples

- [Structure Examples](</(3. Examples)/1. Structure Examples.md>)
- [Config Examples](</(3. Examples)/2. Config Examples.md>)

## What's new in v2

- **`dev` command** — local development server with file watching and in-place data refresh.
- **`build` subcommand** — explicit build command: `serve-my-md build -d .`
- **Build-time search index** — structured, section-level search data.
- **New output layout** — `page_data/` artefacts alongside pre-rendered pages.
- **baseRoute-aware output** — routes and files nested under your configured base.
- **Link and image validation markers** — broken references surfaced as `data-*` attributes, with invalid links rendered as `href="#"`.
- **In-page issue Orb** — a floating, per-page list of broken links and images, shipped in both dev and production.

## Future goals

- **Config validation** — Zod-based schema validation of `smm.config.json` with JSON Schema export
- **Sitemap** — automatic `sitemap.xml` generation
- **Per-page Open Graph** — page-level og tags from frontmatter
- **Doctor command** — health checks: config validation, route discovery, broken link detection, and more
- **Optional RSS** — config-enableable RSS feed for blog/changelog content
- **SchemaStore upload** — publish JSON Schema to SchemaStore once stable
