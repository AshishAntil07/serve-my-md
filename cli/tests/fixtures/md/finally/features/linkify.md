# Feature: Linkify

Test page for automatic link detection (`linkify: true`).

## Auto-Link Detection

With `linkify: true` in `markdownItOptions`, these become clickable links automatically:

### URLs

https://example.com  
http://example.com  
https://github.com/AshishAntil07/serve-my-md  
https://www.example.com/path?query=value#fragment

### www URLs

www.example.com  
www.google.com  
www.github.com/user/repo

### Email Addresses

email@test.com  
user.name@domain.org  
contact+tag@example.co.uk

### With Punctuation

Visit https://example.com, it's great!  
Check www.example.com.  
Email me at test@example.com; thanks!

### In Parentheses

See (https://example.com) for details.  
Contact (support@example.com) for help.

## Disabled: fuzzyEmail

`fuzzyEmail: false` prevents false positives like:
- `user@` (incomplete)
- `@domain` (incomplete)
- `a@b` (too short)

## Markdown Links (Explicit)

These are markdown links, not auto-detected:

[Explicit link](https://example.com)  
[Link with title](https://example.com "Tooltip")  
[Internal link](/guides/getting-started.md)

## Linkify + Markdown Links

Both work together:

Auto: https://example.com  
Explicit: [Example](https://example.com)

## Testing Checklist

- [ ] Bare URLs become links
- [ ] www. URLs become links
- [ ] Email addresses become links
- [ ] Punctuation after URLs handled
- [ ] Parentheses around URLs handled
- [ ] fuzzyEmail disabled (no false positives)
- [ ] Explicit markdown links still work
- [ ] Internal links intercepted by SPA