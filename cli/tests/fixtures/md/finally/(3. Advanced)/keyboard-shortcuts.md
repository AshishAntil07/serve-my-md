# Keyboard Shortcuts

Test page for keyboard navigation shortcuts.

## Supported Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+Shift+F` | Open search |
| `Alt+Enter` | Next page |
| `Alt+Shift+Enter` | Previous page |
| `Escape` | Close search/modal |
| `Tab` | Navigate focusable elements |
| `Arrow keys` | Navigate search results |

## Navigation Order

Pages ordered by sidebar sequence (respects `sortRoutes` and `trimIndexFromPath`).

### This Fixture's Page Order

1. `/` (index.md - Home)
2. `/installation` (Getting Started grouper)
3. `/quick-start`
4. `/config-basics`
5. `/markdown-rendering` (Core Features grouper)
6. `/routing-sidebar`
7. `/groupers-directories`
8. `/index-pages`
9. `/file-ordering`
10. `/opengraph-config` (Advanced grouper)
11. `/custom-fonts`
12. `/public-assets`
13. `/base-route`
14. `/themes`
15. `/search`
16. `/keyboard-shortcuts`
17. `/markdown-it-options` (Features dir)
18. `/prism-highlighting`
19. `/linkify`
20. `/task-lists`
21. `/footnotes`
22. `/getting-started` (Guides dir)
23. `/configuration`
24. `/deployment`
25. `/cli-commands` (API dir)
26. `/config-schema`
27. `/js-api`
28. `/markdown-syntax` (References dir)
29. `/config-options`
30. `/ignore-patterns`
31. `/empty-files` (Edge Cases dir)
32. `/unicode-filenames`
33. `/long-paths`
34. `/circular-links`
35. `/mixed-content`

## Shortcut Behavior

### Alt+Enter (Next Page)

- Navigates to next page in sequence
- Wraps to first page after last
- Updates URL and browser history
- Triggers client-side navigation (no reload)

### Alt+Shift+Enter (Previous Page)

- Navigates to previous page in sequence
- Wraps to last page before first
- Updates URL and browser history

### Search Shortcut

`Ctrl+Shift+F` opens search modal with focus on input.

## Focus Management

- Keyboard navigation respects focus order
- Skip links for accessibility
- Focus trapped in modals (search)
- Visible focus indicators

## Testing Checklist

- [ ] `Ctrl+Shift+F` opens search
- [ ] `Alt+Enter` goes to next page
- [ ] `Alt+Shift+Enter` goes to previous page
- [ ] Navigation wraps correctly
- [ ] History updated (back button works)
- [ ] No page reload on navigation
- [ ] Focus managed correctly
- [ ] Works in all themes
- [ ] Works on mobile (if applicable)