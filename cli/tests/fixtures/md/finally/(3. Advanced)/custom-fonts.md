# Custom Fonts

Test page for font configuration (title, body, mono).

## Font Config Schema

```json
{
  "fonts": {
    "title": {
      "name": "Font Name",
      "url": "https://fonts.googleapis.com/css2?family=Font+Name:wght@400;700&display=swap"
    },
    "body": {
      "name": "Font Name",
      "url": "https://fonts.googleapis.com/css2?family=Font+Name:ital,wght@0,400;1,400&display=swap"
    },
    "mono": {
      "name": "Font Name",
      "url": "https://fonts.googleapis.com/css2?family=Font+Name:wght@400;700&display=swap"
    }
  }
}
```

## This Fixture's Config

```json
{
  "fonts": {
    "title": {
      "name": "Space Grotesk",
      "url": "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;700&display=swap"
    },
    "body": {
      "name": "DM Sans",
      "url": "https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;1,400&display=swap"
    },
    "mono": {
      "name": "Fira Code",
      "url": "https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;700&display=swap"
    }
  }
}
```

## Font Usage

| Font | CSS Variable | Used For |
|------|--------------|----------|
| Title | `--font-title` | Headings (h1-h6), logo text |
| Body | `--font-body` | Paragraphs, lists, general text |
| Mono | `--font-mono` | Code blocks, inline code, pre |

## Google Fonts URL Format

Required format for `url`:
```
https://fonts.googleapis.com/css2?family=Font+Name:wght@400;700&display=swap
```

- Use `+` for spaces in font name
- Specify weights: `wght@400;700` or range `wght@100..900`
- Include `&display=swap` for performance

## Testing Fonts

### Title Font (Space Grotesk)

# Heading 1 - Space Grotesk
## Heading 2 - Space Grotesk
### Heading 3 - Space Grotesk

### Body Font (DM Sans)

This paragraph uses **DM Sans** for body text. It should be readable and clean for long-form content.

The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet.

### Mono Font (Fira Code)

Inline code: `const x = 42;`

Code block:
```javascript
function hello() {
  console.log("Hello, Fira Code!");
  const ligatures = ["=>", "!=", ">=", "<=", "==", "==="];
  return ligatures;
}
```

## Font Fallbacks

If Google Fonts fails to load, system fallbacks apply:
- Title: `system-ui, sans-serif`
- Body: `system-ui, serif`
- Mono: `monospace`

## Testing Checklist

- [ ] Title font loads on headings
- [ ] Body font loads on paragraphs
- [ ] Mono font loads on code
- [ ] Font URLs injected in HTML `<head>`
- [ ] `preconnect` hints for fonts.googleapis.com
- [ ] Fallback works when offline