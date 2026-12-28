# 编写接口函数

以两个分支都有的角色列表为例。打开 `web/src/views/manage/role/index.vue`，从 `fetchGetRoleList` 跳到接口定义，就能看到从筛选条件到表格记录的完整流程。

## 1. 确认类型

在 `web/src/typings/api/system-manage.d.ts` 中查看 `Api.SystemManage`。

- `RoleSearchParams` 包含 `current`、`size` 和角色筛选条件。空筛选项使用 `null`。
- `RoleList` 是 `Api.Common.PaginatingQueryRecord<Role>`，包含 `records`、`current`、`size` 和 `total`。
- `Role.id` 是字符串，更新和删除时原样传给后端。详见[对外 ID](../../develop/sqids.md)。

## 2. 定义请求

`web/src/service/api/system-manage.ts` 使用共享客户端。这里的泛型描述成功响应中的 `data`，路径中省略客户端已配置的 `/api/v1`。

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

新增模块时，在 `web/src/service/api/index.ts` 导出接口函数，方便页面从 `@/service/api` 统一导入。

## 3. 在页面中调用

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

在开发者工具中检查请求方法和 JSON 请求体。后端对应的接口是 `POST /api/v1/system-manage/roles/search`。如果看到重复的 `/api/v1`，检查接口函数和[代理基地址](./proxy.md)。

需要翻页、筛选和刷新时，参考[分页表格](../hooks/use-table.md)。需要同时生成后端接口和前端页面时，参考[模块开发流程](../../getting-started/workflow.md)。
