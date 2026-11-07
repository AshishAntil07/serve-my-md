# Edge Case: Ignore Patterns

Test page for `.smmignore` edge cases and complex patterns.

## This Page's Location

`finally/edge-cases/ignore-patterns.md`

## Ignore Patterns in This Fixture

The root `.smmignore` contains comprehensive test patterns:

```text
# Standard ignores
/node_modules
/.git
/dist
/.ss
/.expect
*.log
.DS_Store
Thumbs.db

# Test-specific ignores
/temp/**
/drafts/**
/private/**
/internal/**

# Test un-ignore (negation)
!/private/keep-this.md
!/drafts/public-draft.md

# File patterns
*.tmp
*.bak
*.swp
*~
.*.swp

# Test output directories
/coverage
/.nyc_output
/.vitest

# Large assets
/large-assets/**
/node_modules/**

# Special chars in paths
/file with spaces/**
/file-with-dashes/**
/file_with_underscores/**
/file(with)parens/**

# Dot files
/.hidden/**
/.config/**

# Complex globs
/**/test-*/**
/**/*-spec.md
/**/*-test.md
```

## What Should Be Ignored

- All `temp/` directory contents
- All `drafts/` contents EXCEPT `drafts/public-draft.md`
- All `private/` contents EXCEPT `private/keep-this.md`
- All `internal/` contents
- All `*.tmp`, `*.bak`, `*.swp` files
- All `coverage/`, `.nyc_output/`, `.vitest/` contents
- All `large-assets/` contents
- Files in directories with special chars
- All `.hidden/`, `.config/` contents
- Any `test-*` directories anywhere
- Any `*-spec.md` or `*-test.md` files anywhere

## What Should NOT Be Ignored

- `drafts/public-draft.md` (explicitly un-ignored)
- `private/keep-this.md` (explicitly un-ignored)
- This page (`edge-cases/ignore-patterns.md`)
- All other markdown files in fixture

## publicPath Auto-Ignore

`public/` directory is auto-ignored via config — not in `.smmignore`.

## Testing Checklist

- [ ] Ignored directories don't appear in routes
- [ ] Negation works (un-ignored files appear)
- [ ] File patterns work
- [ ] Complex globs work (`**/test-*/**`)
- [ ] Special chars in ignore patterns work
- [ ] Dot directories ignored
- [ ] publicPath auto-ignored
- [ ] Order of patterns respected (last match wins)
- [ ] Comments and empty lines ignored