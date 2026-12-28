# 动态路由

默认配置 `VITE_AUTH_ROUTE_MODE=dynamic`。后端决定当前用户能访问哪些菜单，前端用本地页面组件渲染这些菜单。只有前端文件或只有后端菜单时，页面可能无法打开。

## 从菜单找到页面

角色管理是两个分支都有的子页面。联调时，可以按下表核对同一个页面在各处的名字。

| 位置 | 对应值 |
| --- | --- |
| 页面文件 | `web/src/views/manage/role/index.vue` |
| 路由名 `name` | `manage_role` |
| 页面路径 `path` | `/manage/role` |
| 菜单组件 `component` | `view.manage_role` |
| 翻译键 `meta.i18nKey` | `route.manage_role` |

`web/src/router/elegant/imports.ts` 中的 `manage_role` 指向上面的页面文件。该映射由 Elegant Router 生成。新增页面时先检查目录和命名，再核对[组件映射规则](./component.md)。

## 路由从哪里来

| 请求 | 用途 |
| --- | --- |
| `GET /api/v1/route/constant-routes` | 初始化公共路由。请求失败时使用本地常量路由。 |
| `GET /api/v1/auth/user-info` | 读取当前用户、角色和按钮权限。 |
| `GET /api/v1/route/user-routes` | 读取授权路由树 `routes` 和默认首页 `home`。 |

后端 `app/system/api/route.py` 汇总当前用户各角色的菜单 ID，筛选启用的菜单并补齐父级。超级管理员获得已启用的非常量菜单。前端在 `web/src/store/modules/route/index.ts` 中合并公共路由和授权路由，过滤开发专用页面，再排序、注册路由并生成菜单。

## 菜单没有出现时

1. **接口没有返回目标路由**。检查用户的角色、菜单授权和父级菜单是否启用。更改后重新登录，用目标账号验证。
2. **接口返回了路由，但侧栏没有菜单**。检查 `meta.hideInMenu`。它隐藏菜单项，页面仍可通过路由访问。
3. **只在开发时可见**。检查路由或父级的 `meta.isDev`。生产环境会过滤整个开发专用分支，以及过滤后没有子项的目录。
4. **点击菜单后页面加载失败**。对比 `component` 和生成的视图名。排查 403 和 404 时参阅[路由守卫](./guard.md)。

使用 `VITE_AUTH_ROUTE_MODE=static` 时，路由来自 `web/src/router/routes/index.ts`，前端按角色过滤本地配置。无论哪种模式，接口权限都由[后端 RBAC](../../develop/rbac.md) 校验。
