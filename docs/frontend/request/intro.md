# 请求客户端

业务接口共用 `web/src/service/request/index.ts` 导出的 `request`。它通过 `@sa/axios` 的 `createFlatRequest` 创建，处理地址、登录凭据和业务错误。页面只需调用 `web/src/service/api/` 下的接口函数。

## 读一次请求

以 `fetchGetUserInfo()` 为例，函数定义在 `web/src/service/api/auth.ts`。

1. 函数传入 `url: '/auth/user-info'`。[代理配置](./proxy.md)决定请求最终发往哪台后端。
2. 客户端有访问令牌时附加 `Authorization` 请求头。
3. 后端返回 `{ code, msg, data }`。默认成功码为字符串 `0000`。客户端取出业务数据，调用方得到 `{ data, error }`。
4. 先判断 `error`，再读取 `data`。请求失败时，共享客户端会根据业务码处理提示、刷新令牌或退出登录。

```ts
import { fetchGetUserInfo } from '@/service/api';

async function loadDisplayName() {
  const { data, error } = await fetchGetUserInfo();
  if (error) return null;

  return data.nickName || data.userName;
}
```

## 选对请求入口

| 场景 | 调用方式 |
| --- | --- |
| 系统或业务接口 | 复用 `request`，在接口函数里写相对于 `/api/v1` 的路径。 |
| Radar 监控 | 复用 `web/src/service/api/radar.ts` 的封装。它将基地址切换为 `/__radar/api`，仍由共享客户端处理登录和重试。 |
| 其他服务 | 检查 `VITE_OTHER_SERVICE_BASE_URL` 和对应的独立客户端。接入前确认服务的认证方式和返回结构。 |

继续阅读[编写接口函数](./usage.md)或[处理登录状态和错误码](./backend.md)。
