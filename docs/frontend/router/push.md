# 路由跳转

在组件的 `<script setup>` 中调用 `useRouterPush()`。按路由名跳转时，TypeScript 会根据生成的 `RouteKey` 检查名称。下面两个目标页在 `main` 和 `example` 中都存在。

```ts
import { useRouterPush } from '@/hooks/common/router';

const { routerPushByKey, routerBack, toLogin } = useRouterPush();

function openUser(id: string) {
  return routerPushByKey('manage_user-detail', { params: { id } });
}

function openUsers() {
  return routerPushByKey('manage_user', { query: { from: 'home' } });
}
```

`openUser` 接收后端返回的字符串 ID，通过 `params` 填入 `/manage/user-detail/:id`。`openUsers` 使用 `query`，目标地址为 `/manage/user?from=home`。

| 目标 | 调用 |
| --- | --- |
| 打开密码登录页并指定登录后返回地址 | `toLogin('pwd-login', '/manage/user')` |
| 登录后读取 `redirect` 跳转，缺省时去首页 | `redirectFromLogin()` |
| 使用菜单配置的查询参数 | `routerPushByKeyWithMetaQuery('manage_user')` |
| 返回上一条浏览记录 | `routerBack()` |

表中方法均由 `useRouterPush` 返回。组件外可用 `useRouterPush(false)` 获取全局路由实例对应的跳转方法。已知路由名只代表存在类型定义，用户能否打开页面还取决于[路由守卫](./guard.md)。
