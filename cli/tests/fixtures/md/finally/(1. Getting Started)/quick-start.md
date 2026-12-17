# Quick Start

Get up and running with serve-my-md in minutes.

## Install

```bash
npm i -g serve-my-md
```

## Run

```bash
serve-my-md --directory ./my-docs
```

## What Happens

1. Scans `my-docs/` for `.md` files
2. Builds route tree from directory structure
3. Parses markdown to HTML
4. Generates static HTML files (SSG)
5. Outputs to `my-docs/dist/`

## Directory Structure Example

```text
my-docs/
├── index.md           ← Landing page → /
├── guides/
│   ├── index.md       → /guides
│   └── setup.md       → /guides/setup
├── (Reference)/       ← Grouper (no URL segment)
│   ├── api.md         → /api
│   └── cli.md         → /cli
└── smm.config.json    ← Optional config
```

## Key Concepts

| Concept | Description |
|---------|-------------|
| `index.md` | Landing page, no URL segment |
| Regular dir | Collapsible sidebar, in URL |
| `(Grouper)` | Sidebar label, NOT in URL |
| Numeric prefix | `1. file.md` for ordering |

## Next Steps

- [Configuration Basics](</(1. Getting Started)/config-basics.md>)
- [Markdown Rendering](</(2. Core Features)/markdown-rendering.md>)
- [Routing & Sidebar](</(2. Core Features)/routing-sidebar.md>)