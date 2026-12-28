# Route guards

The login page, error pages and protected pages share `web/src/router/guard/route.ts`. On the first visit, the guard initializes public routes and resolves the original URL again. A signed-in user's first visit to a protected page also loads [authorized routes](./dynamic.md).

## Understand a redirect

| Result | What to check |
| --- | --- |
| A signed-out user reaches the login page | The target requires sign-in and no access token is available. The guard usually preserves the original URL in the `redirect` query parameter. |
| A signed-in user opens the login page and returns home | The guard detects a session and redirects to the root route. |
| 403 | The role check failed, or the user has no matching route but the system confirms that the route exists. |
| 404 | The initialized router found no match and could not confirm that the route exists. For a server 404 only on refresh, check the [site fallback](../request/proxy.md). |

## Add a public page

Use the `login` route, available in both branches, as a reference.

1. Create the page in `web/src/views/` and check its generated view name. The login page uses `layout.blank$view.login` to render inside the blank layout.
2. For local static routes, `constantRoutes` in `web/build/plugins/router.ts` sets `meta.constant`. These routes also provide a fallback when the dynamic public route request fails.
3. In the default dynamic mode, the backend must also return the public route. In `app/core/cache.py`, `load_constant_routes` selects menus with both `constant=True` and `hide_in_menu=True`. Compare the initialization data with the response from `GET /api/v1/route/constant-routes`.

Public pages allow anonymous visits. The backend still controls access to each API they call. To hide a menu entry while keeping the page protected, use `hideInMenu`.

## Related files

- `web/src/router/guard/index.ts` registers the progress, navigation and title guards.
- `web/src/router/guard/title.ts` uses the translation for `meta.i18nKey` when available and falls back to `meta.title`.
- `web/src/store/modules/tab/` manages tabs. See [navigation](./push.md) for examples.
