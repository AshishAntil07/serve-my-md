# Routing & Sidebar

Test page for routing and sidebar behavior.

## Route Generation Rules

### index.md → Landing Page

- `index.md` maps to `/` (empty path segment)
- Never appears in URL pathname
- Serves as directory landing page

```text
docs/
  index.md          → /
  about.md          → /about
```

### Regular Files

- Filename (minus `.md`) becomes path segment
- Slugified: lowercase, spaces→`-`, punctuation removed

```text
docs/
  getting-started.md  → /getting-started
  API Reference.md    → /api-reference
```

### Regular Directories

- Directory name becomes path segment
- Can have `index.md` as landing page

```text
docs/
  guides/
    index.md    → /guides
    setup.md    → /guides/setup
```

### Groupers `(Name)`

- Parentheses indicate grouper
- **Excluded from URL** entirely
- Files inside sit at grouper's parent level
- Cannot have `index.md`

```text
docs/
  (Reference)/
    api.md      → /api
    cli.md      → /cli
```

## Slugification Rules

| Input | Output |
|-------|--------|
| `Getting Started.md` | `getting-started` |
| `API Reference.md` | `api-reference` |
| `File_Name.md` | `file-name` |
| `File.Name.md` | `file-name` |
| `File (Name).md` | `file-name` |
| `1. Introduction.md` | `1-introduction` (or `introduction` with trim) |

## Sidebar Rendering

### Sort Order (when `sortRoutes: true`)

1. `index.md` **always first**
2. Regular files/directories (by label, numeric prefix)
3. Groupers `(Name)` **last** (by label, numeric prefix)

### Example Structure & Output

```text
docs/
  index.md
  1. Getting Started.md
  2. CLI Reference.md
  guides/
    index.md
    setup.md
  (1. Guide)/
    routing.md
  (2. Config)/
    smm-config.md
```

**Sidebar:**
```
Home                          ← index.md first
Getting Started               ← numeric prefix
CLI Reference
Guides                        ← regular dir (collapsible)
  Guides                      ← index.md landing
  Setup
Guide                         ← grouper (after ALL regular)
  Routing
Config                        ← next grouper
  SMM Config
```

## trimIndexFromPath

| Config | Filename | Route |
|--------|----------|-------|
| `false` | `1. intro.md` | `/1-intro` |
| `true` | `1. intro.md` | `/intro` |
| `false` | `2. guide.md` | `/2-guide` |
| `true` | `2. guide.md` | `/guide` |

## baseRoute

When `baseRoute: "/docs"` is set:

- Rewrites internal `.md` links with the `/docs` prefix
- `[Link](/page.md)` → navigates to `/docs/page`
- Change baseRoute in one place, all links adapt

## Grouper Index Collision

Grouper numeric prefixes **never collide** with file/directory prefixes:

- Groupers always sort **after** all regular items
- Grouper `1. Guide` and file `1. Intro` operate in separate tiers
- No conflict possible