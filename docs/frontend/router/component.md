# 路由组件

后端菜单的 `component` 决定前端加载哪个布局和页面。`layout.` 后面是布局名，`view.` 后面是视图名。独立的一级页面用 `$` 连接两者。

| 场景 | `component` | 实际效果 |
| --- | --- | --- |
| 顶级目录 | `layout.base` | 系统管理目录提供主布局，子页面在其中显示。 |
| 目录中的页面 | `view.manage_role` | 在父级布局中加载角色管理页。 |
| 独立的一级页面 | `layout.base$view.home` | 使用主布局显示首页。 |
| 无侧栏的独立页面 | `layout.blank$view.login` | 使用空白布局显示登录页。 |

## 排查组件加载失败

1. 在 `web/src/router/elegant/imports.ts` 的 `layouts` 或 `views` 中查找前缀后的名字。视图名和路由名的关系见[路由结构](./structure.md)。
2. 检查父级。一级独立页面需要同时指定布局和视图。子页面继承父级布局，通常只填 `view.…`。
3. 控制台出现 `Error transforming route` 时，根据日志里的路由名核对后端返回的 `component`。`web/src/router/elegant/transform.ts` 在解析不到布局或视图时会跳过这条路由。

要增加自定义布局，在 `web/src/layouts/` 创建组件，并在 `web/build/plugins/router.ts` 的 `layouts` 中注册。确认生成的映射包含新名称后，再让后端菜单引用它。
