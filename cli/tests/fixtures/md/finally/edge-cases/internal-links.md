# Edge Case: Internal Links

Test page for internal link handling edge cases.

## Link Types Tested

### Root-Relative (Auto-Prepended with baseRoute)

[Home](/index) → `/finally/`
[Getting Started](/getting-started) → `/finally/getting-started`
[Markdown Rendering](/markdown-rendering) → `/finally/markdown-rendering`

### Relative Links

[Parent Directory](../index) → `/finally/`
[Sibling Page](./unicode-filenames) → `/finally/edge-cases/unicode-filenames`
[Up Two Levels](../../index) → `/finally/`

### With Fragments

[Headings Section](/markdown-rendering#headings) → `/finally/markdown-rendering#headings`
[Table Section](./deep-nesting#route-generation) → `/finally/edge-cases/deep-nesting#route-generation`

### With Query Parameters

[Search Results](/search?q=test) → `/finally/search?q=test`
[Filtered](/search?q=markdown&page=2) → `/finally/search?q=markdown&page=2`

### Fragment + Query

[Section with Query](/search?q=test#results) → `/finally/search?q=test#results`

## baseRoute Behavior

This fixture has `baseRoute: "/finally"` in config.

All internal links (non-HTTP) automatically get `/finally` prepended during navigation.

## Link Interception

In the built SPA:
- Internal links intercepted by router
- No full page reload
- Intent-based preloading on hover
- Browser history updated

## Invalid Link Detection

Links to `.md` files that don't exist get `data-invalid-reference` attribute:

[Missing Page](/this-does-not-exist) — should be flagged
[Also Missing](/another-missing) — should be flagged

## External Links (Not Modified)

[Example](https://example.com) → stays `https://example.com`
[GitHub](https://github.com) → stays `https://github.com`
[mailto:test@example.com](mailto:test@example.com) → stays mailto

## Protocol-Relative (Treated as External)

//example.com → treated as external (has //)

## Edge Cases

### Empty Href

[Empty]() — handled gracefully

### Hash Only

[Top](#) — scrolls to top

### JavaScript Links

[JS](javascript:alert(1)) — treated as external (has :)

### Data URIs

[Data](data:text/html,<h1>Test</h1>) — treated as external

## Testing Checklist

- [ ] Root-relative links prepended with baseRoute
- [ ] Relative links resolve correctly
- [ ] Fragments preserved
- [ ] Query params preserved
- [ ] Fragment + query works
- [ ] External links untouched
- [ ] Invalid .md links flagged
- [ ] Empty/hash-only handled
- [ ] JS/data URIs treated as external
- [ ] Client-side navigation works