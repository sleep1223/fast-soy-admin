# 开发代理与生产转发

同一个登录请求在开发和生产环境中有不同的浏览器地址。接口函数始终传入 `/auth/login`，由客户端补上基地址。

| 环境 | 浏览器请求路径 | 最终目标 |
| --- | --- | --- |
| `pnpm dev` | `/proxy-default/auth/login` | 默认转发到 `http://127.0.0.1:9999/api/v1/auth/login` |
| `pnpm build` 后部署 | `/api/v1/auth/login` | 由站点的反向代理转发到 FastAPI |

## 切换开发后端

`pnpm dev` 使用 Vite 的 `test` 模式，默认启用 `VITE_HTTP_PROXY=Y`。在 `web/.env.test.local` 写入自己的后端地址，独立前端则使用根目录的 `.env.test.local`。

```dotenv
VITE_SERVICE_BASE_URL=http://127.0.0.1:8000/api/v1
```

保留末尾的 `/api/v1`，重启开发服务器。`web/vite.config.ts` 还会去掉该后缀，为 `/static` 和 `/__radar` 设置代理目标。若关闭开发代理，浏览器直接访问配置的后端地址，跨域时需检查后端允许的来源。

## 部署到同一站点

`pnpm build` 读取 `.env.prod`，默认基地址为 `/api/v1`。按全栈仓库的 `deploy/web.conf` 配置站点。

- `/api/` 转发给后端，保留请求路径。
- `/static/` 提供后端静态文件。按需为 [Radar](../../ops/radar.md) 转发 `/__radar/`。
- 前端静态资源来自 `dist/`。使用默认的 history 路由时，前端页面路径要回退到 `index.html`。

## 根据现象排查

| 现象 | 优先检查 |
| --- | --- |
| 开发时连接失败 | 访问后端的 `/health`，确认服务和端口，再核对 `.env.test.local`。 |
| 接口返回了 HTML | 检查站点是否把 API 请求错误地交给了前端页面回退规则。 |
| 首页正常，刷新二级页面后出现 404 | 检查 history 路由回退和 `VITE_BASE_URL`。部署到子目录时，基路径末尾应保留 `/`。 |
