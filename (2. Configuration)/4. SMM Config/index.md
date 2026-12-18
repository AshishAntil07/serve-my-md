# smm.config.json

Place `smm.config.json` at the docs root.

Defaults are merged with your overrides, so you only need to specify what you want to change.

Default values come from the CLI's built-in config at `cli/src/smm.config.json`.

This is the complete schema:

```typescript
export interface SmmConfig {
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
    title?: {
      name: string;
      url?: string;
    };
    body?: {
      name: string;
      url?: string;
    };
    mono?: {
      name: string;
      url?: string;
    };
  };
}
```

## Path-related options in v2

- `baseRoute` prefixes routes **and** nests the output directory. Trailing slashes are normalized, so `/docs` and `/docs/` behave the same.
- `outDir` is resolved relative to the docs root.
- `publicPath` is copied directly into the output and excluded from markdown scanning.

Read next:

- [Defaults and Options](</(2. Configuration)/4. SMM Config/1. Defaults and Options.md>)
- [Trim and Ordering](</(2. Configuration)/4. SMM Config/2. Trim and Ordering.md>)
- [OpenGraph](</(2. Configuration)/4. SMM Config/3. OpenGraph.md>)
