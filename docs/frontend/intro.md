# 前端开发

FastSoyAdmin 使用 Vue 3、TypeScript 和 Vite。Naive UI 提供界面组件，Pinia 管理登录状态、路由和标签页，UnoCSS 负责样式。两个分支共用这些功能和同一套接口约定。

## 选择开发方式

| 当前环境 | 工作目录 | 启动方式 |
| --- | --- | --- |
| 需要同时开发接口和页面 | [全栈仓库](https://github.com/sleep1223/fast-soy-admin)根目录 | 按[快速开始](../getting-started/quick-start.md)初始化后执行 `just run` |
| 只改全栈仓库的前端，已有后端 | 全栈仓库根目录 | `just run frontend` |
| 独立开发前端，已有后端 | [前端仓库](https://github.com/sleep1223/fast-soy-admin-frontend)根目录 | `pnpm install --frozen-lockfile` 后执行 `pnpm dev` |

新项目可以从 `main` 开始。要运行完整示例，前后端都选择 `example`。以下各页使用全栈仓库的路径，独立前端中去掉开头的 `web/` 即可。

## 跟着角色管理页看一次请求

1. 在 `web/src/views/manage/role/index.vue` 找到页面。菜单里的 `view.manage_role` 对应这个文件。菜单不可见时，从[动态路由](./router/dynamic.md)开始排查。
2. 页面把查询条件交给 `fetchGetRoleList`。在 `web/src/service/api/system-manage.ts` 查看请求，在 `web/src/typings/api/system-manage.d.ts` 查看类型。详见[调用接口](./request/usage.md)。
3. `useNaivePaginatedTable` 把返回的记录、总数和页码交给表格。新增筛选条件时，同时检查[分页参数](./hooks/use-table.md)和 `web/src/locales/langs/` 下的中英文文案。

## 常用入口

- **新增页面** · [创建路由](./router/create.md) · [组件映射](./router/component.md) · [路由守卫](./router/guard.md)
- **联调接口** · [请求客户端](./request/intro.md) · [开发代理](./request/proxy.md) · [登录与错误处理](./request/backend.md)
- **调整样式** · [主题设置](./theme/config.md) · [UnoCSS](./theme/unocss.md) · [图标](./icon/usage.md)
- **提交前检查** · 在全栈仓库根目录执行 `just check`。它会自动格式化代码，请复查改动。更多命令见[命令参考](../reference/commands.md)。
