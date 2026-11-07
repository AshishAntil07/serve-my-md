# Finally - Comprehensive Feature Test Suite

Welcome to the **Finally** test fixture. This fixture tests **all** serve-my-md features in one place.

## Quick Navigation

### Getting Started (Grouper)
- [Installation](/finally/installation)
- [Quick Start](/finally/quick-start)
- [Configuration Basics](/finally/config-basics)

### Core Features (Grouper)
- [Markdown Rendering](/finally/markdown-rendering)
- [Routing & Sidebar](/finally/routing-sidebar)
- [Groupers & Directories](/finally/groupers-directories)
- [Index Pages](/finally/index-pages)
- [File Ordering](/finally/file-ordering)

### Advanced Features (Grouper)
- [OpenGraph Configuration](/finally/opengraph-config)
- [Custom Fonts](/finally/custom-fonts)
- [Public Assets](/finally/public-assets)
- [Base Route](/finally/base-route)
- [Themes](/finally/themes)
- [Search](/finally/search)
- [Keyboard Shortcuts](/finally/keyboard-shortcuts)

### Edge Cases (Grouper)
- [Special Characters in Filenames](/finally/special-chars-filenames)
- [Deep Nesting](/finally/deep-nesting)
- [Ignore Patterns](/finally/ignore-patterns)
- [Internal Links](/finally/internal-links)
- [Syntax Highlighting](/finally/syntax-highlighting)
- [Footnotes & Tasks](/finally/footnotes-tasks)
- [Tables & HTML](/finally/tables-html)

### Regular Directory: Features
- [Feature: Markdown It Options](/finally/features/markdown-it-options)
- [Feature: Prism Highlighting](/finally/features/prism-highlighting)
- [Feature: Linkify](/finally/features/linkify)
- [Feature: Task Lists](/finally/features/task-lists)
- [Feature: Footnotes](/finally/features/footnotes)

### Regular Directory: Guides
- [Guide: Getting Started](/finally/guides/getting-started)
- [Guide: Configuration](/finally/guides/configuration)
- [Guide: Deployment](/finally/guides/deployment)

### Regular Directory: API Reference
- [API: CLI Commands](/finally/api/cli-commands)
- [API: Config Schema](/finally/api/config-schema)
- [API: JavaScript API](/finally/api/js-api)

### Regular Directory: References
- [Reference: Markdown Syntax](/finally/references/markdown-syntax)
- [Reference: Config Options](/finally/references/config-options)
- [Reference: Ignore Patterns](/finally/references/ignore-patterns)

### Regular Directory: Edge Cases
- [Edge: Empty Files](/finally/edge-cases/empty-files)
- [Edge: Unicode Filenames](/finally/edge-cases/unicode-filenames)
- [Edge: Long Paths](/finally/edge-cases/long-paths)
- [Edge: Circular Links](/finally/edge-cases/circular-links)
- [Edge: Mixed Content](/finally/edge-cases/mixed-content)

---

## Test Coverage Summary

| Feature | Tested | Location |
|---------|--------|----------|
| **smm.config.json** (all options) | ✅ | Root config |
| **.smmignore** (glob, negation, comments) | ✅ | Root ignore |
| **Groupers** `(Name)` | ✅ | `(1. Getting Started)`, etc. |
| **Regular directories** | ✅ | `features/`, `guides/`, etc. |
| **index.md** landing pages | ✅ | All directories |
| **trimIndexFromPath** | ✅ | Numbered filenames |
| **sortRoutes** | ✅ | Enabled in config |
| **OpenGraph** (full schema) | ✅ | Config + per-page test |
| **Custom fonts** (title/body/mono) | ✅ | Config |
| **publicPath** | ✅ | `/public` directory |
| **baseRoute** | ✅ | `/finally` |
| **Themes** (light/dark/auto) | ✅ | Config + page test |
| **Syntax highlighting** | ✅ | Code blocks |
| **Footnotes** | ✅ | Dedicated page |
| **Task lists** | ✅ | Dedicated page |
| **Tables** (GFM) | ✅ | Dedicated page |
| **HTML in markdown** | ✅ | Config `html: true` |
| **Internal link handling** | ✅ | Various link formats |
| **Heading anchors** | ✅ | All headings |
| **Search index** | ✅ | Content-rich pages |
| **Special chars in paths** | ✅ | Edge cases |
| **Deep nesting** | ✅ | 5+ levels |
| **Large files** | ✅ | Stress test pages |

---

*This fixture is designed to validate every feature of serve-my-md. Run the build and verify all pages render correctly.*