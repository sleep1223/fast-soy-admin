# Request client

Application APIs share the `request` instance exported by `web/src/service/request/index.ts`. It uses `createFlatRequest` from `@sa/axios` to handle the base URL, credentials and application errors. Pages call the functions in `web/src/service/api/`.

## Trace a request

Follow `fetchGetUserInfo()` in `web/src/service/api/auth.ts`.

1. The function passes `url: '/auth/user-info'`. The [proxy settings](./proxy.md) determine the destination.
2. The client adds an `Authorization` header when an access token is available.
3. The backend returns `{ code, msg, data }`. The default success code is the string `0000`. The client unwraps the payload and returns `{ data, error }` to the caller.
4. Check `error` before reading `data`. On failure, the shared client uses the response code to decide whether to show a message, refresh the token or sign the user out.

```ts
import { fetchGetUserInfo } from '@/service/api';

async function loadDisplayName() {
  const { data, error } = await fetchGetUserInfo();
  if (error) return null;

  return data.nickName || data.userName;
}
```

## Choose a client

| Service | How to call it |
| --- | --- |
| System or business API | Use `request` with paths relative to `/api/v1`. |
| Radar | Use the helpers in `web/src/service/api/radar.ts`. They override the base URL with `/__radar/api` and keep the shared authentication and retry behavior. |
| Other services | Check `VITE_OTHER_SERVICE_BASE_URL` and the service's own client. Confirm its authentication and response format before integrating it. |

See [writing API functions](./usage.md) and [handling sessions and errors](./backend.md).
