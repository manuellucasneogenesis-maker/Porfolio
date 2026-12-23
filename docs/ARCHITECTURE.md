# Architecture & Data Specification

## 1. System Overview

The portfolio is architected as a **statically pre-rendered Next.js App Router application** (`src/app`) backed by a strongly typed, single-source-of-truth bilingual curriculum dataset (`src/data/cv.ts`). No external database or runtime API secrets are required, guaranteeing sub-100ms Time to First Byte (TTFB) on Vercel's global Edge CDN.

```text
portfolio/
├── docs/
│   ├── ARCHITECTURE.md       # System design, data model, state & navigation flows
│   ├── DESIGN_SYSTEM.md      # Color tokens, typography, spacing, and UI patterns
│   └── DEPLOYMENT.md         # Gitflow workflow and Vercel Dashboard deployment guide
├── public/
│   ├── profile.png           # Lossless 430x430 portrait extracted from official CV PDF
│   └── Manuel_Lucas_Sanchez_CV_EN.pdf  # Sanitized downloadable CV (city-only address)
├── src/
│   ├── app/
│   │   ├── globals.css       # Design tokens, dark/light theme variables, smooth scroll
│   │   ├── layout.tsx        # Root metadata, OpenGraph tags, font configuration
│   │   └── page.tsx          # Entry route mounting the interactive PortfolioShell
│   ├── components/
│   │   ├── PortfolioShell.tsx    # Top-level state (activeSection, viewMode, locale, theme)
│   │   ├── TopNavBar.tsx         # Fixed top navigation bar with CV options & controls
│   │   ├── HeroOverview.tsx      # Android Engineer headline, portrait, KPIs & quick actions
│   │   ├── ExperienceSection.tsx # Filterable timeline (Sngular, NeoGenesis, Sandav, Paytef, Indra, VASS, Hospital)
│   │   ├── SkillsSection.tsx     # Android/KMP architecture matrix & core soft skills
│   │   ├── ProjectsSection.tsx   # Flagship engineering case studies derived from CV work
│   │   ├── EducationSection.tsx  # Degrees, certificates, languages (ES/EN) & interests
│   │   └── ContactSection.tsx    # Direct contact cards, copy-to-clipboard & PDF download
│   └── data/
│       └── cv.ts             # Strictly typed EN & ES dataset sourced from official CV
├── vercel.json               # Security headers & Vercel build configuration
├── package.json
└── tsconfig.json
```

---

## 2. Top-Bar Navigation Architecture

A core product requirement is a **top bar directly exposing the different options to inspect in the CV**. To serve both technical recruiters (who jump straight to specific sections like *Tech Stack* or *Experience*) and hiring managers (who read top-to-bottom), `TopNavBar` implements two complementary interaction patterns:

1. **Direct Section Options (`SectionId`):**
   - `overview` — Executive Summary & Android/KMP Profile
   - `experience` — Professional Career Timeline (2017 – Present)
   - `stack` — Android, Compose, KMP & Cloud Engineering Matrix
   - `projects` — Flagship Engineering Projects & Case Studies
   - `education` — Education, Certifications, Languages & Interests
   - `contact` — Direct Contact & Downloadable CV

2. **View Mode Switcher (`all` | `focused`):**
   - **All Sections (`all` — default):** Renders the complete portfolio with `IntersectionObserver` scroll-spy highlighting the active top-bar item and smooth-scrolling when an option is clicked.
   - **Focus Mode (`focused`):** Renders *only* the currently selected CV section as a clean, distraction-free tab view with quick Next/Previous section navigation at the bottom. Clicking any top-bar tab switches the focused view instantaneously.

3. **Global Utility Controls in Top Bar:**
   - **Language Toggle (`EN` / `ES`):** Updates all labels, dates, role descriptions, and technical summaries synchronously without page reload.
   - **Theme Switcher (`dark` / `light`):** Persists user preference in `localStorage` while defaulting to a high-contrast dark engineering theme.
   - **Download CV CTA:** Always accessible in one click.

---

## 3. Data Schema & Epistemic Integrity

All records in `src/data/cv.ts` map 1:1 to verified facts from `CV_Manuel_Lucas_Sanchez_EN.pdf`:

- **Personal & Contact Data:**
  - Full Name: `Manuel Lucas Sánchez`
  - Title: `Android Engineer · Kotlin Multiplatform · Biotechnologist`
  - Email: `manulucas0396@gmail.com`
  - Phone: `+34 690 986 255`
  - Location: `Badajoz, Spain` *(street address intentionally excluded per privacy specification)*
  - LinkedIn: `https://www.linkedin.com/in/manuellucassanchez-a9343817a`
  - GitHub: `https://github.com/manuellucasneogenesis-maker`

- **Experience Entries (`7` verified organizations):**
  1. **Sngular** (`05/2025 – Present`) — Android Developer (*Inditex CHECK app*, *BBVA group apps across Spain, Germany, Italy, Peru & Portugal*).
  2. **NeoGenesis Development** (`Ongoing, alongside Sngular`) — Founder & Developer (*Multi-tenant B2B SaaS platform for scientific data analysis: Ktor 3 + PostgreSQL + AWS SSM + Next.js + Kotlin Multiplatform Compose/Voyager/MVI + JWT tenant isolation*).
  3. **Sandav** (`01/2025 – 04/2025`) — Android Developer (*Multi-module Jetpack Compose library for transport sector*).
  4. **Paytef** (`05/2023 – 12/2024`) — Android Developer (*A920 smart payment terminals: Hiopos-connector, Pay-at-table, CEPSA via AWS, PAYTEF Mobile REST API; MVVM, Hilt, Compose, SOLID*).
  5. **Indra** (`03/2023 – 05/2023`) — Android Developer (*A920 transport-sector terminals in Málaga and Cairo*).
  6. **VASS Consultoría** (`10/2021 – 02/2023`) — Android Developer / Android Lead (*Android Lead on VassApp, RCI Renault Bank, Santander Belgium; Android Analyst coordinating 8 Android developers on CaixaNow/MOVETIA*).
  7. **Infanta Cristina Hospital** (`08/2017 – 09/2018`) — Molecular Cytogenetics Internship & Final Degree Project (*Karyotyping, FISH, Sanger sequencing*).

- **Education (`3` degrees/diplomas) & Certifications (`3` items):**
  - Everis School — FP in Multiplatform Application Development (`2019 – 2021`)
  - ADEIT, University of Valencia — Diploma in Clinical Bioinformatics (`2018 – 2019`)
  - University of Extremadura — Degree in Biotechnology (`2014 – 2018`)
  - Certificates: Trinity College London English B2/C1, *Using TypeScript with React*, *React Native from 0*.

---

## 4. Security, Accessibility & Performance

- **WCAG AA Contrast:** Text and interactive badges maintain >= 4.5:1 contrast in both dark and light themes.
- **Keyboard & Screen Reader Support:** Semantic `<header>`, `<nav>`, `<main>`, `<section>`, and `<footer>` landmarks; `aria-current` on active top-bar tabs; focus rings on all interactive elements.
- **HTTP Hardening (`vercel.json`):** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy`.
