# Edge Case: Circular Links

Test page for circular internal link detection.

## Circular Link Scenarios

### Self-Reference

[Link to this page](/circular-links) — links to itself.

### Two-Page Cycle

- [Page A](/circular-links-a) (if exists)
- [Page B](/circular-links-b) (if exists)

Page A links to Page B, Page B links to Page A.

### Three-Page Cycle

Page A → Page B → Page C → Page A

### Chain with Cycle

Page A → Page B → Page C → Page D → Page B (cycle at B)

## Link Validation (Current Behavior)

Currently, serve-my-md:
1. Parses all markdown links
2. Checks if `.md` extension links resolve to existing files
3. Marks invalid references with `data-invalid-reference` attribute
4. Does NOT prevent build — only warns

## Test Links

### Valid Internal Links

[Home](/index)  
[Getting Started](/getting-started)  
[Markdown Rendering](/markdown-rendering)

### Invalid Internal Links (should be flagged)

[Non-existent](/this-page-does-not-exist)  
[Also missing](/another-missing-page)

### External Links (always valid)

[Example](https://example.com)  
[GitHub](https://github.com)

### Relative Links

[Parent](../index)  
[Sibling](./unicode-filenames)

## Marked Invalid Links

Invalid `.md` links get `data-invalid-reference` attribute for styling:

```html
<a href="/missing" data-invalid-reference="/missing">Missing</a>
```

Can style with CSS:

```css
a[data-invalid-reference] {
  color: red;
  text-decoration: line-through;
}
```

## Testing Checklist

- [ ] Self-references don't crash
- [ ] Two-page cycles don't crash
- [ ] Invalid `.md` links flagged
- [ ] Valid links work normally
- [ ] External links untouched
- [ ] Relative links resolve
- [ ] Build completes with invalid links