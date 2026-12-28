# Frontend development

FastSoyAdmin uses Vue 3, TypeScript and Vite. Naive UI supplies the components, Pinia manages sessions, routes and tabs, and UnoCSS handles styling. Both branches share these tools and API conventions.

## Choose a setup

| What you need | Working directory | How to start |
| --- | --- | --- |
| Develop the API and UI together | [Full-stack repository](https://github.com/sleep1223/fast-soy-admin) root | Complete the [quick start](../getting-started/quick-start.md), then run `just run` |
| Edit the bundled UI against a running backend | Full-stack root | `just run frontend` |
| Develop the standalone UI against a running backend | [Frontend repository](https://github.com/sleep1223/fast-soy-admin-frontend) root | Run `pnpm install --frozen-lockfile` followed by `pnpm dev` |

Start a new project on `main`. To run the complete examples, use `example` for both the frontend and the backend. Paths in this guide start at the full-stack root. Drop the leading `web/` in the standalone frontend.

## Trace a request on the roles page

1. Open `web/src/views/manage/role/index.vue`. The menu component `view.manage_role` resolves to this file. For a missing menu, start with [dynamic routes](./router/dynamic.md).
2. The page passes filters to `fetchGetRoleList`. See `web/src/service/api/system-manage.ts` for the request and `web/src/typings/api/system-manage.d.ts` for its types. Follow the [API example](./request/usage.md).
3. `useNaivePaginatedTable` connects the rows, total and page number to the table. When adding filters, check the [pagination parameters](./hooks/use-table.md) and both translations under `web/src/locales/langs/`.

## Common tasks

- **Add a page** · [Create a route](./router/create.md) · [Map components](./router/component.md) · [Check route guards](./router/guard.md)
- **Connect the backend** · [Request client](./request/intro.md) · [Dev proxy](./request/proxy.md) · [Sessions and errors](./request/backend.md)
- **Style the UI** · [Theme settings](./theme/config.md) · [UnoCSS](./theme/unocss.md) · [Icons](./icon/usage.md)
- **Check changes** · Run `just check` from the full-stack root. Review the automatic formatting changes before committing. See the [command reference](../reference/commands.md).
