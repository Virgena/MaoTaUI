---
name: react-bundle-splitting
description: Reduce React/Vite initial JavaScript with measured route-level lazy loading, deferred heavy UI, and stable dependency chunks. Use when first load is slow or the build reports oversized chunks; not for server-only changes or long-list rendering.
---

# React Bundle Splitting

Start from the production build output. Optimize the observed eager path, then verify that direct route loads still work.

## Workflow

1. Record the current JavaScript and CSS chunk sizes from the production build.
2. Trace static imports from the application entry and identify independent screens, editors, dialogs, settings panels, and other conditionally opened features.
3. Keep the shared application shell eager. Convert independent screens to `lazy(() => import(...))` and wrap their render point in `Suspense`.
4. Preserve named exports by mapping them to `default` inside the dynamic import instead of editing every page module.
5. Defer conditionally rendered heavy UI until it is actually opened.
6. Give stable third-party dependencies and unusually large generated data their own chunks when that improves caching or keeps output under the warning limit.
7. Rebuild and confirm that the initial chunk is smaller, route chunks were emitted, and no large warning remains.

## Guardrails

- A manual chunk does not reduce bytes for modules that are still eagerly imported. Remove the eager import when the goal is faster first load.
- Keep validation and state initialization synchronous and dependency-free. Do not let an eagerly evaluated store import a heavy library.
- Do not split pages into chunks that immediately load each other, and do not manually chunk every source directory.
- Keep route fallbacks lightweight and preserve direct navigation, browser history, keyboard focus, and error visibility.
- Leave large-list virtualization to the `react-large-lists` skill; splitting a package is not a substitute for rendering fewer rows.

## Typical Shape

```tsx
import { lazy, Suspense } from "react";

const Settings = lazy(() =>
  import("./Settings.tsx").then(({ Settings }) => ({ default: Settings })),
);

return (
  <Suspense fallback={null}>
    <Page />
  </Suspense>
);
```

For MaoTaUI docs, `website/src/routes.ts` owns the page loader registry and `website/src/Docs.tsx` owns the render boundary.
