# Edge Case: Unicode Filenames

Test page for Unicode characters in filenames and content.

## Unicode in Content

### Emoji

🎉 🚀 💯 🎨 📝 🔧 ⚡ 🌟 🎯 🎪

### CJK Characters

中文 日本語 한국어

### Mixed Scripts

English 中文 日本語 한국어 English

### RTL Scripts

עברית العربية فارسی

### Special Symbols

∑ ∏ √ ∞ ≈ ≠ ≤ ≥ ± ÷ × ∂ ∫

### Currency

$ € £ ¥ ₩ ₹ ₽

### Math-like

$E = mc^2$ (plain text, not rendered)

## Unicode in Filenames (Test via Directory Structure)

This page tests that the build handles Unicode in:
- File paths
- Route generation
- Search indexing
- Internal links

## Internal Links with Unicode

[Link to Unicode page](/edge-cases/unicode-filenames.md) (this page)

## Search Test

Search for these terms:
- `中文`
- `日本語`
- `한국어`
- `🎉`
- `🚀`

## Heading Anchors with Unicode

### 中文标题

Chinese heading

### 日本語の見出し

Japanese heading

### 한국어 제목

Korean heading

### 🎉 Emoji Heading

Emoji heading

## Code with Unicode

```javascript
const messages = {
  en: "Hello",
  zh: "你好",
  ja: "こんにちは",
  ko: "안녕하세요",
  emoji: "🎉🚀"
};

console.log(messages.zh); // 你好
```

## Testing Checklist

- [ ] Unicode filenames don't break build
- [ ] Routes generated correctly
- [ ] Search indexes Unicode content
- [ ] Internal links work
- [ ] Heading anchors work
- [ ] Code blocks preserve Unicode
- [ ] Sidebar displays Unicode
- [ ] Breadcrumbs show Unicode