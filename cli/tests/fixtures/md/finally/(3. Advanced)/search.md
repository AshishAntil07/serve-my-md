# Search

Test page for full-text search functionality.

## Search Features

- **Shortcut**: `Ctrl+Shift+F` (or `Cmd+Shift+F` on Mac)
- **Scope**: Current page + all other pages
- **Index**: Built at build time from markdown content
- **Results**: Show page title, section, preview snippet

## Search Index Content

The search index includes:
- Page titles (from first heading)
- Section headings (h1-h6)
- Paragraph text (preview ~250 chars)
- Keywords (bold, italic, code text)
- Code block content

## Test Content for Search

### Unique Terms

Search for these unique terms to verify indexing:

- `FINALLY-SEARCH-TEST-UNIQUE-ALPHA`
- `FINALLY-SEARCH-TEST-UNIQUE-BETA`
- `FINALLY-SEARCH-TEST-UNIQUE-GAMMA`

### Code-Related Terms

- `function fibonacci`
- `const x = 42`
- `console.log`
- `async function`

### Markdown Feature Terms

- `footnote reference`
- `task list`
- `syntax highlighting`
- `OpenGraph configuration`

### Special Terms

- `🎉` (emoji)
- `中文` (Chinese)
- `日本語` (Japanese)
- `한국어` (Korean)

## Search Behavior

1. **Open search**: Press `Ctrl+Shift+F`
2. **Type query**: Results filter in real-time
3. **Navigate**: Arrow keys to select, Enter to open
4. **Close**: Escape key or click outside

## Search Result Format

Each result shows:
- Page title (clickable)
- Section heading (if matched in section)
- Preview snippet with highlighted match
- Page URL

## Testing Checklist

- [ ] Search opens with `Ctrl+Shift+F`
- [ ] Results appear for single-word queries
- [ ] Results appear for multi-word queries
- [ ] Results include current page matches
- [ ] Results include other page matches
- [ ] Code content searchable
- [ ] Special characters searchable
- [ ] Unicode searchable
- [ ] Navigation works from results
- [ ] Keyboard navigation in results
- [ ] Close with Escape works