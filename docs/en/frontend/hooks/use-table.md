# Paginated tables

Use `useNaiveTable` from `web/src/hooks/common/table.ts` when a single request returns all rows. Use `useNaivePaginatedTable` for server-side pagination.

## Connect the roles page

This simplified version of `web/src/views/manage/role/index.vue` uses the [role search API](../request/usage.md). The `remote` option delegates pagination to the server. `defaultTransform` maps `records` and the pagination fields to the table's format.

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { NDataTable } from 'naive-ui';
import { fetchGetRoleList } from '@/service/api';
import { defaultTransform, useNaivePaginatedTable } from '@/hooks/common/table';
import { $t } from '@/locales';

const filters = ref<Api.SystemManage.RoleSearchParams>({
  current: 1,
  size: 10,
  roleName: null,
  roleCode: null,
  statusType: null
});

const { columns, data, loading, mobilePagination } = useNaivePaginatedTable({
  api: () => fetchGetRoleList(filters.value),
  transform: response => defaultTransform(response),
  onPaginationParamsChange: ({ page, pageSize }) => {
    filters.value.current = page;
    filters.value.size = pageSize;
  },
  columns: () => [
    { key: 'roleName', title: $t('page.manage.role.roleName') },
    { key: 'roleCode', title: $t('page.manage.role.roleCode') }
  ]
});
</script>

<template>
  <NDataTable remote :columns="columns" :data="data" :loading="loading" :pagination="mobilePagination" />
</template>
```

## Refresh the table

The hook fetches data on initialization by default. Take these methods from the same `useNaivePaginatedTable` result as needed.

| Action | What to do |
| --- | --- |
| Apply new filters | Update `filters.value`, then call `getDataByPage(1)` to return to page one. |
| Refresh after saving | Call `getData()` to reload the current page. |
| Change the page or page size | Update the filters inside `onPaginationParamsChange`. The hook fetches automatically, so another `getData()` call would duplicate the request. |

Use `useTableOperate(data, 'id', getData)` for the edit drawer and row selection. After a successful delete request, call `onDeleted()` or `onBatchDeleted()` to display a message and refresh. The batch handler also clears the selection.

## Pair with permission buttons

Import `useAuth` from `@/hooks/business/auth` and call `const { hasAuth } = useAuth()` in the component. If a module declares `B_INVENTORY_PRODUCT_CREATE`, use `v-if="hasAuth('B_INVENTORY_PRODUCT_CREATE')"` for the create button. Passing an array accepts any matching code. The write endpoint must also check authorization. See [roles and permissions](../../develop/rbac.md).
