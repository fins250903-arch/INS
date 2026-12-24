# AGENTS.md

## Cursor Cloud specific instructions

This repository is a single **Astro 6 (SSR)** marketing/SEO website + blog for a
Japanese car-interior cleaning business. Everything (public marketing pages, blog, and the self-hosted admin
CMS) is served by one dev server. There is no database, Docker, or separate backend.

### Running the app (development)
- Requires Node.js 22.23.4 (see `.node-version`). `package.json` `engines.node` is `22.x` so Vercel stays on the Node 22 line and receives its security rollups. npm is the package manager (`package-lock.json`).
- Dev server: `npm run dev` serves the whole product at `http://localhost:4321/`. Use `npm run dev:lan` to bind `0.0.0.0`.
- Admin blog manager: `http://localhost:4321/admin/blog-manager/`. Default password is `admin123` (overridable via `ADMIN_PASSWORD`). See `BLOG_MANAGER_GUIDE.md`. A login POST must send `Origin: http://127.0.0.1:4321` (Astro rejects cross-site form posts).
- Shared multi-repo Cloud Agent (this repo plus carclean0511, express1, and autorepair): boot keeps this app on port 4321. The other dev servers are carclean0511 `http://127.0.0.1:4322/regions/osaka/`, express1 `http://127.0.0.1:4323/deadning/`, and autorepair `http://127.0.0.1:4324/aichi/`. carclean2026blog is archived; its dependencies are installed and its dev server is not started.
- All environment variables (`.env.example`) are optional and have graceful fallbacks: without `BLOG_PUBLISH_GITHUB_TOKEN` the admin manager saves posts to local content files instead of publishing to GitHub; Decap CMS (`/admin/`) login and the GSC CLI (`npm run gsc`) need their respective credentials but are not needed to run/test the site.
- On Cloudflare, that token is read only from Worker `ins` → **Settings → Runtime → ランタイム変数とシークレット** (Runtime variables and secrets), as a Secret. Settings → Build / Workers Builds build variables are not visible when a post is published. See `docs/CLOUDFLARE_MIGRATION.md`.

### Lint / test / build (see `package.json` scripts)
- There is **no lint or test framework** configured. `npm run blog:validate` checks blog paths/frontmatter and exits 1 when stray images or invalid frontmatter are present (the current tree has stray images under `src/content/blog`). `npm run cf:redirects:check` fails when `public/_redirects` is stale, and `npm run cf:redirects:verify` replays the redirect expectations captured before the Cloudflare migration.
- Production build: `npm run build`, then `npm run preview` to serve the Cloudflare build on `http://localhost:8787` through `wrangler dev`. `ASTRO_ADAPTER=vercel npm run build` produces `.vercel/output` (used while DNS still points at Vercel). CI is `.github/workflows/deploy-cloudflare.yml` on the Node version in `.node-version`.
- Live DNS is still Vercel (`insbs.net`, `osak` / `hyg` / `siga` / `www`). Vercel sets `VERCEL=1` and uses `@astrojs/vercel` plus `vercel.json` (generated from `redirects.config.json`). Cloudflare Workers Builds sets `WORKERS_CI=1` and uses `@astrojs/cloudflare`. See `docs/CLOUDFLARE_MIGRATION.md`.
- Deployment (Cloudflare): `npm run deploy` (site Worker `ins`) and `npm run deploy:legacy-redirects`. A bare `npx wrangler deploy` also works via `wrangler.jsonc` → `build.command`.

### Gotchas
- `npm run build` runs preprocessing scripts (`blog:fix-media`, `wp:resolve-images`) that **move stray images** and rewrite media paths, so the working tree becomes dirty after a build. This is expected; run `git checkout -- . && git clean -fd src/content public/blog-images` to restore if the changes were unintended.
- `npm install` can regenerate `package-lock.json` with large diffs. CI uses `npm ci`, so avoid committing unrelated lockfile churn.
