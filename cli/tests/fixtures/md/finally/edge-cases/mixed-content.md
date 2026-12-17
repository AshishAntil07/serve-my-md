# Edge Case: Mixed Content

Test page for mixed markdown features in complex combinations.

## Complex Nesting

### Heading with Formatting

# **Bold** *Italic* `Code` [Link](/index.md) Heading

### Blockquote with Everything

> # Heading in Quote
> 
> **Bold** and *italic* and `code` and [link](/index.md)
> 
> - List item 1
> - [ ] Task in quote
> - [x] Done task
> 
> ```javascript
> // Code in blockquote
> const x = 1;
> ```
> 
> | Table | In | Quote |
> |-------|----|-------|
> | A     | B  | C     |
> 
> > Nested blockquote
> >> Deeper

### List with Complex Items

1. **Ordered** with *formatting* and `code`
   - Nested bullet with [link](/index.md)
   - [ ] Task in ordered list
   - [x] Done task
   
   ```python
   # Code in list item
   def func(): pass
   ```

2. Another item with footnote[^listfn]

[^listfn]: Footnote in list.

### Table with Rich Content

| Feature | Markdown | Rendered |
|---------|----------|----------|
| **Bold** | `**text**` | **text** |
| *Italic* | `*text*` | *text* |
| `Code` | `` `code` `` | `code` |
| [Link](/index.md) | `[text](/url.md)` | [text](/url.md) |
| ![Img](/x.png) | `![alt](/url)` | ![alt](/url) |
| ~~Strike~~ | `~~text~~` | ~~text~~ |
| Footnote[^tfn] | `[^1]` | [^1] |

[^tfn]: Table footnote.

### Code Block with Special Chars

```markdown
# This is markdown inside a code block
- It won't be rendered
- [Link](/fake) stays literal
- **Bold** stays literal
```

### HTML Mixed with Markdown

<div class="markdown-mix">
  
## Markdown Inside HTML

This **works** because `markdownItOptions.html: true`.

- List item
- [Link](/index.md)

```javascript
// Code inside HTML div
console.log("nested");
```

</div>

### Footnotes Everywhere

Paragraph with footnote[^p1].

- List item with footnote[^l1]
- Another[^l2]

> Blockquote with footnote[^b1]

| Cell | Footnote[^t1] |
|------|---------------|

[^p1]: Paragraph footnote.
[^l1]: List footnote 1.
[^l2]: List footnote 2.
[^b1]: Blockquote footnote.
[^t1]: Table footnote.

### Task Lists with Rich Content

- [ ] **Bold** task with *italic*
- [x] `Code` task with [link](/index.md)
- [ ] Task with footnote[^taskfn]
- [x] ~~Done~~ task

[^taskfn]: Task footnote.

### Multiple Features Combined

#### Heading → List → Code → Table → Footnote

## Section 1

Content with footnote[^s1].

### Subsection

- Item 1
- Item 2[^s2]

```rust
// Rust code
fn main() { println!("hello"); }
```

| Col | Data |
|-----|------|
| A   | 1    |

[^s1]: Section footnote.
[^s2]: Subsection footnote.

## Testing Checklist

- [ ] All combinations render without error
- [ ] Nesting depth handled
- [ ] Footnotes work in all contexts
- [ ] HTML + Markdown mixed works
- [ ] Tables with rich content work
- [ ] Task lists with formatting work
- [ ] Code blocks in all contexts
- [ ] Blockquotes with everything work
- [ ] Search indexes all content
- [ ] Heading anchors generated