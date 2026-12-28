# Sessions and error handling

The shared client in `web/src/service/request/index.ts` reads application codes from `web/.env`. When diagnosing a login problem, start with the `code` field in the response body.

## Session storage

The `setLoginTokens` function in `web/src/store/modules/auth/shared.ts` stores credentials according to the user's choice at sign-in.

| Sign-in option | Storage | When the access token expires |
| --- | --- | --- |
| Remember me off | Only the access token goes into `sessionStorage` | The user signs in again because there is no refresh token |
| Remember me on | Both tokens go into `localStorage` | The client attempts a refresh and retries the original request on success |

When several requests return `2103` at once, `handleExpiredRequest` makes them wait for the same refresh request. The client obtains new tokens from `POST /api/v1/auth/refresh-token` and retries with an updated header. A missing refresh token or a failed refresh clears the session.

## Default application codes

| Code | Setting | Client behavior |
| --- | --- | --- |
| `0000` | `VITE_SERVICE_SUCCESS_CODE` | Return the response's `data` to the caller |
| `2100, 2101, 2104, 2105` | `VITE_SERVICE_LOGOUT_CODES` | Clear the session |
| `2102, 2106` | `VITE_SERVICE_MODAL_LOGOUT_CODES` | Show a dialog and clear the session when the user confirms or closes it |
| `2103` | `VITE_SERVICE_EXPIRED_TOKEN_CODES` | Attempt renewal if the session has a refresh token |

Permission failures typically use `22xx` codes. If sign-in succeeds but an action fails, check the role's button and API grants. Hiding a button only changes the UI. The backend still needs to authorize every protected endpoint.

See [authentication](../../develop/auth.md), [role permissions](../../develop/rbac.md) and [response codes](../../reference/codes.md).
