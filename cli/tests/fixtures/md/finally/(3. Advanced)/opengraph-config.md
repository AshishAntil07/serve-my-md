# OpenGraph Configuration

Test page for comprehensive OpenGraph meta tag generation.

## OpenGraph Config Schema

```typescript
interface OpenGraph {
  title?: string;
  type?: string;
  url?: string;
  description?: string;
  site_name?: string;
  determiner?: "a" | "an" | "the" | "auto" | "";
  locale?: string;
  "locale:alternate"?: string[];
  images?: OpenGraphImage[];
  videos?: OpenGraphVideo[];
  audios?: OpenGraphAudio[];
}

interface OpenGraphImage {
  image: string;
  "image:secure_url"?: string;
  "image:type"?: string;
  "image:width"?: number;
  "image:height"?: number;
  "image:alt"?: string;
}

interface OpenGraphVideo {
  video: string;
  "video:secure_url"?: string;
  "video:type"?: string;
  "video:width"?: number;
  "video:height"?: number;
}

interface OpenGraphAudio {
  audio: string;
  "audio:secure_url"?: string;
  "audio:type"?: string;
}
```

## This Fixture's Config

```json
{
  "og": {
    "title": "Finally Test Suite",
    "description": "Comprehensive test of all serve-my-md features",
    "type": "website",
    "url": "https://example.com/finally",
    "site_name": "Finally Test Suite",
    "determiner": "the",
    "locale": "en_US",
    "locale:alternate": ["fr_FR", "de_DE", "ja_JP"],
    "images": [
      {
        "image": "/og-default.png",
        "image:width": 1200,
        "image:height": 630,
        "image:alt": "Finally Test Suite - Default OG Image",
        "image:type": "image/png"
      },
      {
        "image": "/og-wide.png",
        "image:width": 1920,
        "image:height": 1080,
        "image:alt": "Wide OG Image",
        "image:type": "image/png"
      }
    ],
    "videos": [
      {
        "video": "/demo.mp4",
        "video:type": "video/mp4",
        "video:width": 1280,
        "video:height": 720
      }
    ],
    "audios": [
      {
        "audio": "/podcast.mp3",
        "audio:type": "audio/mpeg"
      }
    ]
  }
}
```

## Generated Meta Tags

This config generates the following `<meta>` tags in `<head>`:

```html
<meta property="og:title" content="Finally Test Suite">
<meta property="og:description" content="Comprehensive test of all serve-my-md features">
<meta property="og:type" content="website">
<meta property="og:url" content="https://example.com/finally">
<meta property="og:site_name" content="Finally Test Suite">
<meta property="og:determiner" content="the">
<meta property="og:locale" content="en_US">
<meta property="og:locale:alternate" content="fr_FR">
<meta property="og:locale:alternate" content="de_DE">
<meta property="og:locale:alternate" content="ja_JP">
<meta property="og:image" content="/og-default.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Finally Test Suite - Default OG Image">
<meta property="og:image:type" content="image/png">
<meta property="og:image" content="/og-wide.png">
<meta property="og:image:width" content="1920">
<meta property="og:image:height" content="1080">
<meta property="og:image:alt" content="Wide OG Image">
<meta property="og:image:type" content="image/png">
<meta property="og:video" content="/demo.mp4">
<meta property="og:video:type" content="video/mp4">
<meta property="og:video:width" content="1280">
<meta property="og:video:height" content="720">
<meta property="og:audio" content="/podcast.mp3">
<meta property="og:audio:type" content="audio/mpeg">
```

## Array Handling

Arrays like `locale:alternate` produce **one meta tag per value**.

Object arrays (images, videos, audios) render each property as flat `og:*` tags.

## Per-Page Override (Future)

Future feature: per-page OpenGraph from frontmatter:

```markdown
---
og:
  title: "Custom Page Title"
  description: "Page-specific description"
  images:
    - image: "/page-og.png"
---
```

## Testing Checklist

- [ ] All meta tags present in generated HTML
- [ ] Multiple images render correctly
- [ ] Video/audio tags render correctly
- [ ] Locale alternates render as separate tags
- [ ] Special characters in values handled
- [ ] Relative image paths work with baseRoute