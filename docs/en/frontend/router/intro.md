# Routing

Page files determine which components the frontend can load. In the default dynamic mode, the backend returns routes for the user's roles. The frontend maps those routes to pages and builds the sidebar.

## Find a task

| Task | Start here |
| --- | --- |
| Add a list or a custom page | [Create routes](./create.md) with the generator or by hand. |
| Check a page's name and URL | Compare directories, route names and URLs in [route structure](./structure.md). |
| Choose the layout and view for a menu | See how to combine `layout.` and `view.` in [route components](./component.md). |
| Navigate from a list to a detail page | Pass path and query parameters with the [navigation helper](./push.md). |
| Retain filters when switching tabs | Review page instances and tabs in [route caching](./cache.md). |
| Diagnose a missing menu or unexpected redirect | Check the [dynamic route responses](./dynamic.md), then the [route guards](./guard.md). |

## Menu, button and API permissions

Menu grants determine which pages a role can access. Button permissions affect the actions shown on a page. API permissions determine whether the backend accepts a request. Test each separately. See [roles and permissions](../../develop/rbac.md).

Find route metadata types in `web/src/typings/router.d.ts`. Use `hideInMenu` to hide a menu entry, `constant` to allow anonymous navigation and `isDev` to register a route only in development.
