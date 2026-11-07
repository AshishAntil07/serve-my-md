# Feature: Markdown-It Options

Test page for `markdownItOptions` configuration.

## Default Options

```json
{
  "markdownItOptions": {
    "html": true,
    "xhtmlOut": true,
    "breaks": true,
    "langPrefix": "language-",
    "linkify": true,
    "typographer": false
  }
}
```

## Option Details

### html: true

Allows raw HTML in markdown:

<div class="custom-alert">
  <strong>Custom HTML!</strong> This div is rendered as HTML.
</div>

### xhtmlOut: true

Self-closing tags use XHTML style: `<br />` instead of `<br>`

### breaks: true

Single newlines become `<br />`:
Line one
Line two (separated by single newline)

### langPrefix: "language-"

Code blocks get `class="language-{lang}"` for Prism.js highlighting.

### linkify: true

Auto-detects URLs and emails:

https://example.com  
email@test.com  
www.example.com

### typographer: false

Smart punctuation disabled (would convert quotes, dashes, ellipsis).

## Custom Options Test

You can override any markdown-it option:

```json
{
  "markdownItOptions": {
    "html": false,
    "breaks": false,
    "typographer": true
  }
}
```

## Testing Checklist

- [ ] HTML renders when `html: true`
- [ ] HTML escaped when `html: false`
- [ ] Line breaks work with `breaks: true`
- [ ] Linkify detects URLs/emails
- [ ] Lang prefix applied to code blocks
- [ ] XHTML output for self-closing tags