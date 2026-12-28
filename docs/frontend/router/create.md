# 创建路由

## 从业务模型生成页面

适合需要搜索、列表和编辑表单的模块。以新建库存模块为例，在全栈仓库根目录先执行 `just cli-init inventory`，在 `app/business/inventory/models.py` 定义模型，再执行 `just cli-crud inventory 库存管理`。

生成后检查以下文件。

| 位置 | 内容 |
| --- | --- |
| `web/src/views/inventory/` | 各模型的列表页、搜索表单和编辑抽屉 |
| `web/src/service/api/inventory-manage.ts` | 接口函数，导出入口为 `web/src/service/api/index.ts` |
| `web/src/typings/api/inventory-manage.d.ts` | 请求与响应类型 |
| `web/src/locales/langs/_generated/inventory/` | 中英文翻译和类型声明，`locale.ts` 自动合并翻译 |

检查生成结果后，按[模块开发流程](../../getting-started/workflow.md)完成数据库迁移和后端初始化。生成的菜单声明及权限规则见[启动初始化](../../develop/init-data.md)。

## 手动增加独立页面

假设要添加一个名为 `reports` 的报表页。

1. 创建 `web/src/views/reports/index.vue`。为兼容页面切换动画，在模板中使用一个根元素。
2. 启动前端后，在生成的 `web/src/router/elegant/imports.ts` 中确认有 `reports` 视图。
3. 在动态模式下为后端菜单设置路由名 `reports`、路径 `/reports` 和组件 `layout.base$view.reports`。给目标角色分配菜单和需要的接口权限。若菜单由代码管理，同时更新对应模块的 `init_data.py`。
4. 用目标角色登录，检查侧栏、直接打开 `/reports` 和刷新页面这三种情况。如果页面不见了，按[动态路由](./dynamic.md)逐项检查。

若页面位于已有目录下，参照[路由组件](./component.md)设置子页面的组件名。
