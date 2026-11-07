# Themes

Test page for theme configuration (light/dark/auto).

## Theme Config

```json
{
  "defaultTheme": "auto"
}
```

## Theme Values

| Value | Behavior |
|-------|----------|
| `"light"` | Force light mode |
| `"dark"` | Force dark mode |
| `"auto"` | Follow system preference (default) |

## This Fixture

- `defaultTheme: "auto"` — follows system preference
- User can toggle via theme button in header

## Theme Toggle

The web app includes a theme toggle button (sun/moon icon) in the header.

Clicking it:
1. Toggles theme immediately
2. Persists preference in `localStorage`
3. Overrides `defaultTheme` for future visits

## CSS Variables

Themes controlled via CSS custom properties:

```css
:root {
  --color-bg: #ffffff;
  --color-text: #1a1a1a;
  --color-muted: #666666;
  --color-border: #e0e0e0;
  --color-code-bg: #f5f5f5;
}

[data-theme="dark"] {
  --color-bg: #0d1117;
  --color-text: #e6edf3;
  --color-muted: #8b949e;
  --color-border: #30363d;
  --color-code-bg: #161b22;
}
```

## Theme-Aware Content

### Code Blocks

Code blocks use `--color-code-bg` for background — works in both themes.

```javascript
// This code block adapts to theme
function themeAware() {
  const theme = document.documentElement.dataset.theme;
  return theme === "dark" ? "🌙" : "☀️";
}
```

### Tables

Tables use theme-aware borders and backgrounds.

| Theme | Background | Text |
|-------|------------|------|
| Light | White | Dark |
| Dark | Dark | Light |

### Blockquotes

> Blockquotes adapt to theme colors automatically.

## System Preference Detection

On `"auto"`:
1. Checks `prefers-color-scheme` media query
2. Applies matching theme on first load
3. Listens for changes (updates automatically)

## Testing Checklist

- [ ] `defaultTheme: "light"` forces light
- [ ] `defaultTheme: "dark"` forces dark
- [ ] `defaultTheme: "auto"` follows system
- [ ] Toggle button switches theme
- [ ] Preference persists in localStorage
- [ ] System preference change updates theme (auto mode)
- [ ] All components theme-aware (sidebar, content, code, tables)
- [ ] No flash of wrong theme on load