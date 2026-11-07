# Feature: Footnotes

Test page for footnote support (`markdown-it-footnote`).

## Basic Footnotes

Here's a sentence with a footnote[^1].

Another sentence with another footnote[^2].

## Footnote Definitions

[^1]: This is the first footnote. It can contain **bold**, *italic*, and `code`.

[^2]: This is the second footnote. It can have multiple paragraphs.

    Indented paragraph in the same footnote.

    Even more paragraphs.

## Named Footnotes

Reference with a name[^note-name].

[^note-name]: A named footnote (easier to reference).

## Multiple References to Same Footnote

You can reference the same footnote multiple times[^shared].

Later in the document[^shared].

And again[^shared].

[^shared]: This footnote is referenced three times.

## Footnotes in Different Contexts

### In Paragraphs

Text with footnote[^para] in the middle.

[^para]: Footnote in paragraph.

### In Lists

- List item with footnote[^list]
- Another item[^list2]

[^list]: Footnote in list.
[^list2]: Another list footnote.

### In Blockquotes

> Quoted text with footnote[^quote].
> 
> [^quote]: Footnote in blockquote.

### In Tables

| Column | Content |
|--------|---------|
| A | Cell with footnote[^table] |
| B | Normal cell |

[^table]: Footnote in table.

### In Code Blocks

Footnotes don't work inside code blocks (treated as literal text):

```markdown
This has [^fake] but it's not a real footnote.
```

## Long Footnotes

[^long]: This is a very long footnote that contains a lot of text to test how the rendering handles extended footnote content. It can include multiple sentences. It can include **formatting**. It can include `code`. It can include [links](https://example.com). It can even include lists:

    - Nested list item 1
    - Nested list item 2

    And multiple paragraphs with proper indentation.

## Footnote Backlinks

In the rendered HTML, footnotes have backlinks (↩) to return to the reference.

## Testing Checklist

- [ ] Basic footnotes render
- [ ] Multiple footnotes
- [ ] Named footnotes
- [ ] Multiple references to same footnote
- [ ] Multi-paragraph footnotes
- [ ] Footnotes in various contexts (paragraph, list, blockquote, table)
- [ ] Long footnotes with formatting
- [ ] Backlinks present in HTML
- [ ] Footnote numbers sequential