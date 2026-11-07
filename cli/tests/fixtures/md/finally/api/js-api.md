# API: JavaScript API

Programmatic usage of serve-my-md (future feature).

## Current Status

**Not yet available** — serve-my-md is CLI-only currently.

Planned for future release.

## Planned API

```typescript
// Future API
interface BuildOptions {
  directory: string;
  config?: Partial<SmmConfig>;
  ignore?: string[];
  onProgress?: (stage: string) => void;
}

interface BuildResult {
  routes: Route[];
  outputDir: string;
  assets: Asset[];
}

async function build(options: BuildOptions): Promise<BuildResult>;
async function dev(options: BuildOptions): Promise<DevServer>;
```

## Example Usage (Future)

```javascript
import { build, dev } from 'serve-my-md';

// Build static site
const result = await build({
  directory: './docs',
  config: {
    rootTitle: 'My Docs',
    baseRoute: '/docs',
    defaultTheme: 'dark'
  },
  onProgress: (stage) => console.log(`Building: ${stage}`)
});

console.log(`Built ${result.routes.length} pages to ${result.outputDir}`);

// Start dev server
const server = await dev({
  directory: './docs',
  port: 3000
});

server.on('change', (file) => console.log(`Changed: ${file}`));
```

## Use Cases

- Integrate into custom build pipelines
- Generate docs in CI/CD programmatically
- Custom plugin system
- Multi-site generation
- Watch mode integration

## Current Workaround

Use CLI in scripts:

```json
{
  "scripts": {
    "build:docs": "serve-my-md build -d ./docs",
    "dev:docs": "serve-my-md dev -d ./docs"
  }
}
```

```bash
npm run build:docs
```