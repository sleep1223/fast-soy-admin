# Route caching

`keepAlive` controls whether a component instance survives navigation. `multiTab` controls whether different query strings on the same path open separate tabs. Configure them independently.

## Keep list filters

1. In dynamic mode, check the menu's `keep_alive` value and `meta.keepAlive` in the route response. In static mode, inspect the local route's `meta.keepAlive`.
2. The `getCacheRouteNames` function in `web/src/store/modules/route/shared.ts` collects cacheable route names. The layout in `web/src/layouts/modules/global-content/index.vue` passes this list to `KeepAlive`. The component name must match an entry.
3. Set a list filter, switch tabs and return. To reload data on every activation, use `onActivated`. It also runs on first activation, so avoid duplicating the table's initial request.

## Identify tabs

The `getTabIdByRoute` function in `web/src/store/modules/tab/shared.ts` uses the resolved path as the tab ID by default. With `multiTab` enabled, the ID also includes query parameters sorted by key.

- `/manage/user?from=home` and `/manage/user?from=search` share a path and use one tab by default.
- `/manage/user-detail/a` and `/manage/user-detail/b` already have distinct paths.

Closing a tab requests a cache reset for that route. To retain filters across a browser reload, consider [query parameters](./push.md).
