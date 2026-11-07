# Edge Case: Special Characters in Filenames

Test page for special characters in filenames and paths.

## Special Characters Tested in Filenames

The fixture includes files with these characters in names:

| Character | Example Filename |
|-----------|------------------|
| Space | `file with spaces.md` |
| Dash | `file-with-dashes.md` |
| Underscore | `file_with_underscores.md` |
| Dot | `file.with.dots.md` |
| Parentheses | `file(with)parens.md` |
| Brackets | `file[with]brackets.md` |
| Braces | `file{with}braces.md` |
| At sign | `file@with@at.md` |
| Hash | `file#with#hash.md` |
| Dollar | `file$with$dollar.md` |
| Percent | `file%with%percent.md` |
| Ampersand | `file&with&ampersand.md` |
| Plus | `file+with+plus.md` |
| Equals | `file=with=equals.md` |
| Tilde | `file~with~tilde.md` |
| Backtick | `file\`with\`backtick.md` |
| Single quote | `file'with'single.md` |
| Double quote | `file"with"double.md` |
| Semicolon | `file;with;semicolon.md` |
| Colon | `file:with:colon.md` |
| Comma | `file,with,comma.md` |
| Question | `file?with?question.md` |
| Exclamation | `file!with!exclaim.md` |
| Asterisk | `file*with*asterisk.md` |

## Slugification Rules

All special characters are normalized in URLs:

| Filename | Route |
|----------|-------|
| `file with spaces.md` | `/file-with-spaces` |
| `file(with)parens.md` | `/file-with-parens` |
| `file[with]brackets.md` | `/file-with-brackets` |
| `file{with}braces.md` | `/file-with-braces` |
| `file@with@at.md` | `/file-with-at` |
| `file#with#hash.md` | `/file-with-hash` |
| `file$with$dollar.md` | `/file-with-dollar` |
| `file%with%percent.md` | `/file-with-percent` |
| `file&with&ampersand.md` | `/file-with-ampersand` |
| `file+with+plus.md` | `/file-with-plus` |
| `file=with=equals.md` | `/file-with-equals` |
| `file~with~tilde.md` | `/file-with-tilde` |
| `file\`with\`backtick.md` | `/file-with-backtick` |
| `file'with'single.md` | `/file-with-single` |
| `file"with"double.md` | `/file-with-double` |
| `file;with;semicolon.md` | `/file-with-semicolon` |
| `file:with:colon.md` | `/file-with-colon` |
| `file,with,comma.md` | `/file-with-comma` |
| `file?with?question.md` | `/file-with-question` |
| `file!with!exclaim.md` | `/file-with-exclaim` |
| `file*with*asterisk.md` | `/file-with-asterisk` |

## Unicode Filenames

Also tests Unicode in filenames:
- `中文文件.md` → `/中文文件`
- `日本語ファイル.md` → `/日本語ファイル`
- `한국어파일.md` → `/한국어파일`
- `файл.md` → `/файл`
- `файл_с_пробелами.md` → `/файл_с_пробелами`

## Testing Checklist

- [ ] All special char filenames build without error
- [ ] Routes generated correctly (slugified)
- [ ] Internal links to special-char files work
- [ ] Sidebar displays original filenames
- [ ] Breadcrumbs show slugified names
- [ ] Search indexes content correctly
- [ ] Unicode filenames work
- [ ] No filesystem errors on any OS