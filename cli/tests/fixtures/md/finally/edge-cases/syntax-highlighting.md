# Edge Case: Syntax Highlighting

Test page for Prism.js syntax highlighting edge cases.

## Language Auto-Detection

Prism auto-loads languages not in core bundle.

### Core Languages (Built-in)

```javascript
// JavaScript - core
const x = 1;
```

```python
# Python - core
x = 1
```

```css
/* CSS - core */
.x { color: red; }
```

### Auto-Loaded Languages

```rust
// Rust - auto-loaded
fn main() { println!("hello"); }
```

```go
// Go - auto-loaded
package main
func main() { println("hello") }
```

```kotlin
// Kotlin - auto-loaded
fun main() { println("hello") }
```

```swift
// Swift - auto-loaded
print("hello")
```

```typescript
// TypeScript - auto-loaded
const x: number = 1;
```

```jsx
// JSX - auto-loaded
const Comp = () => <div>Hello</div>;
```

```tsx
// TSX - auto-loaded
const Comp = () => <div>Hello</div>;
```

```vue
// Vue - auto-loaded
<script setup>
const msg = 'hello'
</script>
<template><div>{{ msg }}</div></template>
```

```svelte
// Svelte - auto-loaded
<script>
  let msg = 'hello'
</script>
<div>{msg}</div>
```

## Edge Cases

### Unknown Language

```unknownlang
This language doesn't exist
Should render as plain text
```

### Empty Language

```
No language specified
Plain text block
```

### Language with Special Chars

```c++
// C++ - special chars in name
#include <iostream>
int main() { std::cout << "hello"; }
```

```c#
// C# - special chars
using System;
class Program { static void Main() { Console.WriteLine("hello"); } }
```

```f#
// F# - special chars
printfn "hello"
```

```objective-c
// Objective-C - special chars
#import <Foundation/Foundation.h>
int main() { NSLog(@"hello"); return 0; }
```

### Very Long Lines

```javascript
// This line is extremely long to test horizontal scrolling behavior in code blocks and whether it breaks layout or wraps correctly across different viewport sizes and themes
const veryLongVariableNameThatDescribesExactlyWhatThisVariableDoesInGreatDetailForTestingPurposes = "This is also a very long string value that tests how the code block handles long content without breaking the layout or causing overflow issues";
```

### Special Characters in Code

```javascript
const special = "Unicode: 中文 日本語 한국어 🎉🚀";
const escaped = "Quotes: \"double\" 'single' `backtick`";
const symbols = "Symbols: ∑ ∏ √ ∞ ≈ ≠ ≤ ≥ ± ÷ ×";
const emoji = "😀 😃 😄 😁 😆 😅 😂 🤣 🥲 ☺️ 😊 😇 🙂 🙃 😉 😌 😍 🥰 😘 😗 😙 😚 😋 😛 😜 🤪 😝 🤑 🤗 🤭 🤫 🤔 🤐 🤨 😐 😑 😶 😏 😒 🙄 😬 🤥 😳 😟 😕 🙁 ☹️ 😮 😯 😲 😳 🥺 😦 😧 😨 😰 😥 😢 😭 😱 😖 😣 😞 😓 😩 😫 🥱 😤 😡 😠 🤬 😷 🤒 🤕 🤢 🤮 🤧 😷 🤒 🤕 🤢 🤮 🤧";
```

### Nested Code Blocks (Markdown in Code)

````markdown
```javascript
// This is code inside a markdown code block
function test() {
  return "nested";
}
```
````

### Line Highlighting (Not Supported by Default)

```javascript
function test() {
  const a = 1;  // No line highlighting by default
  const b = 2;
  return a + b;
}
```

## Theme Adaptation

Code blocks should adapt to light/dark themes via CSS variables.

## Testing Checklist

- [ ] Core languages highlight
- [ ] Auto-loaded languages highlight
- [ ] Unknown language falls back to plain text
- [ ] Empty language = plain text
- [ ] Special chars in language names work
- [ ] Very long lines scroll horizontally
- [ ] Unicode in code preserved
- [ ] Emoji in code preserved
- [ ] Nested code blocks work
- [ ] Theme adaptation works
- [ ] No errors on auto-load