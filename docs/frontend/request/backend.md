# 登录状态与错误处理

在 `web/src/service/request/index.ts` 中，共享客户端根据 `web/.env` 里的业务码判断如何处理响应。排查登录问题时，先查看响应体中的 `code`。

## 会话如何保存

`web/src/store/modules/auth/shared.ts` 中的 `setLoginTokens` 根据登录时的选择保存凭据。

| 登录选项 | 存储方式 | 访问令牌过期后 |
| --- | --- | --- |
| 未勾选“记住我” | `sessionStorage` 只保存访问令牌 | 没有刷新令牌，需要重新登录 |
| 勾选“记住我” | `localStorage` 保存访问令牌和刷新令牌 | 尝试刷新，成功后重试原请求 |

当多个请求同时返回 `2103` 时，`handleExpiredRequest` 会让它们等待同一个刷新请求。客户端通过 `POST /api/v1/auth/refresh-token` 换取新令牌，更新请求头后重试。没有刷新令牌或刷新失败时，认证模块清理会话。

## 默认业务码

| 响应码 | 配置项 | 客户端行为 |
| --- | --- | --- |
| `0000` | `VITE_SERVICE_SUCCESS_CODE` | 将响应的 `data` 交给调用方 |
| `2100, 2101, 2104, 2105` | `VITE_SERVICE_LOGOUT_CODES` | 清除会话 |
| `2102, 2106` | `VITE_SERVICE_MODAL_LOGOUT_CODES` | 弹窗提示，确认或关闭后清除会话 |
| `2103` | `VITE_SERVICE_EXPIRED_TOKEN_CODES` | 按当前会话的存储方式尝试续签 |

常见的授权失败属于 `22xx`。如果登录成功却无法操作，请核对角色的按钮和接口权限。页面隐藏按钮只能影响界面，后端仍需校验每个受保护的接口。

详见[认证](../../develop/auth.md)、[角色权限](../../develop/rbac.md)和[响应码](../../reference/codes.md)。
