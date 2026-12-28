# Dynamic routes

The default is `VITE_AUTH_ROUTE_MODE=dynamic`. The backend chooses the menus available to the current user. The frontend resolves each menu to a local page component. A working page needs both a menu entry and a matching component.

## Match a menu to a page

Both branches include the roles page. Follow these identifiers when checking the integration.

| Location | Value |
| --- | --- |
| Page file | `web/src/views/manage/role/index.vue` |
| Route `name` | `manage_role` |
| Route `path` | `/manage/role` |
| Menu `component` | `view.manage_role` |
| Translation key `meta.i18nKey` | `route.manage_role` |

Elegant Router generates the `manage_role` entry in `web/src/router/elegant/imports.ts`. When adding a page, check its directory and name, then review the [component mapping rules](./component.md).

## Where routes come from

| Request | Purpose |
| --- | --- |
| `GET /api/v1/route/constant-routes` | Initialize public routes. If the request fails, fall back to local constant routes. |
| `GET /api/v1/auth/user-info` | Load the user, roles and button permissions. |
| `GET /api/v1/route/user-routes` | Load the authorized route tree in `routes` and the default page in `home`. |

In `app/system/api/route.py`, the backend collects menu IDs across the user's roles, selects enabled menus and includes their enabled parents. Super administrators receive all enabled non-constant menus. In `web/src/store/modules/route/index.ts`, the frontend combines public and authorized routes, excludes development-only pages, sorts the result, registers routes and builds the menu.

## Troubleshoot a missing menu

1. **The route is absent from the response.** Check the user's roles, menu grants and the status of parent menus. After making changes, sign in again as the affected user.
2. **The response includes the route but the sidebar does not.** Check `meta.hideInMenu`. It hides the menu entry while keeping the route accessible.
3. **The page only appears in development.** Check `meta.isDev` on the route and its parents. Production builds exclude development-only subtrees and groups that become empty after filtering.
4. **The page fails to load when clicked.** Compare `component` with the generated view name. See [route guards](./guard.md) for 403 and 404 responses.

With `VITE_AUTH_ROUTE_MODE=static`, the frontend reads routes from `web/src/router/routes/index.ts` and filters them by role. In both modes, the [backend](../../develop/rbac.md) enforces API permissions.
