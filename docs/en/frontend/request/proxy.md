# Development proxy and production routing

The login function always passes `/auth/login`. The client supplies the base URL, so the path shown in the browser depends on the environment.

| Environment | Browser request path | Destination |
| --- | --- | --- |
| `pnpm dev` | `/proxy-default/auth/login` | Defaults to `http://127.0.0.1:9999/api/v1/auth/login` |
| Deployed `pnpm build` output | `/api/v1/auth/login` | The site's reverse proxy forwards the request to FastAPI |

## Change the development backend

`pnpm dev` uses Vite's `test` mode with `VITE_HTTP_PROXY=Y` by default. Set the backend URL in `web/.env.test.local` or in `.env.test.local` at the standalone frontend root.

```dotenv
VITE_SERVICE_BASE_URL=http://127.0.0.1:8000/api/v1
```

Keep the final `/api/v1` and restart the dev server. `web/vite.config.ts` strips this suffix when configuring the `/static` and `/__radar` proxy targets. With the dev proxy disabled, the browser calls the configured backend directly. Check the backend's allowed origins for cross-origin requests.

## Deploy on one origin

`pnpm build` reads `.env.prod` and defaults to `/api/v1`. Use `deploy/web.conf` in the full-stack project as a reference.

- Forward `/api/` to the backend and preserve the request path.
- Serve backend static files under `/static/`. Forward `/__radar/` if you enable [Radar](../../ops/radar.md).
- Serve the frontend assets from `dist/`. The default history router needs an `index.html` fallback for frontend routes.

## Troubleshoot by symptom

| Symptom | First check |
| --- | --- |
| Development requests fail to connect | Check the backend's `/health` endpoint and port, then review `.env.test.local`. |
| An API call returns HTML | Check whether the frontend fallback is handling API requests. |
| The home page loads but a nested route returns 404 on refresh | Check the history fallback and `VITE_BASE_URL`. Keep a trailing `/` when deploying under a subdirectory. |
