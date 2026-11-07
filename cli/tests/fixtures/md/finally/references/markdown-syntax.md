# Reference: Markdown Syntax

Complete markdown syntax reference for serve-my-md.

## Headings

```markdown
# H1
## H2
### H3
#### H4
##### H5
###### H6
```

## Text Formatting

| Syntax | Example | Output |
|--------|---------|--------|
| `**bold**` | **bold** | Bold |
| `*italic*` | *italic* | Italic |
| `***bold italic***` | ***bold italic*** | Bold Italic |
| `~~strike~~` | ~~strike~~ | Strikethrough |
| `` `code` `` | `code` | Inline Code |

## Lists

### Unordered

```markdown
- Item 1
- Item 2
  - Nested
  - Nested
- Item 3
```

### Ordered

```markdown
1. First
2. Second
   1. Nested
   2. Nested
3. Third
```

### Task Lists

```markdown
- [ ] Unchecked
- [x] Checked
```

## Blockquotes

```markdown
> Quote
> Continued

> Nested
>> Deeper
```

## Code

### Inline

`` `code` ``

### Blocks

````markdown
```javascript
function hello() {
  console.log("world");
}
```
````

## Tables

```markdown
| Header 1 | Header 2 |
|----------|----------|
| Cell 1   | Cell 2   |
| Cell 3   | Cell 4   |
```

### Alignment

```markdown
| Left | Center | Right |
|:-----|:------:|------:|
| L    | C      | R     |
```

## Links

```markdown
[Text](URL)
[Text](URL "Title")
[Relative](/path)
[Reference][ref]

[ref]: URL "Title"
```

## Images

```markdown
![Alt](URL)
![Alt](URL "Title")
```

## Horizontal Rules

```markdown
---
***
___
```

## Footnotes

```markdown
Text[^1].

[^1]: Footnote content.
```

## HTML

Enabled via `markdownItOptions.html: true`:

```markdown
<div class="custom">HTML content</div>

<details>
<summary>Summary</summary>
Details
</details>
```

## Special Features

### Auto-Links

```markdown
https://example.com
email@test.com
```

### Escaping

```markdown
\*escaped\*
\_escaped\_
```

### Unicode

```markdown
🎉 🚀 中文 日本語 한국어
```

## Unsupported (by default)

- Definition lists
- Abbreviations
- Sub/superscript (needs `typographer: true`)
- Smart punctuation (needs `typographer: true`)
- Emoji shortcodes (`:smile:`)

## Configurable via markdownItOptions

```json
{
  "markdownItOptions": {
    "html": true,
    "breaks": true,
    "linkify": true,
    "typographer": false
  }
}
```