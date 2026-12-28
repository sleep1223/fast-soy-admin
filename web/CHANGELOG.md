# FastSoyAdmin frontend changelog

[Getting started](./README.en_US.md) · [中文](./CHANGELOG.zh_CN.md)

These changes apply to both branches. For branch-specific work, see the commit histories for [main](https://github.com/sleep1223/fast-soy-admin-frontend/commits/main/) and [example](https://github.com/sleep1223/fast-soy-admin-frontend/commits/example/).

## December 2026

- Scroll overflowing tabs horizontally with the mouse wheel. Browser zoom shortcuts still work.
- Mark development-only routes with `meta.isDev`. Production builds exclude those subtrees and keep ordinary leaf menus that the backend sends with empty child arrays.
- Check for staged files before opening the commit prompt and handle cancellation without a terminal error.

## August 2026

- Radar now uses the shared client's credentials, token refresh and retry logic.

## July 2026

- Edit profile details in the user center and enable or disable endpoints in API management.
- Update the menu, button and API permission trees for roles and cover them with end-to-end tests.

## June 2026

- Add a visual code generator with model configuration and an output preview.

[Earlier SoybeanAdmin changelog](https://github.com/sleep1223/fast-soy-admin-frontend/blob/85dfabcfb4bb9c312dc9832f1cb5e7d6b40eab5d/CHANGELOG.md)
