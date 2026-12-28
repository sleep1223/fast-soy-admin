# Route components

The backend menu's `component` field selects the layout and page. The text after `layout.` names a layout. The text after `view.` names a view. A standalone top-level page joins the two with `$`.

| Case | `component` | Result |
| --- | --- | --- |
| Top-level directory | `layout.base` | The management section provides the main layout for its children. |
| Child page | `view.manage_role` | The roles page renders inside its parent's layout. |
| Standalone top-level page | `layout.base$view.home` | The home page uses the main layout. |
| Standalone page without a sidebar | `layout.blank$view.login` | The login page uses the blank layout. |

## Diagnose a missing component

1. Look up the name after the prefix in `layouts` or `views` in `web/src/router/elegant/imports.ts`. See [route structure](./structure.md) for naming rules.
2. Check the parent. Standalone top-level pages need both a layout and a view. Child pages inherit a layout and normally need only `view.…`.
3. For an `Error transforming route` message, match the logged route name to the backend's `component` value. The converter in `web/src/router/elegant/transform.ts` skips the route if it cannot resolve its layout or view.

To add a layout, create a component under `web/src/layouts/` and register it in `layouts` in `web/build/plugins/router.ts`. Check the generated mapping before referring to the new layout in a menu.
