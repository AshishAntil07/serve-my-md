# Reference: Ignore Patterns

Complete reference for `.smmignore` syntax and behavior.

## File Location

Place `.smmignore` at docs root (same level as `smm.config.json`).

## Syntax

- **Glob patterns** — similar to `.gitignore`
- **Line-by-line** — each line is a pattern
- **Top-to-bottom** — last match wins
- **Comments** — lines starting with `#`
- **Empty lines** — ignored
- **Negation** — `!` prefix to un-ignore

## Pattern Types

### Directory Patterns

```text
drafts/**           # All files in drafts/
private/**          # All files in private/
node_modules/**     # Standard ignore
```

### File Patterns

```text
*.tmp               # All .tmp files
*.log               # All .log files
*.bak               # All .bak files
```

### Specific Files

```text
secret.md           # Exact file
config.local.json   # Exact file
```

### Negation (Un-ignore)

```text
drafts/**           # Ignore all drafts
!drafts/public.md   # But keep drafts/public.md
```

## Evaluation Order

Patterns evaluated **top-to-bottom**, **last match wins**:

```text
# This works:
*.md                # Ignore all .md
!important.md       # But keep important.md

# This doesn't work (wrong order):
!important.md       # Un-ignore (no effect yet)
*.md                # Ignore all .md (wins)
```

## Special Cases

### publicPath Auto-Ignore

If `publicPath` set in config, that directory **automatically ignored** — no need in `.smmignore`.

```json
{
  "publicPath": "public"
}
```

```text
# Not needed:
# public/**
```

### Absolute vs Relative

Patterns matched against **relative paths** from docs root:

```text
# These are equivalent (relative to docs root):
drafts/notes.md
./drafts/notes.md
```

### Path Separators

Use forward slashes `/` — works cross-platform.

## Common Patterns

```text
# Node/Build
node_modules/**
dist/**
build/**
*.log

# IDE/OS
.vscode/**
.idea/**
.DS_Store
Thumbs.db

# Temp/Backup
*.tmp
*.bak
*.swp
*~
.*.swp

# Drafts/Private
drafts/**
private/**
internal/**

# Test output
coverage/**
.nyc_output/**
.vitest/**

# Config secrets
*.local.json
*.secret.*
```

## Testing Ignore Patterns

Build and check routes:

```bash
serve-my-md build -d ./docs
# Check docs/dist/ for missing routes
```

Or inspect route tree in `.generated/paths.json`.

## Debugging

Enable debug logging:

```bash
DEBUG=* serve-my-md build -d ./docs
```

Shows ignored files during scan.

## Edge Cases

| Pattern | Matches |
|---------|---------|
| `foo` | File/dir named `foo` anywhere |
| `foo/` | Directory `foo` anywhere |
| `/foo` | File/dir `foo` at root only |
| `foo/*` | Direct children of `foo/` |
| `foo/**` | All descendants of `foo/` |
| `**/foo` | File/dir `foo` anywhere |
| `**/foo/**` | All descendants of any `foo/` |

## Testing Checklist

- [ ] Basic glob patterns work
- [ ] Negation works (order-dependent)
- [ ] Comments ignored
- [ ] Empty lines ignored
- [ ] publicPath auto-ignored
- [ ] Cross-platform paths work
- [ ] Last-match-wins behavior