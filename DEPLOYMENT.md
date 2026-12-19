# Free Deployment Guide – AgriStack Card Helper Website

This website is a 100% static React + Vite application (`base: './'`) with the unmodified extension package stored at `public/downloads/agristack-card-helper-v5.3.3.zip`. It requires **no paid database, backend server, or environment secrets**.

## Local Build & Verification

```bash
npm install
npm run build
npm run preview
```

The production bundle is generated in `dist/`, including:
- `dist/index.html`
- `dist/privacy.html`
- `dist/downloads/agristack-card-helper-v5.3.3.zip`
- `dist/icons/*`

## Optional: Configure Support Email

Before deploying, you may optionally add your support email in `src/config/extension.ts`:

```ts
supportEmail: 'your-support@example.com',
```

When set, the Contact section displays an **Open Email Client** button alongside the copyable support summary.

---

## Option 1: Vercel (Recommended – Free)

1. Push this project to a GitHub repository (or install the Vercel CLI: `npm i -g vercel`).
2. Visit [vercel.com](https://vercel.com), click **Add New → Project**, and import your repository.
3. Keep the default Vite settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. `vercel.json` is already included to serve `.zip` downloads cleanly as file attachments.

## Option 2: Netlify (Free)

1. Push this project to GitHub, GitLab, or Bitbucket (or drag-and-drop the `dist/` folder in Netlify Drop).
2. In Netlify, choose **Add new site → Import an existing project**.
3. `netlify.toml` is already included with:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - Attachment headers for `/downloads/*.zip`
4. Click **Deploy site**.

## Option 3: GitHub Pages (Free)

Because `vite.config.ts` sets `base: './'`, all assets and the ZIP download work on both `https://username.github.io/` and subpath URLs like `https://username.github.io/repo-name/`.

1. Run `npm run build` locally (or use a GitHub Actions workflow with `actions/upload-pages-artifact` pointing to `./dist`).
2. Publish the contents of `dist/` to your `gh-pages` branch or configure **Settings → Pages → GitHub Actions** to deploy `dist/`.
3. Verify `https://<your-site>/downloads/agristack-card-helper-v5.3.3.zip` downloads cleanly.

