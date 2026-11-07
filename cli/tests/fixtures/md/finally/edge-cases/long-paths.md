# Edge Case: Long Paths

Test page for deeply nested paths and long filenames.

## Deep Nesting Test

This file is at: `finally/edge-cases/long-paths.md`

But the fixture also tests deeper nesting through directory structure.

## Long Filename Test

The fixture includes files with very long names to test:
- Filesystem limits (255 chars typical)
- URL length limits
- Sidebar truncation
- Breadcrumb display

## Very Long Heading Test

### This Is A Very Long Heading That Tests How The System Handles Extremely Long Heading Text That Might Cause Layout Issues Or Truncation In The Sidebar Or Breadcrumbs

Content under long heading.

## Very Long Paragraph

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.

## Long Code Lines

```javascript
// This is a very long line of code that extends far beyond the typical 80-100 character limit to test horizontal scrolling and wrapping behavior in code blocks across different themes and viewport sizes
const veryLongVariableNameThatDescribesExactlyWhatThisVariableDoesInGreatDetail = "This is a very long string value that also tests how the code block handles long content without breaking layout";
```

## Long Table

| Very Long Column Header That Tests Width Handling | Another Very Long Column Header For Testing | Third Column With Extremely Long Header Name |
|---------------------------------------------------|---------------------------------------------|-----------------------------------------------|
| Short                                             | Short                                       | Short                                         |
| This is a very long cell content that tests wrapping | Also long content for testing | More long content |
| Medium length content here                        | Medium                                      | Medium length                                 |

## Long URL Links

[Very Long URL](https://example.com/very/long/path/that/goes/on/and/on/with/many/segments/to/test/url/handling/in/the/system/and/make/sure/it/works/correctly/even/with/very/long/urls/that/might/be/used/in/documentation)

## Testing Checklist

- [ ] Deep nesting (5+ levels) works
- [ ] Long filenames (200+ chars) work
- [ ] Long headings don't break sidebar
- [ ] Long paragraphs wrap correctly
- [ ] Long code lines scroll horizontally
- [ ] Long table cells wrap
- [ ] Long URLs in links work
- [ ] Breadcrumb truncation works
- [ ] Search handles long content