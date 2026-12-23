# Manuel Lucas Sánchez — Senior Android Engineer Portfolio

Modern, bilingual (`EN` / `ES`) engineering portfolio built from the verified curriculum vitae of **Manuel Lucas Sánchez** (Android Engineer · Kotlin Multiplatform Specialist · Biotechnologist & Founder at NeoGenesis Development).

- **Repository:** [`https://github.com/manuellucasneogenesis-maker/Porfolio.git`](https://github.com/manuellucasneogenesis-maker/Porfolio.git)
- **Target Hosting:** Vercel (Next.js App Router, zero-config SSR/Static generation)
- **Documentation Index:**
  - [Architecture & Data Model](./docs/ARCHITECTURE.md)
  - [Design System & Visual Tokens](./docs/DESIGN_SYSTEM.md)
  - [Gitflow & Vercel Deployment Guide](./docs/DEPLOYMENT.md)

---

## Key Features

1. **Direct Interactive Top Bar:**
   - Persistent glassmorphic header offering direct access to every CV dimension:
     - **Overview** (Profile, Android/KMP engineering positioning, quick metrics, direct contact & CV PDF)
     - **Experience** (Interactive career timeline from 2017 to present, filterable by technology & domain)
     - **Tech Stack** (Categorized Android, Jetpack Compose, KMP, Architecture/DI, Backend/Cloud, Quality/CI-CD, and Soft Skills)
     - **Projects** (Deep-dive engineering highlights: Enterprise Banking & Retail, Multi-Tenant SaaS + KMP, Smart POS Payment SDKs)
     - **Education** (Academic degrees, Clinical Bioinformatics, Multiplatform Development, Certifications, Languages & Interests)
     - **Contact** (Direct email, phone, LinkedIn, location in Badajoz, Spain, and downloadable street-redacted CV PDF)
   - **Dual View Mode:** Switch seamlessly between **Full CV View** (continuous scroll with active section tracking) and **Focused Tab View** (renders exclusively the selected CV option from the top bar for rapid recruiter inspection).
   - **Bilingual Switcher (`EN` | `ES`):** Instant client-side language toggle with complete parity across English and Spanish.
   - **Theme Toggle:** Dark-first Android Studio / Jetpack Compose aesthetic with crisp Light mode support.

2. **Privacy-By-Design Contact Handling:**
   - Displays verified professional contact channels (`manulucas0396@gmail.com`, `+34 690 986 255`, LinkedIn, `Badajoz, Spain`) while omitting residential street details across both the web UI and the bundled downloadable CV PDF.

3. **Production Engineering Standards:**
   - Strict TypeScript (`strict: true`), ESLint verification, semantic HTML5 landmarks, keyboard navigation, ARIA attributes, OpenGraph metadata, and hardened HTTP security headers via `vercel.json`.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15+ (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 + CSS Custom Properties |
| Icons | `lucide-react` |
| Deployment | Vercel |

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server at http://localhost:3000
npm run dev

# Run static analysis & type checks
npm run lint
npx tsc --noEmit

# Build production bundle
npm run build
```

---

## Gitflow & Release Process

This repository follows strict Gitflow branch discipline:

- `main`: Production branch automatically deployed by Vercel.
- `develop`: Integration branch (Vercel Preview deployment).
- `feature/*`: Short-lived feature branches merged via `--no-ff` after passing `npm run lint` and `npm run build`.

See [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md) for complete Gitflow and Vercel Dashboard setup instructions.
