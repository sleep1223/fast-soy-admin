# 路由结构

[Elegant Router](https://github.com/soybeanjs/elegant-router) 根据 `web/src/views/` 中的文件生成路由。下表的四个页面在两个分支都能找到。

| 相对页面路径 | 路由名 | URL 模板 |
| --- | --- | --- |
| `home/index.vue` | `home` | `/home` |
| `manage/role/index.vue` | `manage_role` | `/manage/role` |
| `manage/user-detail/[id].vue` | `manage_user-detail` | `/manage/user-detail/:id` |
| `user-center/index.vue` | `user-center` | `/user-center` |

目录层级在路由名中用下划线连接，目录名本身的连字符保留。`[id].vue` 在 URL 中产生参数 `:id`，参数名不追加到路由名。详见[跳转示例](./push.md)。

## 修改入口

- `web/build/plugins/router.ts` 定义布局和生成规则，包括登录页的可选路径参数。
- `web/src/router/routes/builtin.ts` 定义根路径重定向和未匹配路径的兜底路由。
- `web/src/router/routes/index.ts` 组合静态路由，并把选定的路由转换成 Vue Router 记录。
- `web/src/router/elegant/` 和 `web/src/typings/elegant-router.d.ts` 是生成结果。要修改路由，先改页面路径、生成规则或后端菜单，再核对生成结果。

文件存在但侧栏没有入口时，继续检查[动态路由](./dynamic.md)。
