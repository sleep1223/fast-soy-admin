# Create routes

## Generate pages from a model

Use the generator for modules that need search, lists and edit forms. For a new inventory module, run `just cli-init inventory` at the full-stack root. Define the models in `app/business/inventory/models.py`, then run `just cli-crud inventory Inventory`.

Review the generated files.

| Location | Contents |
| --- | --- |
| `web/src/views/inventory/` | List page, search form and edit drawer for each model |
| `web/src/service/api/inventory-manage.ts` | API functions exported through `web/src/service/api/index.ts` |
| `web/src/typings/api/inventory-manage.d.ts` | Request and response types |
| `web/src/locales/langs/_generated/inventory/` | Chinese and English translations and types. `locale.ts` merges the translations automatically. |

After reviewing the output, follow the [module workflow](../../getting-started/workflow.md) for database migration and backend initialization. See [startup initialization](../../develop/init-data.md) for menu and permission declarations.

## Add a standalone page by hand

Suppose you need a reporting page named `reports`.

1. Create `web/src/views/reports/index.vue`. Use a single root element in its template for page transitions.
2. Start the frontend and check that `web/src/router/elegant/imports.ts` includes the `reports` view.
3. In dynamic mode, set the backend menu's route name to `reports`, path to `/reports` and component to `layout.base$view.reports`. Grant the role access to the menu and required APIs. For code-managed menus, also update the module's `init_data.py`.
4. Sign in as the target role. Test sidebar navigation, opening `/reports` directly and refreshing the page. For missing pages, see [dynamic routes](./dynamic.md).

For a page inside an existing directory, follow the child-page rules in [route components](./component.md).
