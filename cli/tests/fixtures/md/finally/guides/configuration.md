# Guide: Configuration

Complete guide to configuring serve-my-md.

## smm.config.json

Place at docs root. All options optional — merged with defaults.

### Minimal Config

```json
{
  "rootTitle": "My Docs",
  "baseRoute": "/docs"
}
```

### Full Config

```json
{
  "rootTitle": "My Documentation",
  "description": "Comprehensive docs for my project",
  "baseRoute": "/docs",
  "outDir": "dist",
  "publicPath": "public",
  "defaultTheme": "auto",
  "favicon": "/favicon.ico",
  "logo": "/logo.svg",
  "name": "My Project",
  "showNameWithLogo": true,
  "sortRoutes": true,
  "trimIndexFromPath": true,
  "version": "2.1.0",
  "markdownItOptions": {
    "html": true,
    "breaks": true,
    "linkify": true,
    "typographer": false
  },
  "fonts": {
    "title": { "name": "Inter", "url": "https://fonts.googleapis.com/..." },
    "body": { "name": "Source Serif 4", "url": "https://fonts.googleapis.com/..." },
    "mono": { "name": "JetBrains Mono", "url": "https://fonts.googleapis.com/..." }
  },
  "og": {
    "title": "My Docs",
    "description": "Documentation for my project",
    "type": "website",
    "site_name": "My Docs",
    "images": [{ "image": "/og.png", "image:width": 1200, "image:height": 630 }]
  }
}
```

## Option Reference

| Option | Required | Default | Description |
|--------|----------|---------|-------------|
| `rootTitle` | No | "Serve My MD" | HTML `<title>` |
| `description` | No | "A simple markdown..." | Meta description |
| `baseRoute` | No | "/" | URL prefix |
| `outDir` | No | "dist" | Build output dir |
| `publicPath` | No | - | Static assets dir |
| `defaultTheme` | No | "dark" | "light"\|"dark"\|"auto" |
| `favicon` | No | "" | Favicon path |
| `logo` | No | "" | Logo path |
| `name` | No | "Serve My MD" | Brand name |
| `showNameWithLogo` | No | true | Show name with logo |
| `sortRoutes` | No | true | Sort sidebar |
| `trimIndexFromPath` | No | false | Strip numeric prefixes |
| `version` | No | - | Version string |
| `markdownItOptions` | No | {} | markdown-it config |
| `fonts` | No | {} | Font config |
| `og` | No | {} | OpenGraph config |

## .smmignore

Place at docs root. Glob patterns, top-to-bottom evaluation.

```text
# Comments start with #
drafts/**
private/**
!private/keep.md  # Un-ignore
*.tmp
*.log
```

## Config Precedence

1. Built-in defaults
2. `smm.config.json` (your overrides)
3. CLI flags (if any)

## Testing Config

Validate config by building:

```bash
serve-my-md build -d ./docs
```

Check `dist/` for output.