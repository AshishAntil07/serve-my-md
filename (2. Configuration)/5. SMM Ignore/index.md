# .smmignore

Create `.smmignore` at the docs root to skip paths during markdown traversal and development-server watching.

Rules use glob syntax and are processed top-to-bottom:

- Lines starting with `#` are comments.
- Empty lines are ignored.
- Patterns are matched with minimatch, including dotfiles.
- Prefix with `!` to un-ignore.
- The last matching rule wins.

Example:

```text
drafts/**
private/**
!private/keep.md
```

Patterns are matched against paths relative to the docs root, without a leading slash. For example, use `dist/**`, not `/dist/**`.

Paths are evaluated against traversal targets in the docs tree; ignored paths are skipped during route/content generation. The dev server also ignores these paths, so editing an ignored file does not trigger a reload.

`publicPath` is excluded from scanning automatically; you do not need to list it here. The build output directory should still be ignored during development to avoid scanning generated files:

```text
dist
docs
```
