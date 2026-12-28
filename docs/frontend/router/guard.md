# 路由守卫

登录页、错误页和需要授权的页面共用 `web/src/router/guard/route.ts`。首次访问时，守卫先初始化公共路由，随后重新匹配原地址。登录用户首次进入受保护页面时，还会加载[授权路由](./dynamic.md)。

## 为什么会跳转

| 现象 | 判断依据 |
| --- | --- |
| 未登录时跳到登录页 | 目标页面需要登录，且本地没有访问令牌。守卫通常会把原地址保存在 `redirect` 查询参数中。 |
| 登录后再次打开登录页却回到首页 | 已有登录凭据，守卫将访问重定向到根路由。 |
| 显示 403 | 角色检查未通过，或当前用户没有匹配路由，但系统确认该路由存在。 |
| 显示 404 | 路由初始化后仍未匹配到页面，也未确认该路由存在。若只在刷新时由服务器返回 404，检查[站点回退规则](../request/proxy.md)。 |

## 添加公共页面

先参考两个分支都有的 `login` 路由，再检查以下三处。

1. 在 `web/src/views/` 创建页面，核对生成的视图名。登录页使用 `layout.blank$view.login`，由空白布局承载。
2. 本地静态路由由 `web/build/plugins/router.ts` 的 `constantRoutes` 设置 `meta.constant`。该配置也用于动态路由请求失败时的本地回退。
3. 默认动态模式还需要后端返回公共路由。`app/core/cache.py` 的 `load_constant_routes` 加载同时满足 `constant=True` 和 `hide_in_menu=True` 的菜单。核对初始化声明和 `GET /api/v1/route/constant-routes` 的实际结果。

公共页面可以匿名打开。页面调用的接口仍按各自的后端权限规则执行。单纯隐藏菜单项时用 `hideInMenu`，无需将页面公开。

## 相关文件

- `web/src/router/guard/index.ts` 注册进度、路由和标题守卫。
- `web/src/router/guard/title.ts` 优先使用 `meta.i18nKey` 的译文，否则使用 `meta.title`。
- `web/src/store/modules/tab/` 维护标签页。页面跳转示例见[路由跳转](./push.md)。
