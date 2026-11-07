# Feature: Prism Highlighting

Test page for syntax highlighting with Prism.js.

## Supported Languages

Prism.js auto-loads languages. Common ones tested:

### JavaScript/TypeScript

```javascript
// Modern JS features
const fetchData = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
};

class DataProcessor {
  #privateField = "encapsulated";
  
  process(items) {
    return items
      .filter(item => item.active)
      .map(({ id, name }) => ({ id, name: name.toUpperCase() }));
  }
}
```

```typescript
// TypeScript
interface User {
  id: number;
  name: string;
  email: string;
  roles: ("admin" | "user" | "guest")[];
}

function getAdmins(users: User[]): User[] {
  return users.filter(u => u.roles.includes("admin"));
}
```

### Python

```python
# Python with type hints
from typing import List, Optional
from dataclasses import dataclass

@dataclass
class Config:
    name: str
    version: str
    options: List[str] = None

def parse_config(data: dict) -> Config:
    return Config(
        name=data["name"],
        version=data.get("version", "1.0.0"),
        options=data.get("options", [])
    )
```

### Rust

```rust
// Rust
use std::collections::HashMap;

fn fibonacci(n: u32) -> u32 {
    match n {
        0 => 0,
        1 => 1,
        _ => fibonacci(n - 1) + fibonacci(n - 2),
    }
}

fn main() {
    let mut cache = HashMap::new();
    for i in 0..20 {
        cache.insert(i, fibonacci(i));
    }
    println!("{:?}", cache);
}
```

### Go

```go
// Go
package main

import (
	"fmt"
	"sync"
)

func worker(id int, jobs <-chan int, results chan<- int, wg *sync.WaitGroup) {
	defer wg.Done()
	for j := range jobs {
		results <- j * 2
	}
}

func main() {
	jobs := make(chan int, 100)
	results := make(chan int, 100)
	var wg sync.WaitGroup

	for w := 1; w <= 3; w++ {
		wg.Add(1)
		go worker(w, jobs, results, &wg)
	}

	for j := 1; j <= 9; j++ {
		jobs <- j
	}
	close(jobs)

	go func() {
		wg.Wait()
		close(results)
	}()

	for r := range results {
		fmt.Println(r)
	}
}
```

### Bash/Shell

```bash
#!/bin/bash
# Build and deploy script

set -euo pipefail

echo "Building project..."
npm run build

echo "Running tests..."
npm test

echo "Deploying to server..."
rsync -avz --delete dist/ user@server:/var/www/docs/

echo "Deployment complete!"
```

### JSON

```json
{
  "name": "serve-my-md",
  "version": "1.0.0",
  "description": "Static site generator from markdown",
  "scripts": {
    "build": "tsup",
    "dev": "tsup --watch",
    "test": "vitest"
  },
  "dependencies": {
    "markdown-it": "^14.0.0",
    "prismjs": "^1.29.0"
  }
}
```

### CSS

```css
/* CSS with custom properties */
:root {
  --color-primary: #0066cc;
  --color-bg: #ffffff;
  --spacing: 1rem;
}

.card {
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  padding: var(--spacing);
  border-radius: 0.5rem;
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-bg: #0d1117;
    --color-border: #30363d;
  }
}
```

### HTML

```html
<!-- HTML -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Test Page</title>
</head>
<body>
  <main>
    <h1>Hello World</h1>
    <p>This is HTML code block.</p>
  </main>
</body>
</html>
```

### SQL

```sql
-- SQL
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO users (email, name) VALUES 
  ('admin@example.com', 'Admin User'),
  ('user@example.com', 'Regular User');

SELECT * FROM users WHERE created_at > '2024-01-01';
```

### YAML

```yaml
# YAML
version: "3.8"
services:
  web:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./dist:/usr/share/nginx/html
    environment:
      - NODE_ENV=production
  api:
    build: .
    ports:
      - "3000:3000"
```

### Diff

```diff
- const oldValue = "deprecated";
+ const newValue = "improved";
  
  function process(data) {
-   return data.map(transformOld);
+   return data.map(transformNew);
  }
```

## Auto-Language Loading

Prism auto-loads languages not in core bundle. Test with less common:

```kotlin
// Kotlin
fun main() {
    val numbers = listOf(1, 2, 3, 4, 5)
    val doubled = numbers.map { it * 2 }
    println(doubled)
}
```

```swift
// Swift
struct User {
    let id: Int
    let name: String
}

let users = [
    User(id: 1, name: "Alice"),
    User(id: 2, name: "Bob")
]

users.forEach { print($0.name) }
```

## Inline Code

Inline `code` uses mono font and subtle highlighting.

## Testing Checklist

- [ ] Common languages highlight correctly
- [ ] Auto-loading works for uncommon languages
- [ ] Line numbers not shown (by default)
- [ ] Code blocks copyable
- [ ] Inline code styled
- [ ] Theme adapts (light/dark)