# Edge Case: Deep Nesting

Test page for deeply nested directory structures.

## Nesting Levels Tested

The fixture creates directories up to 5 levels deep:

```
finally/
├── edge-cases/
│   └── deep-nesting.md          ← Level 2 (this file)
└── nesting/
    ├── level-1-01/
    │   └── file-001.md          ← Level 3
    ├── level-1-02/
    │   ├── level-2-01/
    │   │   └── file-001.md      ← Level 4
    │   └── level-2-02/
    │       └── level-3-01/
    │           └── file-001.md  ← Level 5
    └── level-1-03/
        ├── level-2-01/
        │   ├── level-3-01/
        │   │   ├── level-4-01/
        │   │   │   └── file-001.md  ← Level 6
        │   │   └── level-3-02/
        │       └── file-001.md      ← Level 5
        └── level-2-02/
            └── file-001.md          ← Level 4
```

## Route Generation

Each level adds a path segment (except groupers):

| File | Route |
|------|-------|
| `nesting/level-1-01/file-001.md` | `/nesting/level-1-01/file-001` |
| `nesting/level-1-02/level-2-01/file-001.md` | `/nesting/level-1-02/level-2-01/file-001` |
| `nesting/level-1-02/level-2-02/level-3-01/file-001.md` | `/nesting/level-1-02/level-2-02/level-3-01/file-001` |

## Sidebar Rendering

Deep nesting creates multi-level collapsible sidebar:

```
▸ Nesting
  ▸ Level 1 01
    File 001
  ▸ Level 1 02
    ▸ Level 2 01
      File 001
    ▸ Level 2 02
      ▸ Level 3 01
        File 001
```

## Breadcrumb Navigation

Breadcrumbs show full path:
`Home / Nesting / Level 1 02 / Level 2 01 / File 001`

## URL Length

Deep paths create long URLs — test browser/server limits:
- Typical limit: ~2000 chars
- This fixture: ~200-300 chars max (safe)

## Testing Checklist

- [ ] 5+ levels deep builds correctly
- [ ] Routes generated with all segments
- [ ] Sidebar renders all levels
- [ ] Breadcrumbs show full path
- [ ] Navigation works at all depths
- [ ] Search indexes deep pages
- [ ] Direct URL access works (SSG)
- [ ] Client-side navigation works
- [ ] No stack overflow in route tree