# Base Route

Test page for `baseRoute` configuration and internal link handling.

## baseRoute Config

```json
{
  "baseRoute": "/finally"
}
```

## What baseRoute Does

1. **Prefixes all routes**: Every page URL gets `/finally` prefix
2. **Rewrites internal `.md` links**: Markdown links like `[Link](/page.md)` become `/finally/page`
3. **Single source of truth**: Change baseRoute in config, all links adapt

## This Fixture

- `baseRoute: "/finally"`
- All internal links should resolve under `/finally/`

## Internal Link Tests

### Root-relative links (auto-prepended)

[Home](/index.md) → should navigate to `/finally/`
[Getting Started](/guides/getting-started.md) → should navigate to `/finally/getting-started`
[Markdown Rendering](</(2. Core Features)/markdown-rendering.md>) → should navigate to `/finally/markdown-rendering`

### Relative links

[Config Basics](</(1. Getting Started)/config-basics.md>) → should navigate to `/finally/config-basics`
[Routing](</(2. Core Features)/routing-sidebar.md>) → should navigate to `/finally/routing-sidebar`

### External links (NOT modified)

[Example.com](https://example.com) → stays `https://example.com`
[GitHub](https://github.com) → stays `https://github.com`

### Links with fragments

[Section](#headings) → should navigate to `/finally/markdown-rendering#headings`
[Other page#section](</(2. Core Features)/routing-sidebar.md#slugification-rules>) → `/finally/routing-sidebar#slugification-rules`

### Links with query params

[Search?q=test](</(3. Advanced)/search.md?q=test>) → `/finally/search?q=test`

## Link Interception

In the built site:
- Internal links (non-HTTP) intercepted by SPA router
- No full page reload on navigation
- Intent-based preloading on hover/touch
- Browser back/forward works correctly

## baseRoute with Trailing Slash

Config: `"baseRoute": "/docs/"` (with trailing slash)

Generated routes: `/docs/page` (normalized, no double slash)

## baseRoute: "/" (root)

Config: `"baseRoute": "/"`

Routes: `/page` (no extra prefix)

## baseRoute: "" (empty)

Config: `"baseRoute": ""`

Routes: `/page` (same as "/")

## Testing Checklist

- [ ] All internal links have `/finally` prefix in generated HTML
- [ ] External links unchanged
- [ ] Fragment links work
- [ ] Query param links work
- [ ] Client-side navigation works (no reload)
- [ ] Preloading works
- [ ] Browser history works
- [ ] Direct URL access works (SSG HTML exists)