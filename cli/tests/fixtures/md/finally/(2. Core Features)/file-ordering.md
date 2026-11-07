# File Ordering

Test page for numeric prefix ordering with `trimIndexFromPath`.

## How Ordering Works

### Sort Tiers (when `sortRoutes: true`)

1. **Tier 1**: `index.md` — **always first**
2. **Tier 2**: Regular files & directories — sorted by label (with numeric prefix)
3. **Tier 3**: Groupers `(Name)` — sorted by label (with numeric prefix), **after all regular items**

### Numeric Prefix Format

Files/directories can use: `1. Name.md`, `2. Name.md`, `10. Name.md`, etc.

- Prefix: digits + `. ` (dot + space)
- Controls sort order within tier
- Stripped from URL when `trimIndexFromPath: true`

## trimIndexFromPath: false (default)

```text
docs/
  index.md
  1. Getting Started.md
  2. CLI Reference.md
  10. Advanced Topics.md
  guides/
    index.md
    1. Setup.md
    2. Usage.md
```

Routes:
```
/                    ← index.md
/1-getting-started
/2-cli-reference
/10-advanced-topics
/guides
/guides/1-setup
/guides/2-usage
```

Sidebar order: index, 1., 2., 10., guides/ (lexicographic: "1" < "10" < "2")

## trimIndexFromPath: true

Same structure, config: `"trimIndexFromPath": true`

Routes:
```
/                    ← index.md
/getting-started
/cli-reference
/advanced-topics
/guides
/guides/setup
/guides/usage
```

Sidebar order: **still** index, 1., 2., 10., guides/ (sort uses RAW labels before trimming)

## Grouper Ordering

Groupers use **separate sort tier** — never collide with file indexes.

```text
docs/
  index.md
  1. Overview.md
  (1. Guide)/
    setup.md
  (2. Reference)/
    api.md
  guides/
    index.md
    setup.md
```

With `trimIndexFromPath: true`:

Routes:
```
/                    ← index.md
/overview            ← 1. Overview.md
/setup               ← (1. Guide)/setup.md
/api                 ← (2. Reference)/api.md
/guides              ← guides/index.md
/guides/setup        ← guides/setup.md
```

Sidebar order:
1. Home (index.md)
2. Overview (1. file)
3. Guides (regular dir)
4. Guide (1. grouper) — **after ALL regular**
5. Reference (2. grouper)

## Index Collision Proof

This structure has NO conflicts:

```text
docs/
  1. First.md
  2. Second.md
  (1. First Grouper)/
    a.md
  (2. Second Grouper)/
    b.md
  guides/
    1. First.md
    2. Second.md
  (3. Third Grouper)/
    c.md
```

- File `1. First.md` and grouper `(1. First Grouper)` — different tiers
- File `2. Second.md` and grouper `(2. Second Grouper)` — different tiers
- Directory `guides/1. First.md` — separate scope

## Lexicographic Sort Details

Within each tier, sort uses `localeCompare` on **raw labels**:

```
"1. A" < "10. B" < "2. C"  (string compare)
```

To get natural sort, use zero-padding:

```
"01. A" < "02. B" < "10. C"
```

## Edge Cases

### No index.md at root

First regular file/dir becomes effective landing (but no explicit `/` route)

### Duplicate numeric prefixes

```text
1. Alpha.md
1. Beta.md
```

Sorted by full label: "1. Alpha.md" < "1. Beta.md"

### Mixed with non-prefixed

```text
1. First.md
Zebra.md
2. Second.md
```

Order: "1. First.md", "2. Second.md", "Zebra.md" (prefixed sort before non-prefixed in localeCompare)

### Very large numbers

```text
1. One.md
999. Last.md
```

Works fine — string compare handles it (but "100" < "2" lexicographically!)