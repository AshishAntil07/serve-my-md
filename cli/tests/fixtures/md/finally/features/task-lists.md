# Feature: Task Lists

Test page for task list support (`markdown-it-task-lists`).

## Basic Task Lists

- [ ] Unchecked task
- [x] Completed task
- [ ] Another unchecked task
- [x] Another completed task

## Nested Task Lists

- [ ] Parent task
  - [ ] Child task 1
  - [x] Child task 2 (done)
  - [ ] Child task 3
    - [ ] Grandchild task
    - [x] Grandchild done

## Mixed with Regular Lists

1. Ordered item 1
2. [ ] Task in ordered list
3. [x] Completed task in ordered list
4. Regular item

- Regular bullet
- [ ] Task in bullet list
- [x] Completed task
- Another bullet

## Task Lists in Blockquotes

> - [ ] Quoted task
> - [x] Quoted completed
> - Regular quoted item

## Task Lists with Formatting

- [ ] **Bold task** with *italic*
- [x] `Code` in task
- [ ] [Link](https://example.com) in task
- [x] ~~Strikethrough~~ task

## Task Lists with Sub-items

- [ ] Main task
  - Sub-item (not a task)
  - [ ] Sub-task
    - Detail
  - [x] Completed sub-task

## HTML Output

Task lists render as:
```html
<ul class="contains-task-list">
  <li class="task-list-item">
    <input type="checkbox" disabled>
    <label>Task text</label>
  </li>
  <li class="task-list-item">
    <input type="checkbox" disabled checked>
    <label>Completed task</label>
  </li>
</ul>
```

## Interactive Note

Checkboxes are `disabled` in static HTML — they show state but aren't interactive (no JS handler for checking).

## Testing Checklist

- [ ] Basic checkboxes render
- [ ] Checked/unchecked states correct
- [ ] Nesting works
- [ ] Mixed with regular lists
- [ ] In blockquotes
- [ ] With formatting (bold, italic, code, links)
- [ ] HTML classes present for styling
- [ ] Checkboxes disabled (static)