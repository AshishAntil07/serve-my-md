# Public Assets

Test page for `publicPath` configuration and static asset handling.

## publicPath Config

```json
{
  "publicPath": "public"
}
```

## Behavior

When `publicPath` is set:

1. **Auto-copy**: Directory contents copied to web app's `public/` before Vite build
2. **Auto-ignore**: Directory excluded from markdown scanning (no need in `.smmignore`)
3. **Accessible at root**: Files served at `/filename.ext` from site root

## This Fixture's public/ Directory

```
finally/
├── public/
│   ├── og-default.png
│   ├── og-wide.png
│   ├── favicon.ico
│   ├── logo.svg
│   ├── demo.mp4
│   ├── podcast.mp3
│   └── custom.css
├── smm.config.json
└── ...
```

## Asset Access

| File | URL |
|------|-----|
| `og-default.png` | `/og-default.png` |
| `favicon.ico` | `/favicon.ico` |
| `logo.svg` | `/logo.svg` |
| `custom.css` | `/custom.css` |

## In Markdown

Reference public assets with root-relative paths:

```markdown
![OG Image](/og-default.png)

[Download PDF](/document.pdf)

<link rel="stylesheet" href="/custom.css">
```

## In Config

Config references (favicon, logo, OG images) also use root-relative paths:

```json
{
  "favicon": "/favicon.ico",
  "logo": "/logo.svg",
  "og": {
    "images": [{ "image": "/og-default.png" }]
  }
}
```

## Auto-Exclude Verification

The `public/` directory should **NOT** appear in:
- Route tree
- Generated pages
- Search index

## Subdirectories in public/

```
public/
  images/
    photo.jpg
  fonts/
    custom.woff2
  docs/
    guide.pdf
```

Accessible at:
- `/images/photo.jpg`
- `/fonts/custom.woff2`
- `/docs/guide.pdf`

## Testing Checklist

- [ ] `public/` files copied to build output
- [ ] `public/` NOT scanned as markdown routes
- [ ] Assets accessible at root-relative URLs
- [ ] Config references resolve correctly
- [ ] Subdirectories work
- [ ] Binary files (images, fonts) served correctly
- [ ] No `.smmignore` entry needed for `public/`