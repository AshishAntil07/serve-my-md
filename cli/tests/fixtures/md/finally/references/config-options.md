# Reference: Config Options

Complete reference for all `smm.config.json` options.

## Root Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `rootTitle` | string | "Serve My MD" | Document `<title>` |
| `description` | string | "A simple markdown..." | Meta description |
| `markdownItOptions` | object | (see below) | markdown-it config |
| `baseRoute` | string | "/" | Route prefix |
| `outDir` | string | "dist" | Output directory |
| `publicPath` | string | - | Static assets dir |
| `defaultTheme` | string | "dark" | "light"\|"dark"\|"auto" |
| `favicon` | string | "" | Favicon path/URL |
| `logo` | string | "" | Logo path/URL |
| `name` | string | "Serve My MD" | Brand name |
| `showNameWithLogo` | boolean | true | Show name with logo |
| `og` | object | {} | OpenGraph config |
| `sortRoutes` | boolean | true | Sort route tree |
| `trimIndexFromPath` | boolean | false | Strip numeric prefixes |
| `version` | string | - | Version string |
| `fonts` | object | {} | Font configuration |

## markdownItOptions Defaults

```json
{
  "html": true,
  "xhtmlOut": true,
  "breaks": true,
  "langPrefix": "language-",
  "linkify": true,
  "typographer": false
}
```

### Option Details

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `html` | boolean | true | Enable raw HTML |
| `xhtmlOut` | boolean | true | XHTML self-closing tags |
| `breaks` | boolean | true | Single newline = `<br>` |
| `langPrefix` | string | "language-" | Code block class prefix |
| `linkify` | boolean | true | Auto-detect URLs/emails |
| `typographer` | boolean | false | Smart punctuation |

## fonts Object

```json
{
  "fonts": {
    "title": { "name": "Font", "url": "https://..." },
    "body": { "name": "Font", "url": "https://..." },
    "mono": { "name": "Font", "url": "https://..." }
  }
}
```

| Font | CSS Variable | Used For |
|------|--------------|----------|
| `title` | `--font-title` | Headings, logo |
| `body` | `--font-body` | Paragraphs, UI |
| `mono` | `--font-mono` | Code, pre |

Each font: `name` (required), `url` (optional, Google Fonts URL)

## og Object

Full OpenGraph schema — see [OpenGraph Config](</(3. Advanced)/opengraph-config.md>).

## Config Merging

Your config merged over defaults — only specify overrides.

## Validation

Future: Zod schema validation with `serve-my-md doctor`.