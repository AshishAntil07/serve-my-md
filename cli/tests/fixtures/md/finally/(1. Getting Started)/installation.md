# Getting Started

This grouper directory `(1. Getting Started)` demonstrates **grouper** functionality:

- Grouper directories are wrapped in parentheses: `(Name)`
- They appear as labeled sections in the sidebar (not collapsible)
- They are **excluded from URL pathnames** - files inside sit at parent level
- They **cannot contain index.md**
- They can be ordered with numeric prefixes: `(1. Name)`

## Pages in this Grouper

- [Installation](</(1. Getting Started)/installation.md>)
- [Quick Start](</(1. Getting Started)/quick-start.md>)
- [Configuration Basics](</(1. Getting Started)/config-basics.md>)

## Grouper Behavior Tests

### URL Path Test
All files in this grouper should have URLs like:
- `/finally/installation` (NOT `/finally/getting-started/installation`)
- `/finally/quick-start`
- `/finally/config-basics`

### Sidebar Rendering Test
In the sidebar, this should render as:

```
Getting Started          ← Grouper label (not a link, not collapsible)
  Installation
  Quick Start
  Configuration Basics
```

### Ordering Test
Groupers sort **after** all regular files/directories at the same level, ordered by their numeric prefix.