# Navigation

Call `useRouterPush()` in a component's `<script setup>`. TypeScript checks route names against the generated `RouteKey` type. The following pages exist in both `main` and `example`.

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

`openUser` passes the string ID from the backend in `params` to fill `/manage/user-detail/:id`. `openUsers` passes a `query` and navigates to `/manage/user?from=home`.

| Goal | Call |
| --- | --- |
| Open password sign-in and set a return URL | `toLogin('pwd-login', '/manage/user')` |
| Follow `redirect` after login or go home if absent | `redirectFromLogin()` |
| Use query parameters configured on the menu | `routerPushByKeyWithMetaQuery('manage_user')` |
| Go back one history entry | `routerBack()` |

All these methods come from `useRouterPush`. Outside components, use `useRouterPush(false)` for helpers bound to the global router. A valid route name confirms that the type exists. [Route guards](./guard.md) still determine access.
