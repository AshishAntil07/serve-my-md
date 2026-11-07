# Groupers & Directories

Comprehensive test of grouper vs regular directory behavior.

## Grouper `(Name)`

### Characteristics

- Directory name wrapped in parentheses: `(Group Name)`
- **Sidebar**: Labeled section (not collapsible, not a link)
- **URL**: Excluded from pathname entirely
- **No `index.md`**: Cannot contain landing page
- **Ordering**: Numeric prefix `(1. Name)` controls grouper order

### URL Behavior

```text
docs/
  (Guides)/
    setup.md      → /setup
    usage.md      → /usage
  (Reference)/
    api.md        → /api
```

### Sidebar Rendering

```
Guides              ← Grouper label (section header)
  Setup
  Usage
Reference           ← Next grouper
  API
```

## Regular Directory

### Characteristics

- Normal directory name (no parentheses)
- **Sidebar**: Collapsible container
- **URL**: Included in pathname of children
- **Can have `index.md`**: Landing page for directory
- **Ordering**: Numeric prefix `1. name` controls order

### URL Behavior

```text
docs/
  guides/
    index.md      → /guides
    setup.md      → /guides/setup
  api/
    v1.md         → /api/v1
    v2.md         → /api/v2
```

### Sidebar Rendering

```
▸ Guides            ← Collapsible directory
  Guides            ← index.md (clickable)
  Setup
▸ API               ← Collapsible directory
  V1
  V2
```

## Side-by-Side Comparison

| Feature | Regular Directory | Grouper `(Name)` |
|---------|------------------|------------------|
| Sidebar | Collapsible | Labeled section |
| In URL | Yes | **No** |
| `index.md` | Yes (landing) | **No** |
| Numeric prefix | Controls file/dir order | Controls grouper order |
| Index collision | With other files/dirs | Never (separate tier) |

## Mixed Structure Test

```text
docs/
  index.md
  1. Overview.md
  guides/
    index.md
    setup.md
  (1. Reference)/
    api.md
  (2. Examples)/
    basic.md
  advanced/
    deep.md
```

### Expected Routes

```
/                    ← index.md
/overview            ← 1. Overview.md
/guides              ← guides/index.md
/guides/setup        ← guides/setup.md
/api                 ← (1. Reference)/api.md
/basic               ← (2. Examples)/basic.md
/advanced/deep       ← advanced/deep.md
```

### Expected Sidebar Order

```
Home                          ← index.md (always first)
Overview                      ← 1. Overview.md (regular file)
Guides                        ← guides/ (regular dir)
  Guides                      ← guides/index.md
  Setup
Reference                     ← (1. Reference) grouper
  API
Examples                      ← (2. Examples) grouper
  Basic
Advanced                      ← advanced/ (regular dir)
  Deep
```

## Grouper Nesting

Groupers can be nested inside regular directories:

```text
docs/
  guides/
    (Basics)/
      intro.md      → /guides/intro
    (Advanced)/
      patterns.md   → /guides/patterns
```

But **groupers cannot contain other groupers directly** (would be sibling groupers at same level).

## Special Characters in Grouper Names

- `(Group with spaces)` → label "Group with spaces"
- `(Group-with-dashes)` → label "Group-with-dashes"
- `(1. Numbered Group)` → label "1. Numbered Group" (prefix trimmed if `trimIndexFromPath`)
- `(Group (with) parens)` → label "Group (with) parens"