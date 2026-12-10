# The Akshaya Menu

## Run locally

```sh
npm install
npm run dev
```

The customer menu is at `/`. The menu manager is at `/admin`.

## Deploy to Vercel

Import this project from its Git repository in Vercel and deploy it with the Vite defaults (`npm run build`, output directory `dist`). The included SPA rewrite lets `/admin` and other client-side routes load directly.

## Menu storage

This version has no backend. Menu changes are stored in the browser's local storage, so they persist only in that browser and are not shared with customers on other devices. The `/admin` page is not password-protected. Shared updates and private management require a backend and authentication.
