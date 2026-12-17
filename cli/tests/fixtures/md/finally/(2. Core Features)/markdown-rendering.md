# Markdown Rendering

Test page for **markdown-it** rendering with all supported features.

## Headings

# Heading 1
## Heading 2
### Heading 3
#### Heading 4
##### Heading 5
###### Heading 6

## Text Formatting

**Bold text**  
*Italic text*  
***Bold and italic***  
~~Strikethrough~~  
`Inline code`  
**Bold with *nested italic***

## Lists

### Unordered

- Item 1
- Item 2
  - Nested 2.1
  - Nested 2.2
- Item 3

### Ordered

1. First item
2. Second item
   1. Nested ordered
   2. Another nested
3. Third item

### Task Lists

- [ ] Unchecked task
- [x] Completed task
- [ ] Another task
- [x] Done task

## Blockquotes

> Simple blockquote
> Continued on next line

> **Bold in blockquote**
> *Italic in blockquote*
> `Code in blockquote`
> [Link in blockquote](/index.md)

> Nested blockquote
>> Deeper level
>>> Even deeper

## Code Blocks

### JavaScript

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(10)); // 55
```

### Python

```python
def hello(name: str) -> str:
    return f"Hello, {name}!"

print(hello("World"))
```

### Bash

```bash
# Deploy script
npm run build
rsync -avz dist/ user@server:/var/www/docs/
```

### JSON

```json
{
  "name": "serve-my-md",
  "version": "1.0.0",
  "features": ["markdown", "static-site", "search"]
}
```

### No Language

```
Plain text code block
No syntax highlighting
```

## Tables

### Basic Table

| Header 1 | Header 2 | Header 3 |
|----------|----------|----------|
| Cell 1   | Cell 2   | Cell 3   |
| Cell 4   | Cell 5   | Cell 6   |

### Aligned Table

| Left | Center | Right |
|:-----|:------:|------:|
| L1   | C1     | R1    |
| L2   | C2     | R2    |
| L3   | C3     | R3    |

### Complex Table

| Feature | Supported | Plugin | Notes |
|---------|-----------|--------|-------|
| Headings | ✅ | Core | h1-h6 |
| Tables | ✅ | Core | GFM style |
| Footnotes | ✅ | markdown-it-footnote | `[^1]` |
| Task Lists | ✅ | markdown-it-task-lists | `- [ ]` |
| Syntax Highlight | ✅ | Prism.js | Auto-load langs |
| HTML | ✅ | Core | `html: true` |
| Typographer | ❌ | - | Disabled default |

## Horizontal Rules

---

***

___

## Links

[External link](https://example.com)  
[Link with title](https://example.com "Example Site")  
[Internal link](/guides/getting-started.md)  
[Relative link](/guides/getting-started.md)  
<https://autolink.com>  
<email@example.com>

## Images

![Alt text](https://example.com/image.png)  
![Image with title](https://example.com/image.png "Tooltip")  
![Local image](/assets/logo.png)

## Footnotes

Here's a sentence with a footnote[^1].

Another footnote reference[^2].

[^1]: This is the first footnote with **bold** text.
[^2]: This is the second footnote. It can have multiple paragraphs.

    Indented paragraph in footnote.

## HTML in Markdown

<div class="custom-container">
  <h4>Custom HTML Block</h4>
  <p>This is rendered as raw HTML because <code>html: true</code> in config.</p>
</div>

<details>
<summary>Click to expand</summary>
Hidden content revealed on click!
</details>

<!-- HTML comment (not rendered) -->

## Definition Lists (if supported)

Term 1
: Definition 1

Term 2
: Definition 2a
: Definition 2b

## Abbreviations (if supported)

*[HTML]: HyperText Markup Language
*[CSS]: Cascading Style Sheets
*[JS]: JavaScript

HTML and CSS are web technologies. JS makes them interactive.

## Sub/Superscript (if typographer enabled)

H~2~O and X^2^

## Smart Punctuation (if typographer enabled)

"Smart quotes" and 'single quotes' and -- dashes -- and --- em dashes --- and ... ellipsis ...