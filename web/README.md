# FastSoyAdmin 前端

[English](./README.en_US.md) · [全栈项目](https://github.com/sleep1223/fast-soy-admin) · [开发文档](https://sleep1223.github.io/fast-soy-admin-docs/frontend/intro) · [更新记录](./CHANGELOG.zh_CN.md)

FastSoyAdmin 的 Vue 3 管理界面，使用 TypeScript、Vite、Naive UI 和 Pinia。登录后，前端根据 FastAPI 后端返回的菜单和权限加载页面。用户管理、角色授权、个人中心和代码生成器在两个分支中都可用。

## 选择分支

| 分支                                                                         | 适用场景                                 |
| ---------------------------------------------------------------------------- | ---------------------------------------- |
| [main](https://github.com/sleep1223/fast-soy-admin-frontend/tree/main)       | 从通用管理功能开始，添加自己的业务模块。 |
| [example](https://github.com/sleep1223/fast-soy-admin-frontend/tree/example) | 参考完整业务流程、组件用法和示例页面。   |

前后端使用同名分支，尤其是需要后端菜单和接口的示例页面。全栈仓库已包含 `web/`，只需选择下面一种启动方式。

## 启动开发环境

### 已有可用的后端

建议使用 Node.js 24 和 pnpm 12。依赖声明见 [package.json](./package.json)。以下命令以 `main` 为例，查看示例时把分支名换成 `example`。

```bash
git clone -b main https://github.com/sleep1223/fast-soy-admin-frontend.git
cd fast-soy-admin-frontend
pnpm install --frozen-lockfile
pnpm dev
```

打开[本地前端](http://localhost:9527)，使用后端已有的账号登录。`pnpm dev` 读取 [.env.test](./.env.test)，默认将接口请求转发到 `http://127.0.0.1:9999/api/v1`。如果后端地址不同，在前端根目录新建 `.env.test.local`，修改后重启开发服务器。

```dotenv
VITE_SERVICE_BASE_URL=http://127.0.0.1:8000/api/v1
```

### 还需要搭建后端

按[全栈快速开始](https://sleep1223.github.io/fast-soy-admin-docs/getting-started/quick-start)配置环境并初始化数据库。在全栈仓库根目录执行 `just run` 同时启动两端。后端已运行时，`just run frontend` 只启动内置的 `web/`。

## 开发与联调

以[角色管理](./src/views/manage/role/index.vue)为例，从页面到接口依次检查以下位置。

| 要改什么   | 从哪里开始                                                                                                                                                     |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 页面和表格 | 在 [src/views/](./src/views/) 编写页面。Elegant Router 根据目录生成路由，避免直接编辑 `src/router/elegant/`。                                                  |
| 菜单和权限 | 默认使用动态路由。在[路由模块](./src/store/modules/route/)核对后端下发的路由名、组件名和角色授权。标记 `meta.isDev: true` 的路由只在开发环境注册。             |
| 请求和类型 | 在 [src/service/api/](./src/service/api/) 调用[共享请求客户端](./src/service/request/index.ts)，在 [src/typings/api/](./src/typings/api/) 定义参数和响应类型。 |
| 界面文案   | 在 [src/locales/langs/](./src/locales/langs/) 同步维护中英文翻译。                                                                                             |

**页面打开但没有菜单？** 先检查 `/route/user-routes` 的返回值。以角色管理为例，路由名 `manage_role` 对应组件 `view.manage_role`。如果后端未返回该菜单，先核对角色授权和菜单启用状态。接口权限始终由后端校验。

## 检查与构建

| 任务     | 独立前端根目录   | 全栈仓库根目录            |
| -------- | ---------------- | ------------------------- |
| 类型检查 | `pnpm typecheck` | `just typecheck frontend` |
| 单元测试 | `pnpm test`      | `just test frontend`      |
| 生产构建 | `pnpm build`     | `just build frontend`     |

端到端测试需要全栈仓库中的后端和测试库初始化脚本。在全栈仓库根目录首次执行 `just e2e-install`，之后用 `just e2e` 运行。测试会重建专用测试库，默认使用端口 `9999` 和 `9527`。

`pnpm build` 读取 [.env.prod](./.env.prod)，产物在前端目录的 `dist/`。部署时将 `/api/` 转发到后端，配置 `/static/` 静态文件服务，并让前端页面路由回退到 `index.html`。Radar 默认关闭，启用时还需转发 `/__radar/`。详见[部署指南](https://sleep1223.github.io/fast-soy-admin-docs/ops/deployment)。

## 来源与许可

基于 [SoybeanAdmin](https://github.com/soybeanjs/soybean-admin) 开发，遵循 [MIT 许可](./LICENSE)。分发时请保留原版权和许可声明。
