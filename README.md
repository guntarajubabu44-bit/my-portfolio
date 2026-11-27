# Gunta Raju Babu — Developer Portfolio

A responsive personal portfolio built with React and Vite. It presents my current work as a MERN Stack Developer fresher and AI/ML learner, with content and project details kept in editable data files.

## Screenshots

The share-card artwork is available below. Replace the desktop and mobile screenshot placeholders after capturing the rendered site.

![Portfolio Open Graph share-card preview](public/og-image.png)

- Desktop screenshot: `{{TODO: add docs/screenshots/desktop.png}}`
- Mobile screenshot: `{{TODO: add docs/screenshots/mobile.png}}`

## Features

- Responsive single-page layout with sticky navigation and active-section highlighting
- Light and dark themes, scroll animations, reduced-motion support, and skeleton loaders
- Project filtering, GitHub repository details, and project detail dialogs
- Public GitHub repository loading with a 30-minute local cache and static fallback
- Learning Journey timeline and CareerEzi counters
- Formspree contact form with browser validation and success/error feedback
- Accessible focus states, semantic section headings, reduced motion behavior, and a not-found page
- Open Graph share art, favicon, metadata, and sitemap template

## Tech stack

- React and Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- ESLint and Prettier
- Formspree for contact form delivery

## Run locally

Requirements: Node.js 24 and npm.

```bash
npm install
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

```bash
npm run lint          # ESLint
npm run build         # Production files in dist/
npm run preview       # Preview dist/ locally
npm run format        # Format source files with Prettier
npm run format:check  # Check formatting without edits
```

## Contact form environment variable

Copy `.env.example` to `.env.local` and set the endpoint provided by your Formspree form:

```dotenv
VITE_FORMSPREE_ENDPOINT=your_formspree_endpoint
```

Restart the dev server after changing environment variables. Add the same variable in your deployment provider's environment settings to enable the production form. `VITE_` values are public in the browser bundle; use only the Formspree form endpoint here, never a private secret.

## Deployment

The production build command is `npm run build`; the static output directory is `dist`. The GitHub Actions workflow in `.github/workflows/ci.yml` installs locked dependencies with `npm ci` and runs lint and build for pushes and pull requests.

### Vercel

1. Push this repository to GitHub.
2. In Vercel, create a project and import the repository.
3. Set the project root to the folder containing `package.json`.
4. Select the Vite framework preset. Set **Install Command** to `npm ci`, **Build Command** to `npm run build`, and **Output Directory** to `dist`.
5. Add `VITE_FORMSPREE_ENDPOINT` under **Settings → Environment Variables** if the form should send messages. Add it to the relevant Production, Preview, and Development environments, then redeploy.
6. Deploy. The `vercel.json` rewrite serves the app entry point for the client-side 404 page.
7. For a custom domain, open the project's **Settings → Domains**, add the domain, and copy the exact DNS records Vercel shows into your domain registrar. Wait for Vercel to verify DNS and issue TLS, then set your preferred primary domain.

Vercel references: [Vite deployment](https://vercel.com/docs/frameworks/frontend/vite) and [custom domains](https://vercel.com/docs/domains/set-up-custom-domain).

### Netlify

1. Push this repository to GitHub.
2. In Netlify, choose **Add new site → Import an existing project** and connect this repository.
3. Set the base directory to the folder containing `package.json`, the **Build command** to `npm run build`, and the **Publish directory** to `dist`. Netlify detects `package-lock.json` and uses npm ci for installation.
4. Add `VITE_FORMSPREE_ENDPOINT` under **Site configuration → Environment variables** if the form should send messages, then redeploy.
5. The `public/_redirects` rule provides the single-page fallback used by the custom not-found page.
6. For a custom domain, open **Domain management → Add a domain**, add your domain, and follow the DNS instructions Netlify provides. Verify the domain and TLS status in the dashboard.

Netlify references: [Vite deployment](https://docs.netlify.com/build/frameworks/framework-setup-guides/vite/) and [custom domains](https://docs.netlify.com/manage/domains/manage-domains/assign-a-domain-to-your-site-app/).

### Custom domain metadata

After deployment, replace the `og:url` placeholder in `index.html` and the `<loc>` placeholder in `public/sitemap.xml` with the deployed site's canonical URL. Social crawlers expect an absolute Open Graph image URL, so update `og:image` and `twitter:image` to the deployed absolute URL for `public/og-image.png` as well.

### GitHub Pages base path

The optional `.github/workflows/pages.yml` workflow builds and deploys the site from `main`. Change that branch in the workflow if your default branch has a different name. In GitHub, select **Settings → Pages → GitHub Actions** as the publishing source.

The workflow chooses `/<repository-name>/` for a project site and `/` for a repository named `<owner>.github.io`. To override this, create the Actions repository variable `VITE_BASE_PATH` under **Settings → Secrets and variables → Actions → Variables**. Use `/` for a custom domain. The `vite.config.js` file reads this variable; Vercel and Netlify default to `/`.

For a GitHub Pages custom domain, add the domain under **Settings → Pages → Custom domain**, follow GitHub's displayed DNS instructions at your registrar, and add a `public/CNAME` file containing your domain before deploying. Update the Open Graph and sitemap URL placeholders as described above.

See the [Vite static deployment guide](https://vite.dev/guide/static-deploy) for host-specific setup.

## Update portfolio content

- `src/data/profile.js`: name, bio, contact links, and resume link
- `src/data/projects.js`: project descriptions, categories, screenshot paths, links, and detail placeholders
- `src/data/skills.js`: skill groups
- `src/data/stats.js`: CareerEzi figures
- `src/data/journey.js`: fellowship, hackathon, and project timeline entries

Replace the `{{TODO: ...}}` values when the missing details are ready. Add your portrait at `src/assets/profile.jpg`.
