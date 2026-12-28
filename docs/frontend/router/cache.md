# 路由缓存

`keepAlive` 决定切换页面时是否保留组件实例。`multiTab` 决定同一路径使用不同查询参数时，是否分别打开标签页。这两个选项可以独立配置。

## 保留列表筛选条件

1. 动态模式下，检查后端菜单的 `keep_alive` 和路由响应中的 `meta.keepAlive`。静态模式下检查本地路由的 `meta.keepAlive`。
2. `web/src/store/modules/route/shared.ts` 的 `getCacheRouteNames` 收集需要缓存的页面路由名。`web/src/layouts/modules/global-content/index.vue` 将这份名单交给 `KeepAlive`，组件名称要与名单中的名称一致。
3. 在列表中输入筛选条件，切到其他标签后再返回。若需要每次返回都重新请求数据，可使用 `onActivated`。它在首次激活时也会执行，注意避免与表格默认的首次请求重复。

## 区分标签页

`web/src/store/modules/tab/shared.ts` 的 `getTabIdByRoute` 默认使用实际路径作为标签 ID。启用 `multiTab` 后，ID 还包含按键名排序的查询参数。

- `/manage/user?from=home` 和 `/manage/user?from=search` 路径相同，默认复用一个标签。
- `/manage/user-detail/a` 和 `/manage/user-detail/b` 路径不同，默认就能区分。

关闭标签时，标签模块会请求重置对应的路由缓存。需要跨刷新保留的筛选条件可以放到[查询参数](./push.md)中。
