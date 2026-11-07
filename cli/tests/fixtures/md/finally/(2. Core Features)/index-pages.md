# Index Pages

Test page for `index.md` behavior as landing pages.

## index.md Rules

### Root index.md

```text
docs/
  index.md        → /
```

### Directory index.md

```text
docs/
  guides/
    index.md      → /guides
    setup.md      → /guides/setup
```

### Grouper - NO index.md

```text
docs/
  (Reference)/
    api.md        → /api
    # index.md NOT ALLOWED in grouper
```

## Collapsible vs Leaf

### Collapsible Directory (has children + index.md)

```text
docs/
  guides/
    index.md      ← Landing page
    setup.md      ← Child page
    advanced.md   ← Child page
```

**Sidebar:** Collapsible "Guides" with clickable "Guides" landing page

### Leaf Directory (only index.md, no other files)

```text
docs/
  about/
    index.md      ← Only file
```

**Sidebar:** Non-collapsible "About" (leaf node, no children to show)

## Internal Mapping

In the route tree, `index.md` maps to `""` (empty string):

```json
{
  "label": "index.md",
  "pathSegment": "index.md",
  "children": null
}
```

Becomes route with `path: ""` at that level.

## index.md with trimIndexFromPath

```text
docs/
  1. Introduction.md    → /introduction
  guides/
    1. Overview.md      → /guides/overview
    index.md            → /guides
```

The numeric prefix is stripped from the **file**, not from the directory route.

## Test Cases

### Case 1: Root only index.md

```text
docs/
  index.md
```

Routes: `/`

### Case 2: Nested index.md

```text
docs/
  index.md
  guides/
    index.md
    setup.md
  api/
    v1.md
```

Routes:
- `/`
- `/guides`
- `/guides/setup`
- `/api/v1`

### Case 3: Grouper with files (no index)

```text
docs/
  (Reference)/
    api.md
    cli.md
```

Routes:
- `/api`
- `/cli`

### Case 4: Mixed regular + grouper

```text
docs/
  index.md
  1. Getting Started.md
  guides/
    index.md
    setup.md
  (Reference)/
    api.md
```

Routes:
- `/`
- `/getting-started`
- `/guides`
- `/guides/setup`
- `/api`

Sidebar order:
1. Home (index.md)
2. Getting Started
3. Guides (collapsible)
4. Reference (grouper)