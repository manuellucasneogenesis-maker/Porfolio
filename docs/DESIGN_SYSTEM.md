# Design System — Android & Kotlin Engineering Aesthetic

## 1. Visual Philosophy

The portfolio's visual language reflects **Senior Android & Kotlin Multiplatform Engineering**:
- Precision technical layout inspired by modern Jetpack Compose / Material 3 surfaces and Kotlin brand accents.
- High information density without clutter—allowing technical leads and recruiters to scan years of Android experience, architecture patterns (`MVVM`, `MVI`, `Clean Code`, `SOLID`), DI frameworks (`Dagger Hilt`, `Koin`), and enterprise clients (`Inditex`, `BBVA`, `Santander`, `Renault Bank`, `CaixaNow`, `CEPSA`) within seconds.
- Authentic bio-tech crossover accent honoring Manuel's dual background as a **Senior Android Developer & Biotechnologist**.

---

## 2. Color Tokens

### Dark Theme (Default)
| Token | Value | Purpose |
|---|---|---|
| `--bg-canvas` | `#070B14` | Primary background canvas |
| `--bg-surface` | `#0F172A` | Cards, timeline panels, skill containers |
| `--bg-elevated` | `#162036` | Hover states, active pills, elevated badges |
| `--border-subtle` | `rgba(148, 163, 184, 0.16)` | Card borders and dividers |
| `--text-primary` | `#F8FAFC` | Headings and primary copy |
| `--text-secondary` | `#94A3B8` | Supporting descriptions and metadata |
| `--accent-android` | `#3DDC84` | Primary Android Emerald highlight (active indicators, status badges) |
| `--accent-kotlin` | `#7F52FF` | Secondary Kotlin Violet accent (KMP, architecture highlights) |
| `--accent-cyan` | `#38BDF8` | Tertiary Cloud/Bioinformatics accent |

### Light Theme
| Token | Value | Purpose |
|---|---|---|
| `--bg-canvas` | `#F8FAFC` | Primary light background |
| `--bg-surface` | `#FFFFFF` | Card surface |
| `--bg-elevated` | `#F1F5F9` | Pill and tag backgrounds |
| `--border-subtle` | `rgba(15, 23, 42, 0.10)` | Hairline borders |
| `--text-primary` | `#0F172A` | Primary ink |
| `--text-secondary` | `#475569` | Secondary ink |
| `--accent-android` | `#059669` | High-contrast emerald for light surfaces |
| `--accent-kotlin` | `#6D28D9` | High-contrast Kotlin violet for light surfaces |

---

## 3. Typography

- **Sans Display & Body:** `Inter` / `Geist Sans` — crisp geometric legibility across dense bullet points.
- **Technical Monospace:** `JetBrains Mono` / `Geist Mono` — dedicated to technology chips (`Jetpack Compose`, `Dagger Hilt`, `KMP`, `Ktor 3`), date ranges, version tags, and architectural labels.

| Role | Size (Desktop) | Weight | Tracking |
|---|---|---|---|
| Hero Name (`h1`) | `3.25rem` (52px) | `800` | `-0.03em` |
| Section Heading (`h2`) | `1.875rem` (30px) | `700` | `-0.02em` |
| Card Title (`h3`) | `1.25rem` (20px) | `600` | `-0.01em` |
| Body Copy | `1rem` (16px) | `400` | `0` |
| Tech Tag / Meta | `0.75rem` (12px) | `500` (Mono) | `0.02em` |

---

## 4. Core UI Components

### 4.1 Sticky Glassmorphic Top Bar (`TopNavBar`)
- Height: `68px` desktop, expandable mobile drawer below `1024px`.
- Backdrop: `backdrop-filter: blur(16px)` with semi-transparent surface tint and `1px` bottom border.
- Left: Android Engineer monogram badge (`ML` + Android/Kotlin pulse dot) and name.
- Center: Direct CV section pills (`Overview`, `Experience`, `Tech Stack`, `Projects`, `Education`, `Contact`) with active pill indicator.
- Right: View Mode toggle (`Full` / `Tab`), Language toggle (`EN` / `ES`), Theme button, and `CV PDF` action button.

### 4.2 Interactive Experience Cards
- Vertical timeline rail with glowing Android-emerald node for current roles (`Sngular` & `NeoGenesis Development`).
- Sub-project callout blocks inside multi-client roles (e.g., `Inditex — CHECK` and `BBVA — 5-country group apps` under Sngular; `CaixaNow — 8 Android devs`, `Santander Belgium`, `RCI Renault Bank`, `VassApp` under VASS; `Hiopos`, `Pay-at-table`, `CEPSA AWS`, `PAYTEF Mobile` under Paytef).
- Clickable technology filter bar at the top of Experience (`All`, `Jetpack Compose`, `Kotlin Multiplatform`, `Dagger/Hilt & Koin`, `Ktor & AWS`, `Smart POS A920`, `Tech Lead / Analyst`).

### 4.3 Android Engineering Stack Matrix
- Structured cards grouping competencies into:
  1. **Android UI & Multiplatform** (`Kotlin`, `Java`, `Jetpack Compose`, `Kotlin Multiplatform`, `Android SDK`, `Voyager`, `Accessibility / Biometrics`)
  2. **Architecture & Dependency Injection** (`Clean Architecture`, `SOLID`, `MVVM`, `MVI`, `Multi-Module Libraries`, `Dagger Hilt`, `Koin`)
  3. **Networking, Backend & Cloud** (`Ktor Client & Ktor 3 Server`, `Retrofit`, `PostgreSQL`, `Flyway`, `AWS EC2/RDS/S3/SSM`, `Next.js`, `JWT Multi-Tenant Auth`)
  4. **CI/CD, Quality & Tooling** (`GitHub Actions`, `Jenkins`, `Azure DevOps`, `SonarQube`, `ktlint`, `Playwright E2E`, `Gradle`, `Gitflow`)
