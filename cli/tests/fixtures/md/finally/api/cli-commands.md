# API: CLI Commands

Reference for all CLI commands and options.

## Main Command

```bash
serve-my-md [options]
```

Scans markdown files, builds static site, outputs to target directory.

## Options

| Flag | Short | Description | Default |
|------|-------|-------------|---------|
| `--directory` | `-d` | Docs root directory | `.` (current) |
| `--interactive` | `-i` | Prompt for directory | false |

## Commands

### build

```bash
serve-my-md build -d ./docs
```

Builds static site from markdown files.

**Options:**
- `-d, --directory <path>` — Docs root (default: `.`)
- `-i, --interactive` — Prompt for directory

**Output:** Static site in `docs/dist/` (or configured `outDir`)

### dev

```bash
serve-my-md dev -d ./docs -p 3000
```

Starts development server with hot reload.

**Options:**
- `-d, --directory <path>` — Docs root (default: `.`)
- `-p, --port <port>` — Dev server port (default: `3000`)

## Exit Codes

| Code | Meaning |
|------|---------|
| `0` | Success |
| `1` | Error (directory not found, build failure, etc.) |

## Environment Variables

| Variable | Description |
|----------|-------------|
| `DEBUG` | Enable debug logging |

## Examples

```bash
# Build current directory
serve-my-md build

# Build specific directory
serve-my-md build -d ./my-docs

# Interactive mode
serve-my-md build -i

# Dev server on custom port
serve-my-md dev -d ./docs -p 4000

# With debug logging
DEBUG=* serve-my-md build -d ./docs
```

## Programmatic Usage (Future)

```javascript
// Not yet available - future feature
import { build } from 'serve-my-md';

await build({
  directory: './docs',
  config: { /* override config */ }
});
```