#!/usr/bin/env node
/**
 * Generation script for "mostly" fixture - creates ~1000 markdown files
 * demonstrating most markdown features supported by serve-my-md
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const BASE_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "mostly");

// Markdown features to demonstrate
const features = {
  // Basic elements
  headings: ["# Heading 1", "## Heading 2", "### Heading 3", "#### Heading 4", "##### Heading 5", "###### Heading 6"],
  paragraphs: [
    "This is a simple paragraph with some **bold text**, *italic text*, and ~~strikethrough~~.",
    "Another paragraph with `inline code` and a [link](https://example.com).",
    "Paragraph with footnote reference[^1] and another[^2].",
  ],
  lists: [
    "- Item 1\n- Item 2\n  - Nested item 2.1\n  - Nested item 2.2\n- Item 3",
    "1. First ordered item\n2. Second ordered item\n   1. Nested ordered\n   2. Another nested\n3. Third item",
    "- [ ] Unchecked task\n- [x] Checked task\n- [ ] Another unchecked task",
  ],
  blockquotes: [
    "> Simple blockquote\n> Continued line",
    "> Nested blockquote\n>> Deeper level\n>>> Even deeper",
    "> Blockquote with **bold** and *italic*\n> And a [link](https://example.com)",
  ],
  codeBlocks: [
    '```javascript\nfunction hello() {\n  console.log("Hello, World!");\n}\n```',
    '```python\ndef fibonacci(n):\n    if n <= 1:\n        return n\n    return fibonacci(n-1) + fibonacci(n-2)\n```',
    '```bash\n# This is a bash script\necho "Hello from bash"\nls -la\n```',
    '```json\n{\n  "name": "serve-my-md",\n  "version": "1.0.0",\n  "features": ["markdown", "static-site"]\n}\n```',
  ],
  tables: [
    "| Header 1 | Header 2 | Header 3 |\n|----------|----------|----------|\n| Cell 1   | Cell 2   | Cell 3   |\n| Cell 4   | Cell 5   | Cell 6   |",
    "| Left | Center | Right |\n|:-----|:------:|------:|\n| L1   | C1     | R1    |\n| L2   | C2     | R2    |",
    "| Feature | Supported | Notes |\n|---------|-----------|-------|\n| Headings | ✅ | h1-h6 |\n| Tables | ✅ | GFM style |\n| Footnotes | ✅ | markdown-it-footnote |\n| Task Lists | ✅ | markdown-it-task-lists |",
  ],
  horizontalRules: ["---", "***", "___"],
  links: [
    "[External link](https://example.com)",
    "[Link with title](https://example.com \"Example Site\")",
    "[Internal link](/index.md)",
    "[Relative link](/index.md)",
    "<https://autolink.com>",
    "<email@example.com>",
  ],
  images: [
    '![Alt text](https://example.com/image.png)',
    '![Image with title](https://example.com/image.png "Tooltip")',
    '![Local image](/assets/logo.png)',
  ],
  footnotes: [
    "[^1]: This is a footnote.\n[^2]: Another footnote with **bold**.",
    "[^note]: A named footnote reference.\n[^long]: A longer footnote that spans\n    multiple lines with indentation.",
  ],
  emphasis: [
    "**Bold text**",
    "*Italic text*",
    "___Bold and italic___",
    "~~Strikethrough~~",
    "`Inline code`",
    "**Bold with *nested italic* text**",
  ],
  html: [
    "<div class=\"custom\">Custom HTML block</div>",
    "<span style=\"color: red;\">Inline HTML</span>",
    "<details>\n<summary>Click to expand</summary>\nHidden content here\n</details>",
  ],
  specialChars: [
    "Escaped \\*asterisk\\* and \\_underscore\\_",
    "Unicode: 🎉 🚀 💯 中文 日本語 한국어",
    "Math-like: $E = mc^2$ (not rendered, just text)",
  ],
};

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function writeFile(filepath, content) {
  fs.writeFileSync(filepath, content, "utf-8");
}

function generateFrontmatter(title, tags = [], category = "general") {
  return `---\ntitle: "${title}"\ntags: [${tags.map(t => `"${t}"`).join(", ")}]\ncategory: "${category}"\n---\n\n`;
}

function createFeatureFiles(featureName, items, subdir, countPerType = 10) {
  const dir = path.join(BASE_DIR, subdir);
  ensureDir(dir);

  for (let i = 0; i < countPerType; i++) {
    const itemIndex = i % items.length;
    const item = items[itemIndex];
    const variations = [
      item,
      `${item}\n\nAdditional paragraph for variation ${i + 1}.`,
      `${generateFrontmatter(`${featureName} ${i + 1}`, [featureName, "demo"], subdir)}${item}`,
      `${item}\n\n---\n\n**Variation ${i + 1}** with horizontal rule.`,
    ];
    const content = variations[i % variations.length];

    const filename = `${featureName}-${String(i + 1).padStart(3, "0")}.md`;
    writeFile(path.join(dir, filename), content);
  }
}

function createCombinedFiles(count = 100) {
  const dir = path.join(BASE_DIR, "combined");
  ensureDir(dir);

  const allItems = Object.values(features).flat();

  for (let i = 0; i < count; i++) {
    const selectedItems = [];
    const numSections = 3 + (i % 5); // 3-7 sections per file

    for (let j = 0; j < numSections; j++) {
      const randomFeature = Object.keys(features)[Math.floor(Math.random() * Object.keys(features).length)];
      const randomItem = features[randomFeature][Math.floor(Math.random() * features[randomFeature].length)];
      selectedItems.push(`## ${randomFeature.charAt(0).toUpperCase() + randomFeature.slice(1)} Example ${j + 1}\n\n${randomItem}`);
    }

    const content = `${generateFrontmatter(`Combined Demo ${i + 1}`, ["combined", "demo"], "combined")}# Combined Markdown Demo ${i + 1}\n\nThis file demonstrates multiple markdown features together.\n\n${selectedItems.join("\n\n")}`;

    writeFile(path.join(dir, `combined-${String(i + 1).padStart(3, "0")}.md`), content);
  }
}

function createDeepNestingFiles(count = 50) {
  const baseDir = path.join(BASE_DIR, "nesting");
  ensureDir(baseDir);

  for (let depth = 1; depth <= 5; depth++) {
    for (let i = 0; i < count / 5; i++) {
      let currentDir = baseDir;
      const pathParts = [];

      for (let d = 1; d <= depth; d++) {
        const dirName = `level-${d}-${String(i + 1).padStart(2, "0")}`;
        currentDir = path.join(currentDir, dirName);
        pathParts.push(dirName);
        ensureDir(currentDir);
      }

      const content = `${generateFrontmatter(`Nesting Depth ${depth} - File ${i + 1}`, ["nesting", `depth-${depth}`], "nesting")}# Nesting Level ${depth}\n\nThis file is at depth ${depth} in the directory structure.\n\nPath: \`${pathParts.join("/")}\`\n\n## Features at this level\n\n- **Depth**: ${depth}\n- **Index**: ${i + 1}\n- **Features**: Headings, lists, code, links\n\n### Code Example\n\n\`\`\`javascript\nconst depth = ${depth};\nconsole.log(\`Current depth: \${depth}\`);\n\`\`\`\n\n### List\n\n1. Level 1\n2. Level 2\n3. Level 3\n\n> Blockquote at depth ${depth}\n\n[Link to root](/index.md)`;

      writeFile(path.join(currentDir, `file-${String(i + 1).padStart(3, "0")}.md`), content);
    }
  }
}

function createSpecialCharFiles(count = 50) {
  const dir = path.join(BASE_DIR, "special-chars");
  ensureDir(dir);

  const specialNames = [
    "file with spaces.md",
    "file-with-dashes.md",
    "file_with_underscores.md",
    "file.with.dots.md",
    "file(with)parens.md",
    "file[with]brackets.md",
    "file{with}braces.md",
    "file@with@at.md",
    "file#with#hash.md",
    "file$with$dollar.md",
    "file%with%percent.md",
    "file&with&ampersand.md",
    "file+with+plus.md",
    "file=with=equals.md",
    "file~with~tilde.md",
    "file`with`backtick.md",
    "file'with'single.md",
    'file"with"double.md',
    "file;with;semicolon.md",
    "file:with:colon.md",
    "file,with,comma.md",
    "file?with?question.md",
    "file!with!exclaim.md",
    "file*with*asterisk.md",
  ];

  for (let i = 0; i < count; i++) {
    const nameIndex = i % specialNames.length;
    const baseName = specialNames[nameIndex];
    const filename = i < specialNames.length ? baseName : `special-${String(i + 1).padStart(3, "0")}-${baseName}`;

    const content = `${generateFrontmatter(`Special Chars: ${baseName}`, ["special-chars", "filenames"], "special-chars")}# Special Characters in Filename\n\nOriginal filename: \`${baseName}\`\n\n## Content with Special Characters\n\n- **Spaces and punctuation**: Test various chars\n- **Unicode**: 🎉 🚀 💯 中文 日本語 한국어 🇺🇸🇬🇧🇯🇵\n- **Escaped**: \\*asterisk\\* \\_underscore\\_ \\\`backtick\\\`\n- **HTML entities**: < > & " '\n\n### Code with special chars\n\n\`\`\`text\nFilename: ${baseName}\nPath: /special-chars/${baseName}\n\`\`\`\n\n[Link back to index](/index.md)`;

    writeFile(path.join(dir, filename), content);
  }
}

function createLargeFiles(count = 20) {
  const dir = path.join(BASE_DIR, "large");
  ensureDir(dir);

  for (let i = 0; i < count; i++) {
    let content = `${generateFrontmatter(`Large File ${i + 1}`, ["large", "stress-test"], "large")}# Large Markdown File ${i + 1}\n\nThis file tests rendering performance with substantial content.\n\n`;

    // Generate ~50 sections per file
    for (let section = 0; section < 50; section++) {
      const featureKeys = Object.keys(features);
      const feature = featureKeys[section % featureKeys.length];
      const item = features[feature][section % features[feature].length];

      content += `## Section ${section + 1}: ${feature}\n\n${item}\n\n`;
    }

    writeFile(path.join(dir, `large-${String(i + 1).padStart(3, "0")}.md`), content);
  }
}

function createIndexFiles() {
  // Root index
  writeFile(path.join(BASE_DIR, "index.md"), `# Mostly Markdown Features\n\nThis fixture demonstrates most markdown features supported by serve-my-md.\n\n## Feature Categories\n\n- [Basic Elements](/headings/index.md)\n- [Combined Features](/combined/index.md)\n- [Deep Nesting](/nesting/index.md)\n- [Special Characters in Filenames](/special-chars/index.md)\n- [Large Files](/large/index.md)\n- [Edge Cases](/edge-cases/index.md)\n`);

  // Category indexes
  Object.keys(features).forEach(feature => {
    const dir = path.join(BASE_DIR, feature);
    ensureDir(dir);
    writeFile(path.join(dir, "index.md"), `# ${feature.charAt(0).toUpperCase() + feature.slice(1)} Examples\n\nThis directory contains examples of **${feature}**.\n\n${features[feature].slice(0, 3).map((item, i) => `### Example ${i + 1}\n\n${item}`).join("\n\n")}\n\n[Back to index](/index.md)`);
  });

  // Other category indexes
  ["combined", "nesting", "special-chars", "large", "edge-cases"].forEach(cat => {
    const dir = path.join(BASE_DIR, cat);
    ensureDir(dir);
    writeFile(path.join(dir, "index.md"), `# ${cat.charAt(0).toUpperCase() + cat.slice(1)} Examples\n\nThis directory contains **${cat}** test files.\n\n[Back to index](/index.md)`);
  });
}

function createEdgeCaseFiles(count = 100) {
  const dir = path.join(BASE_DIR, "edge-cases");
  ensureDir(dir);

  const edgeCases = [
    { name: "empty-file", content: "" },
    { name: "only-whitespace", content: "   \n\n\t\n  " },
    { name: "only-heading", content: "# Just a Heading" },
    { name: "only-code-block", content: '```\nJust code\n```' },
    { name: "deeply-nested-lists", content: "- Level 1\n  - Level 2\n    - Level 3\n      - Level 4\n        - Level 5\n          - Level 6" },
    { name: "many-links", content: Array(20).fill(0).map((_, i) => `[Link ${i + 1}](/link-${i + 1}.md)`).join("\n") },
    { name: "many-images", content: Array(10).fill(0).map((_, i) => `![Image ${i + 1}](/img-${i + 1}.png)`).join("\n") },
    { name: "unicode-heavy", content: "Unicode test: " + "🎉🚀💯中文日本語한국어".repeat(100) },
    { name: "long-lines", content: "A".repeat(10000) },
    { name: "many-footnotes", content: "Text with footnotes.\n" + Array(20).fill(0).map((_, i) => `[^fn${i}]: Footnote ${i + 1} content.`).join("\n") + "\n" + Array(20).fill(0).map((_, i) => `Reference[^fn${i}]`).join(" ") },
    { name: "mixed-list-types", content: "- Unordered 1\n1. Ordered 1\n- Unordered 2\n2. Ordered 2\n- [ ] Task 1\n- [x] Task 2" },
    { name: "table-with-special-chars", content: "| Col 1 | Col 2 |\n|-------|-------|\n| A | B |\n| *Bold* | _Italic_ |\n| \`Code\` | [Link](/test.md) |\n| > Quote | <html>tag</html> |" },
    { name: "heading-with-special-chars", content: "# Heading with *italic* and **bold** and `code` and [link](/test.md)" },
    { name: "blockquote-with-everything", content: "> # Heading in quote\n> \n> - List item\n> \n> \`\`\`\n> code in quote\n> \`\`\`\n> \n> [Link](/test.md) and ![Image](/img.png)" },
    { name: "html-comments", content: "<!-- This is a comment -->\n\nVisible content\n\n<!-- Another comment -->" },
    { name: "definition-lists", content: "Term 1\n: Definition 1\n\nTerm 2\n: Definition 2a\n: Definition 2b" },
    { name: "abbreviations", content: "*[HTML]: HyperText Markup Language\n*[CSS]: Cascading Style Sheets\n\nHTML and CSS are web technologies." },
    { name: "subscript-superscript", content: "H~2~O and X^2^ (if typographer enabled)" },
    { name: "smart-punctuation", content: "\"Smart quotes\" and 'single quotes' and -- dashes -- and --- em dashes --- and ... ellipsis ..." },
    { name: "auto-links", content: "https://example.com and www.example.com and email@test.com" },
    { name: "backslash-escapes", content: "\\\\ \\` \\* \\_ \\{ \\} \\[ \\] \\( \\) \\# \\+ \\- \\. \\! \\|" },
  ];

  for (let i = 0; i < count; i++) {
    const edgeCase = edgeCases[i % edgeCases.length];
    const variation = i >= edgeCases.length ? ` (variation ${Math.floor(i / edgeCases.length) + 1})` : "";
    const filename = `${edgeCase.name}-${String(i + 1).padStart(3, "0")}.md`;

    let content = edgeCase.content;
    if (variation) {
      content = `# ${edgeCase.name}${variation}\n\n${content}`;
    }

    writeFile(path.join(dir, filename), content);
  }
}

function createConfigFiles() {
  // smm.config.json
  const config = {
    rootTitle: "Mostly Markdown Features",
    description: "A comprehensive test fixture demonstrating most markdown features",
    baseRoute: "/mostly",
    defaultTheme: "dark",
    sortRoutes: true,
    trimIndexFromPath: true,
    fonts: {
      title: { name: "Inter", url: "https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" },
      body: { name: "Source Serif 4", url: "https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,wght@0,400;1,400&display=swap" },
      mono: { name: "JetBrains Mono", url: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&display=swap" },
    },
    og: {
      title: "Mostly Markdown Features",
      description: "Comprehensive markdown feature demonstration",
      type: "website",
      site_name: "Mostly Fixture",
      images: [{ image: "/og-image.png", "image:width": 1200, "image:height": 630 }],
    },
  };
  writeFile(path.join(BASE_DIR, "smm.config.json"), JSON.stringify(config, null, 2));

  // .smmignore
  writeFile(path.join(BASE_DIR, ".smmignore"), `# Ignore patterns for mostly fixture
/node_modules
/.git
/dist
/.ss
/.expect
*.log
.DS_Store
Thumbs.db
`);

  // publicPath directory with some assets
  const publicDir = path.join(BASE_DIR, "public");
  ensureDir(publicDir);
  writeFile(path.join(publicDir, "og-image.png"), "fake png content");
  writeFile(path.join(publicDir, "favicon.ico"), "fake ico content");
  writeFile(path.join(publicDir, "custom.css"), "/* Custom CSS */\nbody { font-family: sans-serif; }");
}

async function main() {
  console.log("Generating 'mostly' fixture...");
  console.log(`Base directory: ${BASE_DIR}`);

  // Clean up if exists
  if (fs.existsSync(BASE_DIR)) {
    fs.rmSync(BASE_DIR, { recursive: true, force: true });
  }

  ensureDir(BASE_DIR);

  // Create feature-specific files (~150 each = ~1800, but we'll do fewer per feature)
  // Let's aim for ~1000 total
  const filesPerFeature = 40; // 14 features * 40 = 560
  const combinedFiles = 150;
  const nestingFiles = 80;
  const specialCharFiles = 50;
  const largeFiles = 20;
  const edgeCaseFiles = 100;
  // Total = 560 + 150 + 80 + 50 + 20 + 100 = 960

  Object.entries(features).forEach(([featureName, items]) => {
    createFeatureFiles(featureName, items, featureName, filesPerFeature);
    console.log(`Created ${filesPerFeature} files for ${featureName}`);
  });

  createCombinedFiles(combinedFiles);
  console.log(`Created ${combinedFiles} combined files`);

  createDeepNestingFiles(nestingFiles);
  console.log(`Created ${nestingFiles} nesting files`);

  createSpecialCharFiles(specialCharFiles);
  console.log(`Created ${specialCharFiles} special char files`);

  createLargeFiles(largeFiles);
  console.log(`Created ${largeFiles} large files`);

  createEdgeCaseFiles(edgeCaseFiles);
  console.log(`Created ${edgeCaseFiles} edge case files`);

  createIndexFiles();
  console.log("Created index files");

  createConfigFiles();
  console.log("Created config files");

  // Count total files
  let totalFiles = 0;
  function countFiles(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        countFiles(fullPath);
      } else if (entry.name.endsWith(".md")) {
        totalFiles++;
      }
    }
  }
  countFiles(BASE_DIR);

  console.log(`\n✅ Generated 'mostly' fixture with ${totalFiles} markdown files`);
}

main().catch(console.error);