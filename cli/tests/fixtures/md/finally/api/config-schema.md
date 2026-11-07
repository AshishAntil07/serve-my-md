# API: Config Schema

Complete JSON Schema for `smm.config.json`.

## TypeScript Interface

```typescript
interface SmmConfig {
  rootTitle?: string;
  description?: string;
  markdownItOptions?: Record<string, any>;
  baseRoute?: string;
  outDir?: string;
  publicPath?: string;
  defaultTheme?: string;
  favicon?: string;
  logo?: string;
  name?: string;
  showNameWithLogo?: boolean;
  og?: OpenGraph;
  sortRoutes?: boolean;
  trimIndexFromPath?: boolean;
  version?: string;
  fonts?: {
    title?: FontConfig;
    body?: FontConfig;
    mono?: FontConfig;
  };
}

interface FontConfig {
  name: string;
  url?: string;
}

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

## JSON Schema (Draft)

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "rootTitle": { "type": "string" },
    "description": { "type": "string" },
    "markdownItOptions": { "type": "object" },
    "baseRoute": { "type": "string", "pattern": "^/.*" },
    "outDir": { "type": "string" },
    "publicPath": { "type": "string" },
    "defaultTheme": { "type": "string", "enum": ["light", "dark", "auto"] },
    "favicon": { "type": "string" },
    "logo": { "type": "string" },
    "name": { "type": "string" },
    "showNameWithLogo": { "type": "boolean" },
    "sortRoutes": { "type": "boolean" },
    "trimIndexFromPath": { "type": "boolean" },
    "version": { "type": "string" },
    "fonts": {
      "type": "object",
      "properties": {
        "title": { "$ref": "#/definitions/font" },
        "body": { "$ref": "#/definitions/font" },
        "mono": { "$ref": "#/definitions/font" }
      }
    },
    "og": {
      "type": "object",
      "properties": {
        "title": { "type": "string" },
        "type": { "type": "string" },
        "url": { "type": "string", "format": "uri" },
        "description": { "type": "string" },
        "site_name": { "type": "string" },
        "determiner": { "type": "string", "enum": ["a", "an", "the", "auto", ""] },
        "locale": { "type": "string" },
        "locale:alternate": { "type": "array", "items": { "type": "string" } },
        "images": { "type": "array", "items": { "$ref": "#/definitions/ogImage" } },
        "videos": { "type": "array", "items": { "$ref": "#/definitions/ogVideo" } },
        "audios": { "type": "array", "items": { "$ref": "#/definitions/ogAudio" } }
      }
    }
  },
  "definitions": {
    "font": {
      "type": "object",
      "required": ["name"],
      "properties": {
        "name": { "type": "string" },
        "url": { "type": "string", "format": "uri" }
      }
    },
    "ogImage": {
      "type": "object",
      "required": ["image"],
      "properties": {
        "image": { "type": "string" },
        "image:secure_url": { "type": "string" },
        "image:type": { "type": "string" },
        "image:width": { "type": "integer", "minimum": 1 },
        "image:height": { "type": "integer", "minimum": 1 },
        "image:alt": { "type": "string" }
      }
    },
    "ogVideo": {
      "type": "object",
      "required": ["video"],
      "properties": {
        "video": { "type": "string" },
        "video:secure_url": { "type": "string" },
        "video:type": { "type": "string" },
        "video:width": { "type": "integer", "minimum": 1 },
        "video:height": { "type": "integer", "minimum": 1 }
      }
    },
    "ogAudio": {
      "type": "object",
      "required": ["audio"],
      "properties": {
        "audio": { "type": "string" },
        "audio:secure_url": { "type": "string" },
        "audio:type": { "type": "string" }
      }
    }
  }
}
```

## Defaults

```json
{
  "rootTitle": "Serve My MD",
  "description": "A simple markdown to static site builder.",
  "baseRoute": "/",
  "defaultTheme": "dark",
  "markdownItOptions": {
    "html": true,
    "xhtmlOut": true,
    "breaks": true,
    "langPrefix": "language-",
    "linkify": true,
    "typographer": false
  },
  "outDir": "dist",
  "favicon": "",
  "logo": "",
  "name": "Serve My MD",
  "showNameWithLogo": true,
  "sortRoutes": true,
  "trimIndexFromPath": false
}
```

## Validation (Future)

Future: Zod-based validation with JSON Schema export.

```bash
serve-my-md doctor --validate-config
```