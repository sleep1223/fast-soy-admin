# 分页表格

`web/src/hooks/common/table.ts` 提供 `useNaiveTable` 和 `useNaivePaginatedTable`。一次加载全部记录时用前者，后端按页返回数据时用后者。

## 接入角色列表

下面是 `web/src/views/manage/role/index.vue` 的简化版，复用[角色查询接口](../request/usage.md)。`remote` 让表格将分页交给后端，`defaultTransform` 把接口返回的 `records` 和分页信息转换成表格所需的格式。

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

## 何时刷新数据

默认挂载时会请求一次。需要手动触发时，从同一个 `useNaivePaginatedTable` 返回值中取出相应方法。

| 操作 | 调用方式 |
| --- | --- |
| 修改筛选条件后重新查询 | 更新 `filters.value`，调用 `getDataByPage(1)` 回到第一页。 |
| 保存后刷新当前页 | 调用 `getData()`。 |
| 切换页码或每页条数 | 在 `onPaginationParamsChange` 里更新查询参数。表格会自动发起请求，无需再调 `getData()`。 |

编辑抽屉和批量选择可复用 `useTableOperate(data, 'id', getData)`。删除接口成功后再调用 `onDeleted()` 或 `onBatchDeleted()`。这两个方法负责提示和刷新，批量删除后还会清空勾选。

## 配合权限按钮

在组件中用 `const { hasAuth } = useAuth()` 获取判断函数，`useAuth` 从 `@/hooks/business/auth` 导入。例如，模块声明了 `B_INVENTORY_PRODUCT_CREATE` 时，可用 `v-if="hasAuth('B_INVENTORY_PRODUCT_CREATE')"` 控制新增按钮。传入多个编码时，命中任意一个即可。对应写接口仍须校验权限，详见[角色与权限](../../develop/rbac.md)。
