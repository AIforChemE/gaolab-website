# The Research Group of Hanyu Gao website

English-language Next.js site for The Research Group of Hanyu Gao at HKUST.

## Local development

Use Node.js 24.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run build` to export the static site to `out/` and `npm run check` to type-check the source.

## Maintain content

Edit `content/site.ts` for research highlights, publications, members, and news. Page copy lives in `app/`. The home illustration is conceptual artwork. The people and recruitment pages are based on the existing public group website. Verify roster and recruitment details with the group when updating them.

## GitHub Pages

Push the source to the repository's `main` branch. In **Settings → Pages**, select **GitHub Actions** as the publishing source. Run **Deploy GitHub Pages** from the Actions tab if the initial run predates the Pages configuration. The workflow builds the site with the Pages base path and publishes the `out/` directory.
