# Project Network Zero

**Tagline:** Learn Networking. Complete Missions. Become the Engineer.

Completely developed by **Code n Co (Cyber Security)**.

Project Network Zero is a 100% static, frontend-only interactive computer networking learning platform built with React, TypeScript, Vite, and Tailwind CSS—designed specifically for zero-backend deployment on **GitHub Pages**.

## Local Setup & Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build

```bash
npm run build
```

The static production bundle is generated in `dist/` with relative asset paths (`base: './'` in `vite.config.ts`) and hash-based client routing (`#/...`) so refreshing any route works cleanly on GitHub Pages without server rewrite rules.

## Deploying to GitHub Pages

1. Push this repository to GitHub.
2. Run `npm run build` and deploy the `dist/` folder to your `gh-pages` branch (or configure **Settings → Pages → GitHub Actions** using `actions/upload-pages-artifact` pointing to `./dist`).
3. No environment variables, API keys, or backend services are required—all simulation logic, subnet validation, and student progress persistence (`localStorage`) run entirely inside the browser.
