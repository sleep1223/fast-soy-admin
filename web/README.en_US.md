# FastSoyAdmin Frontend

[中文](./README.md) · [Full-stack project](https://github.com/sleep1223/fast-soy-admin) · [Developer guide](https://sleep1223.github.io/fast-soy-admin-docs/en/frontend/intro) · [Changelog](./CHANGELOG.md)

FastSoyAdmin uses Vue 3, TypeScript, Vite, Naive UI and Pinia. After sign-in, the UI loads pages from the menus and permissions returned by the FastAPI backend. Both branches include user management, role permissions, personal profiles and the code generator.

## Choose a branch

| Branch                                                                       | When to use it                                               |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------ |
| [main](https://github.com/sleep1223/fast-soy-admin-frontend/tree/main)       | Start with the core admin features and add your own modules. |
| [example](https://github.com/sleep1223/fast-soy-admin-frontend/tree/example) | Explore sample workflows, components and demo pages.         |

Use matching frontend and backend branches, especially for examples that depend on specific menus and APIs. The full-stack repository already includes `web/`. Choose one setup below.

## Run locally

### You already have a backend

We recommend Node.js 24 and pnpm 12. See [package.json](./package.json) for the declared requirements. Replace `main` with `example` to work with the samples.

```bash
git clone -b main https://github.com/sleep1223/fast-soy-admin-frontend.git
cd fast-soy-admin-frontend
pnpm install --frozen-lockfile
pnpm dev
```

Open the [local app](http://localhost:9527) and sign in with an account from your backend. `pnpm dev` loads [.env.test](./.env.test) and proxies API requests to `http://127.0.0.1:9999/api/v1`. To use another backend, create `.env.test.local` in the frontend root and restart the dev server after editing it.

```dotenv
VITE_SERVICE_BASE_URL=http://127.0.0.1:8000/api/v1
```

### You need a backend too

Follow the [full-stack quick start](https://sleep1223.github.io/fast-soy-admin-docs/en/getting-started/quick-start) to configure the environment and initialize the database. Run `just run` from the full-stack root to start both services. If the backend is already running, `just run frontend` starts only the bundled `web/` app.

## Work on a feature

The [roles page](./src/views/manage/role/index.vue) shows how a page connects to the backend.

| Task                  | Where to start                                                                                                                                                                                      |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pages and tables      | Add a page under [src/views/](./src/views/). Elegant Router generates routes from the directory structure. Avoid editing `src/router/elegant/` directly.                                            |
| Menus and permissions | Dynamic routing is the default. Check route names, component names and role grants in the [route store](./src/store/modules/route/). Routes marked `meta.isDev: true` only load during development. |
| Requests and types    | Use the [shared client](./src/service/request/index.ts) in [src/service/api/](./src/service/api/). Define parameter and response types in [src/typings/api/](./src/typings/api/).                   |
| Interface text        | Keep the Chinese and English translations in [src/locales/langs/](./src/locales/langs/) in sync.                                                                                                    |

**Missing menu after sign-in?** Inspect the response from `/route/user-routes`. For example, the route `manage_role` maps to `view.manage_role`. If the menu is missing from the response, check that it is enabled and assigned to the user's role. The backend enforces API permissions.

## Test and build

| Task             | Standalone frontend root | Full-stack root           |
| ---------------- | ------------------------ | ------------------------- |
| Type checking    | `pnpm typecheck`         | `just typecheck frontend` |
| Unit tests       | `pnpm test`              | `just test frontend`      |
| Production build | `pnpm build`             | `just build frontend`     |

End-to-end tests need the backend and database setup scripts in the full-stack repository. From that root, run `just e2e-install` once, then `just e2e`. The tests recreate a dedicated test database and use ports `9999` and `9527` by default.

`pnpm build` reads [.env.prod](./.env.prod) and writes to `dist/` in the frontend directory. Proxy `/api/` to the backend, serve static files under `/static/` and fall back to `index.html` for frontend routes. Radar is off by default. If enabled, also proxy `/__radar/`. See the [deployment guide](https://sleep1223.github.io/fast-soy-admin-docs/en/ops/deployment).

## Credits and license

Based on [SoybeanAdmin](https://github.com/soybeanjs/soybean-admin) under the [MIT license](./LICENSE). Retain the original copyright and license notice when redistributing.
