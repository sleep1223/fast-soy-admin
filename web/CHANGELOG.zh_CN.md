# FastSoyAdmin 前端更新记录

[使用说明](./README.md) · [English](./CHANGELOG.md)

这里记录 `main` 和 `example` 共用功能的变化。分支专属改动见 [main 提交历史](https://github.com/sleep1223/fast-soy-admin-frontend/commits/main/) 和 [example 提交历史](https://github.com/sleep1223/fast-soy-admin-frontend/commits/example/)。

## 2026 年 12 月

- 标签栏超出可见宽度时，可以用鼠标滚轮横向浏览，仍可使用浏览器缩放快捷键。
- 路由支持 `meta.isDev`。生产构建过滤开发专用页面及其子路由，保留后端以空子数组表示的普通末级菜单。
- 交互式提交前检查暂存区，修复取消提交时的终端报错。

## 2026 年 8 月

- Radar 请求复用主客户端的登录凭据、令牌刷新和重试逻辑。

## 2026 年 7 月

- 在个人中心编辑资料，在 API 管理中切换接口状态。
- 更新角色的菜单、按钮和接口授权树，补充端到端测试。

## 2026 年 6 月

- 引入可视化代码生成器，支持模型配置和生成结果预览。

[查看早期 SoybeanAdmin 中文更新记录](https://github.com/sleep1223/fast-soy-admin-frontend/blob/85dfabcfb4bb9c312dc9832f1cb5e7d6b40eab5d/CHANGELOG.zh_CN.md)
