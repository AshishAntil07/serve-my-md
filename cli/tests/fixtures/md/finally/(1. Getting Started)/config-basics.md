# Configuration Basics

Learn how to customize your site with `smm.config.json`.

## Config File

Create `smm.config.json` at your docs root:

```json
{
  "rootTitle": "My Documentation",
  "description": "Awesome docs for my project",
  "baseRoute": "/docs",
  "defaultTheme": "dark",
  "sortRoutes": true,
  "trimIndexFromPath": true
}
```

## All Config Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `rootTitle` | string | "Serve My MD" | Document `<title>` |
| `description` | string | "A simple markdown..." | Meta description |
| `baseRoute` | string | "/" | Route prefix |
| `outDir` | string | "dist" | Output directory |
| `publicPath` | string | - | Static assets dir |
| `defaultTheme` | string | "dark" | Initial theme |
| `favicon` | string | "" | Favicon path/URL |
| `logo` | string | "" | Logo path/URL |
| `name` | string | "Serve My MD" | Brand name |
| `showNameWithLogo` | boolean | true | Show name beside logo |
| `sortRoutes` | boolean | true | Sort route tree |
| `trimIndexFromPath` | boolean | false | Strip numeric prefixes |
| `version` | string | - | Version string |
| `markdownItOptions` | object | {} | markdown-it options |
| `fonts` | object | {} | Font configuration |
| `og` | object | {} | OpenGraph config |

## Config Merging

Your config is **merged over defaults**. Only specify what you want to override.

## Font Configuration

```json
{
  "fonts": {
    "title": { "name": "Inter", "url": "https://fonts.googleapis.com/..." },
    "body": { "name": "Source Serif 4", "url": "https://fonts.googleapis.com/..." },
    "mono": { "name": "JetBrains Mono", "url": "https://fonts.googleapis.com/..." }
  }
}
```

## OpenGraph Configuration

```json
{
  "og": {
    "title": "My Docs",
    "description": "Documentation for my project",
    "type": "website",
    "site_name": "My Docs",
    "images": [{ "image": "/og.png", "image:width": 1200, "image:height": 630 }]
  }
}
```

## Markdown-It Options

```json
{
  "markdownItOptions": {
    "html": true,
    "breaks": true,
    "linkify": true,
    "typographer": false
  }
}
```