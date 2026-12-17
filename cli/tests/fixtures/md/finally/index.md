# Finally - Comprehensive Feature Test Suite

Welcome to the **Finally** test fixture. This fixture tests **all** serve-my-md features in one place.

## Quick Navigation

### Getting Started (Grouper)
- [Installation](</(1. Getting Started)/installation.md>)
- [Quick Start](</(1. Getting Started)/quick-start.md>)
- [Configuration Basics](</(1. Getting Started)/config-basics.md>)

### Core Features (Grouper)
- [Markdown Rendering](</(2. Core Features)/markdown-rendering.md>)
- [Routing & Sidebar](</(2. Core Features)/routing-sidebar.md>)
- [Groupers & Directories](</(2. Core Features)/groupers-directories.md>)
- [Index Pages](</(2. Core Features)/index-pages.md>)
- [File Ordering](</(2. Core Features)/file-ordering.md>)

### Advanced Features (Grouper)
- [OpenGraph Configuration](</(3. Advanced)/opengraph-config.md>)
- [Custom Fonts](</(3. Advanced)/custom-fonts.md>)
- [Public Assets](</(3. Advanced)/public-assets.md>)
- [Base Route](</(3. Advanced)/base-route.md>)
- [Themes](</(3. Advanced)/themes.md>)
- [Search](</(3. Advanced)/search.md>)
- [Keyboard Shortcuts](</(3. Advanced)/keyboard-shortcuts.md>)

### Edge Cases (Grouper)
- [Special Characters in Filenames](/edge-cases/special-chars-filenames.md)
- [Deep Nesting](/edge-cases/deep-nesting.md)
- [Ignore Patterns](/edge-cases/ignore-patterns.md)
- [Internal Links](/edge-cases/internal-links.md)
- [Syntax Highlighting](/edge-cases/syntax-highlighting.md)
- [Footnotes & Tasks](/edge-cases/footnotes-tasks.md)
- [Tables & HTML](/edge-cases/tables-html.md)

### Regular Directory: Features
- [Feature: Markdown It Options](/features/markdown-it-options.md)
- [Feature: Prism Highlighting](/features/prism-highlighting.md)
- [Feature: Linkify](/features/linkify.md)
- [Feature: Task Lists](/features/task-lists.md)
- [Feature: Footnotes](/features/footnotes.md)

### Regular Directory: Guides
- [Guide: Getting Started](/guides/getting-started.md)
- [Guide: Configuration](/guides/configuration.md)
- [Guide: Deployment](/guides/deployment.md)

### Regular Directory: API Reference
- [API: CLI Commands](/api/cli-commands.md)
- [API: Config Schema](/api/config-schema.md)
- [API: JavaScript API](/api/js-api.md)

### Regular Directory: References
- [Reference: Markdown Syntax](/references/markdown-syntax.md)
- [Reference: Config Options](/references/config-options.md)
- [Reference: Ignore Patterns](/references/ignore-patterns.md)

### Regular Directory: Edge Cases
- [Edge: Empty Files](/edge-cases/empty-files.md)
- [Edge: Unicode Filenames](/edge-cases/unicode-filenames.md)
- [Edge: Long Paths](/edge-cases/long-paths.md)
- [Edge: Circular Links](/edge-cases/circular-links.md)
- [Edge: Mixed Content](/edge-cases/mixed-content.md)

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