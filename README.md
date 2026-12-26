# Syibli Syahila Rhossan — Personal Portfolio

A 100% static, monochrome personal portfolio for **Syibli Syahila Rhossan** (`@Blyy / Billlyy31`) built with **React**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**. Engineered for automated deployment to **GitHub Pages** and zero-config compatibility with **Netlify** and **Vercel**.

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Customizing Content (`src/data/portfolioData.js`)

All personal details, availability status, navigation links, projects, capabilities, and education info live in `src/data/portfolioData.js`:

- **Profile & Contact (`personal`)**: Update `name`, `handle`, `availability`, `headline`, `subtitle`, `email`, and `copyrightYear`.
- **Social Links (`socials`)**: Populate `url` for `GitHub`, `LinkedIn`, and `Roblox`. Leaving `url: ""` keeps a clean toast fallback (`"<Platform> link will be added soon"`).
- **Projects (`projects`)**: Edit descriptions, `tags`, `overview`, `role`, `features`, `repoUrl`, and `liveUrl` (empty URLs automatically hide the corresponding modal action buttons). Projects `03` (`Keyboard Catalog`) and `05` (`Home Service Bengkalis`) include an `editableNote` callout you can customize or remove.
- **Capabilities & About (`capabilities`, `about`)**: Update the 3 Bento Grid capability cards and bio/education details.

---

## Swapping Thumbnails & Adding Your CV

### Project Thumbnails & Gallery Images
Custom monochrome SVG thumbnails live in `src/assets/thumbnails/`.
To replace any project thumbnail with your own PNG, WebP, or SVG screenshot:

1. Place your image in `src/assets/thumbnails/` (or in `public/images/`).
2. Update the import or path in `src/data/portfolioData.js` for both `thumbnail` and `gallery`:
   - If imported from `src/assets/...`, Vite bundles and hashes it automatically.
   - If placed in `public/`, reference it without a leading slash or prepend `import.meta.env.BASE_URL` so subpath deployments never 404.
   - Adding multiple items to a project's `gallery` array automatically enables the interactive thumbnail switcher inside the project modal.

### Adding `public/cv.pdf`
1. Place your PDF resume at `public/cv.pdf`.
2. In `src/data/portfolioData.js`, set:
   ```js
   cvFile: 'cv.pdf',
   ```
   When `cvFile` is empty (`""`), clicking **Download CV** safely displays a toast (`"CV will be available soon"`). When populated, it resolves `${import.meta.env.BASE_URL}${cvFile}` for both root and subpath hosts.

---

## Deployment

### 1. GitHub Pages (Primary)
This repository includes `.github/workflows/deploy.yml`, which triggers on pushes to `main` and automatically sets `VITE_BASE_PATH`:
- `/` if the repository is named `<username>.github.io`
- `/<repo-name>/` for any standard project repository

To enable it on GitHub:
1. Push your code to the `main` branch.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, select **GitHub Actions**.

### 2. Netlify or Vercel (Optional, Same Repository)
Because `vite.config.js` defaults `base` to `'/'` when `VITE_BASE_PATH` is unset, the same repo deploys directly to Netlify or Vercel without extra config:
- **Build command**: `npm run build`
- **Output / Publish directory**: `dist`
