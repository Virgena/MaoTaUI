---
name: react-large-lists
description: Virtualize large or unbounded React lists when DOM size causes scrolling jank, slow navigation, or memory growth. Use for long feeds, replies, search results, and masonry grids; not short static lists or bundle-only work.
---

# React Large Lists

Measure the list before changing it. Virtualize when pagination or bounded rendering cannot solve a genuinely large, dynamic list.

## Decision

- Use pagination or a hard cap for bounded lists. A short or fixed list does not need virtualization.
- Use the project's installed virtualizer when one already exists.
- Use `react-virtuoso` for linear lists that need automatic measurement, window scrolling, infinite loading, or follow-output behavior.
- Use its grid and masonry components when the layout requires them and the package is already justified.
- Prefer `@tanstack/react-virtual` when the project already uses it or needs custom layout primitives without Virtuoso.
- Do not add or replace a dependency only because another project used it. Account for bundle size and maintenance.

## Implementation

- Keep one scroll owner. Avoid nesting the virtual list inside another scrolling container unless that container is the virtualizer's scroll element.
- Provide stable item keys and preserve item-local state outside the row when rows can unmount.
- Wire `endReached` or equivalent loading without duplicate requests.
- Preserve scroll restoration, new-item follow behavior, focus, keyboard navigation, and empty/loading/error states.
- Load the virtualizer on the route that uses it so other pages do not pay for it.

## Verify

Test with the largest realistic dataset, not a five-item fixture. Check desktop and mobile scrolling, keyboard traversal, direct route load, growing data, and rapidly repeated load-more actions.
