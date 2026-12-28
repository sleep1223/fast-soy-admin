# Write an API function

Both branches include the roles page. Open `web/src/views/manage/role/index.vue` and follow `fetchGetRoleList` to see how filters become a request and how the result reaches the table.

## 1. Check the types

Find `Api.SystemManage` in `web/src/typings/api/system-manage.d.ts`.

- `RoleSearchParams` contains `current`, `size` and the role filters. Use `null` for empty filters.
- `RoleList` uses `Api.Common.PaginatingQueryRecord<Role>` with `records`, `current`, `size` and `total`.
- `Role.id` is a string. Pass it unchanged when updating or deleting a role. See [public IDs](../../develop/sqids.md).

## 2. Define the request

In `web/src/service/api/system-manage.ts`, the generic type describes the successful response's `data` field. The client already supplies `/api/v1`.

```ts
import { request } from '../request';

export function fetchGetRoleList(data?: Api.SystemManage.RoleSearchParams) {
  return request<Api.SystemManage.RoleList>({
    url: '/system-manage/roles/search',
    method: 'post',
    data: data ?? {}
  });
}
```

When adding a module, export its functions from `web/src/service/api/index.ts` so pages can import them from `@/service/api`.

## 3. Call it from a page

```ts
import { fetchGetRoleList } from '@/service/api';

async function loadRoles(roleName: string) {
  const { data, error } = await fetchGetRoleList({
    current: 1,
    size: 10,
    roleName,
    roleCode: null,
    statusType: null
  });

  if (error) return null;
  return { rows: data.records, total: data.total };
}
```

Check the method and JSON body in the browser's network panel. The backend endpoint is `POST /api/v1/system-manage/roles/search`. If the URL contains `/api/v1` twice, check the function and the [proxy base URL](./proxy.md).

See [paginated tables](../hooks/use-table.md) for paging, filtering and refreshing. To generate a backend API and UI together, see the [module workflow](../../getting-started/workflow.md).
