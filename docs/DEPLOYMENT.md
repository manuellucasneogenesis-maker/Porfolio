# Gitflow & Vercel Deployment Guide

## 1. Repository & Branching Model

- **Remote URL:** `https://github.com/manuellucasneogenesis-maker/Porfolio.git`
- **Branch Hierarchy:**
  - `main` — Production branch. Every merge to `main` triggers a Vercel **Production** deployment.
  - `develop` — Integration branch. Every push triggers a Vercel **Preview** deployment.
  - `feature/<name>` — All new features, content updates, or UI improvements start from `develop` and merge back with `--no-ff`.

### Standard Feature Workflow

```bash
# 1. Start from an up-to-date develop branch
git checkout develop
git pull origin develop

# 2. Create a feature branch
git checkout -b feature/update-cv-experience

# 3. Verify lint, types, and production build before committing/merging
npm run lint
npx tsc --noEmit
npm run build

# 4. Commit changes
git add .
git commit -m "feat(cv): add latest Android project milestone"

# 5. Merge into develop (--no-ff)
git checkout develop
git merge --no-ff feature/update-cv-experience
git push origin develop

# 6. Promote develop to production (main) via --no-ff
git checkout main
git merge --no-ff develop
git push origin main
```

---

## 2. Connecting to Vercel (GitHub Dashboard Link)

The project is pre-configured for **zero-configuration Vercel deployment** (`package.json` Next.js scripts + `vercel.json` security headers).

### One-Time Setup in Vercel Dashboard

1. Sign in to [https://vercel.com/dashboard](https://vercel.com/dashboard).
2. Click **Add New...** -> **Project**.
3. Under **Import Git Repository**, locate **`manuellucasneogenesis-maker/Porfolio`** and click **Import**.
   - *(If the repository is not listed yet, click **Adjust GitHub App Permissions** and grant Vercel access to `Porfolio`.)*
4. Confirm the auto-detected settings:
   - **Framework Preset:** `Next.js`
   - **Root Directory:** `./`
   - **Build Command:** `npm run build` (default)
   - **Output Directory:** `.next` (default)
   - **Install Command:** `npm install` (default)
   - **Environment Variables:** None required (all CV assets and data are self-contained).
5. Click **Deploy**.

### Automatic Continuous Deployment Behavior
- Pushes/merges to **`main`** automatically publish to your primary Vercel production domain (e.g., `porfolio-*.vercel.app` or your custom domain).
- Pushes to **`develop`** or open Pull Requests automatically generate isolated **Preview URLs**.

---

## 3. Optional CLI Deployment (Alternative)

If you ever wish to trigger a deployment directly from your terminal using the Vercel CLI:

```bash
# 1. Refresh CLI authentication
vercel login

# 2. Link local folder to the Vercel project
vercel link

# 3. Deploy preview or production
vercel          # Preview deployment
vercel --prod   # Production deployment
```
