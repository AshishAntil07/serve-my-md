# Edge Case: Footnotes & Task Lists

Test page for footnotes and task lists in complex scenarios.

## Footnotes Edge Cases

### Many Footnotes

This page has many footnotes[^fn1], including references[^fn2] to the same footnote[^fn2] multiple times[^fn2], and footnotes in different contexts[^fn3].

[^fn1]: First footnote with **formatting**.
[^fn2]: Shared footnote referenced multiple times.
[^fn3]: Footnote in different context.

### Footnotes in All Contexts

Paragraph footnote[^p1].

- List item footnote[^l1]
- Another list footnote[^l2]

1. Ordered item footnote[^o1]
2. Another ordered footnote[^o2]

> Blockquote footnote[^b1]
>> Nested blockquote footnote[^nb1]

| Table | Footnote[^t1] |
|-------|---------------|
| Cell  | Content       |

```markdown
Code block with [^fake] footnote (not real)
```

<div>
HTML block with footnote[^h1] (if HTML enabled)
</div>

[^p1]: Paragraph footnote.
[^l1]: List footnote 1.
[^l2]: List footnote 2.
[^o1]: Ordered list footnote 1.
[^o2]: Ordered list footnote 2.
[^b1]: Blockquote footnote.
[^nb1]: Nested blockquote footnote.
[^t1]: Table footnote.
[^h1]: HTML block footnote.

### Long Footnotes

[^long]: This is a very long footnote that contains extensive content to test rendering of extended footnote text. It includes multiple paragraphs.

    This is the second paragraph of the long footnote, indented to continue the same footnote.

    This is the third paragraph with **bold**, *italic*, `code`, and [links](https://example.com).

    - It can even contain lists
    - With multiple items
    - And sub-items
      - Like this
      - And this

    And a final paragraph.

### Footnote Backlinks

Each footnote should have a backlink (↩) to return to the reference point.

## Task Lists Edge Cases

### All States

- [ ] Unchecked
- [x] Checked
- [ ] Another unchecked
- [x] Another checked

### Nested Tasks

- [ ] Parent task
  - [ ] Child 1
  - [x] Child 2 (done)
    - [ ] Grandchild
    - [x] Grandchild done
  - [ ] Child 3

### Mixed with Regular Lists

1. Ordered item
2. [ ] Task in ordered list
3. [x] Completed task
4. Regular item

- Regular bullet
- [ ] Task in bullet list
- [x] Completed task
- Another bullet

### Tasks with Rich Content

- [ ] **Bold** task with *italic*
- [x] `Code` task with [link](/index.md)
- [ ] Task with footnote[^task1]
- [x] ~~Strikethrough~~ task
- [ ] Task with `inline code` and **bold**

[^task1]: Task footnote.

### Tasks in Blockquotes

> - [ ] Quoted task
> - [x] Quoted completed
> - Regular quoted item

### Tasks in Tables

| Task | Status |
|------|--------|
| [ ] Task in table | Pending |
| [x] Done task | Complete |

### Many Tasks

- [ ] Task 1
- [ ] Task 2
- [x] Task 3
- [ ] Task 4
- [x] Task 5
- [ ] Task 6
- [ ] Task 7
- [x] Task 8
- [ ] Task 9
- [x] Task 10

## Combined: Footnotes in Tasks

- [ ] Task with footnote[^taskfn]
- [x] Completed task with footnote[^taskfn2]

[^taskfn]: Footnote in unchecked task.
[^taskfn2]: Footnote in checked task.

## Testing Checklist

- [ ] Many footnotes render correctly
- [ ] Shared footnotes work
- [ ] Footnotes in all contexts work
- [ ] Long footnotes with formatting work
- [ ] Backlinks present
- [ ] All task states render
- [ ] Nested tasks work
- [ ] Mixed with regular lists
- [ ] Tasks with rich content
- [ ] Tasks in blockquotes
- [ ] Tasks in tables
- [ ] Footnotes in tasks work
- [ ] Checkboxes disabled in static HTML