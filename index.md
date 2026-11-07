# serve-my-md Docs

Welcome to the docs for `serve-my-md` **v2.0.0**.

A tiny CLI that turns markdown files into a fast, SEO-friendly static docs site.

## Start here

- [Why serve-my-md?](/why-serve-my-md)
- [Getting Started](/getting-started)
- [CLI Reference](/cli-reference)
- [Migrating to v2](/migrating-to-v2)
- [Key Behaviors](/key-behaviors)

### Guide

- [Routing and Sidebar Patterns](/routing-and-sidebar-patterns)
- [Markdown and Rendering](/markdown-and-rendering)
- [Build Output and Assets](/build-output-and-assets)
- [Development Server](/development-server)

### Configuration

- [SMM Config](/smm-config)
- [SMM Ignore](/smm-ignore)

### Examples

- [Structure Examples](/structure-examples)
- [Config Examples](/config-examples)

## What's new in v2

- **`dev` command** — local development server with file watching and live reload.
- **`build` subcommand** — explicit build command: `serve-my-md build -d .`
- **Build-time search index** — structured, section-level search data.
- **New output layout** — `page_data/` artefacts alongside pre-rendered pages.
- **baseRoute-aware output** — routes and files nested under your configured base.
- **Link and image validation markers** — broken references surfaced as `data-*` attributes.

## Future goals

- **Config validation** — Zod-based schema validation of `smm.config.json` with JSON Schema export
- **Sitemap** — automatic `sitemap.xml` generation
- **Per-page Open Graph** — page-level og tags from frontmatter
- **Doctor command** — health checks: config validation, route discovery, broken link detection, and more
- **Optional RSS** — config-enableable RSS feed for blog/changelog content
- **SchemaStore upload** — publish JSON Schema to SchemaStore once stable
