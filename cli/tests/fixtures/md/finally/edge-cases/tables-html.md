# Edge Case: Tables & HTML

Test page for GFM tables and HTML in markdown edge cases.

## Tables Edge Cases

### Basic Table

| Header 1 | Header 2 | Header 3 |
|----------|----------|----------|
| Cell 1   | Cell 2   | Cell 3   |
| Cell 4   | Cell 5   | Cell 6   |

### Alignment

| Left | Center | Right | None |
|:-----|:------:|------:|------|
| L    | C      | R     | N    |

### Empty Cells

| A | B | C |
|---|---|---|
| 1 |   | 3 |
|   | 5 |   |
| 7 | 8 | 9 |

### Cells with Rich Content

| Feature | Markdown | Rendered |
|---------|----------|----------|
| **Bold** | `**text**` | **text** |
| *Italic* | `*text*` | *text* |
| `Code` | `` `code` `` | `code` |
| [Link](/index.md) | `[text](/url.md)` | [text](/url.md) |
| ![Img](/x.png) | `![alt](/url)` | ![alt](/url) |
| ~~Strike~~ | `~~text~~` | ~~text~~ |
| Footnote[^t1] | `[^1]` | [^1] |

[^t1]: Table footnote.

### Very Wide Table

| Col 1 | Col 2 | Col 3 | Col 4 | Col 5 | Col 6 | Col 7 | Col 8 |
|-------|-------|-------|-------|-------|-------|-------|-------|
| A     | B     | C     | D     | E     | F     | G     | H     |
| 1     | 2     | 3     | 4     | 5     | 6     | 7     | 8     |

### Table with Unicode

| Language | Code | Example |
|----------|------|---------|
| Chinese | `中文` | 你好世界 |
| Japanese | `日本語` | こんにちは世界 |
| Korean | `한국어` | 안녕하세요 세계 |
| Emoji | `🎉` | 🎉🚀💯 |

## HTML in Markdown Edge Cases

Enabled via `markdownItOptions.html: true`.

### Block HTML

<div class="custom-container">
  <h4>Custom HTML Block</h4>
  <p>This div is rendered as raw HTML.</p>
  <ul>
    <li>HTML list item 1</li>
    <li>HTML list item 2</li>
  </ul>
</div>

### Inline HTML

Text with <span style="color: red;">inline HTML</span> and <strong>bold HTML</strong>.

### HTML with Markdown Inside

<div class="markdown-inside">

## Markdown Inside HTML

This **works** because `markdownItOptions.html: true`.

- List item 1
- List item 2

```javascript
// Code inside HTML
console.log("nested");
```

</div>

### Self-Closing Tags (XHTML Output)

<br />
<hr />
<img src="/test.png" alt="Test" />
<input type="text" disabled />

### HTML Comments

<!-- This is an HTML comment -->
Visible content
<!-- Another comment -->

### Details/Summary

<details>
<summary>Click to expand</summary>

Hidden content revealed on click!

- List item
- **Bold** in details

```javascript
// Code in details
console.log("hidden");
```

</details>

### Script/Style Tags

<script>
// This script tag rendered as-is (not executed in static HTML)
console.log("This won't execute in static HTML");
</script>

<style>
/* This style won't apply (scoped to component in SPA) */
.test { color: red; }
</style>

### Invalid HTML

<div>Unclosed div
<p>Paragraph after unclosed div

### Mixed HTML and Markdown

**Markdown bold** then <span>HTML span</span> then *markdown italic*.

> **Markdown quote** with <em>HTML emphasis</em>.

1. **Markdown ordered** with <strong>HTML strong</strong>
2. *Markdown italic* with <code>HTML code</code>

## Testing Checklist

- [ ] Basic tables render
- [ ] Alignment works
- [ ] Empty cells handled
- [ ] Rich content in cells works
- [ ] Wide tables scroll horizontally
- [ ] Unicode in tables works
- [ ] Block HTML renders
- [ ] Inline HTML renders
- [ ] Markdown in HTML works
- [ ] Self-closing tags (XHTML)
- [ ] HTML comments preserved
- [ ] Details/summary works
- [ ] Script/style tags rendered (not executed)
- [ ] Invalid HTML handled gracefully
- [ ] Mixed HTML/markdown works