# Shereen Ashraf — Portfolio

Personal site for Shereen Ashraf (Sherry), a front-end developer working with React and React Native, based in Fayoum, Egypt.

## Run locally

You need Node.js 22 or newer.

```bash
npm install
npm run dev
```

The dev server uses the GitHub Pages base path, so open:

[http://localhost:5173/portfolio/](http://localhost:5173/portfolio/)

Production build and local preview:

```bash
npm run build
npm run preview
```

Preview: [http://localhost:4173/portfolio/](http://localhost:4173/portfolio/)

## Deploy to GitHub Pages

Pushes to `main` run `.github/workflows/deploy.yml`, which builds the site and deploys it with GitHub Actions.

1. Merge this project to the `main` branch of the `portfolio` repository.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. The next push to `main` publishes the site. You can also run **Deploy to GitHub Pages** by hand from the Actions tab.

When the repository is `ShereeenAshraf/portfolio`, the site is published at:

[https://shereeenashraf.github.io/portfolio/](https://shereeenashraf.github.io/portfolio/)

Vite’s `base` is set to `/portfolio/` in `vite.config.ts` so asset paths match that project site.

## Deploy to Vercel (alternative)

Vercel can host the same app.

1. Import the repository at [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Vite**.
3. Build command: `npm run build`. Output directory: `dist`.

GitHub Pages needs `base: '/portfolio/'`. On Vercel, the site is usually served from the domain root, so change `base` in `vite.config.ts` to `'/'` before deploying there. No environment variables are required.
