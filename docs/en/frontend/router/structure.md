# Route structure

[Elegant Router](https://github.com/soybeanjs/elegant-router) generates routes from files under `web/src/views/`. Both branches contain the following pages.

| Relative page path | Route name | URL pattern |
| --- | --- | --- |
| `home/index.vue` | `home` | `/home` |
| `manage/role/index.vue` | `manage_role` | `/manage/role` |
| `manage/user-detail/[id].vue` | `manage_user-detail` | `/manage/user-detail/:id` |
| `user-center/index.vue` | `user-center` | `/user-center` |

An underscore separates directory levels in a route name. Hyphens within directory names stay intact. The file `[id].vue` adds `:id` to the URL without appending the parameter name to the route name. See [navigation examples](./push.md).

## Where to make changes

- `web/build/plugins/router.ts` defines layouts and generation rules, including the optional login path parameter.
- `web/src/router/routes/builtin.ts` defines the root redirect and the fallback for unmatched paths.
- `web/src/router/routes/index.ts` assembles static routes and converts selected routes to Vue Router records.
- `web/src/router/elegant/` and `web/src/typings/elegant-router.d.ts` contain generated output. Change the page path, generation rules or backend menu first, then verify the output.

If a page exists but its menu entry is missing, check [dynamic routes](./dynamic.md).
