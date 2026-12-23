export type Locale = "en" | "es";

export type SectionId =
  | "overview"
  | "experience"
  | "stack"
  | "projects"
  | "education"
  | "contact";

export type ExperienceFilter =
  | "all"
  | "compose"
  | "kmp"
  | "banking-enterprise"
  | "pos-fintech"
  | "lead-analyst"
  | "saas-biotech";

export interface NavItem {
  id: SectionId;
  label: string;
  shortLabel: string;
}

export interface StatHighlight {
  value: string;
  label: string;
  detail: string;
}

export interface ExperienceSubProject {
  name: string;
  roleBadge?: string;
  description: string;
  technologies?: string[];
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  period: string;
  isCurrent?: boolean;
  domainBadge: string;
  summary?: string;
  subProjects?: ExperienceSubProject[];
  bullets?: string[];
  technologies: string[];
  filters: ExperienceFilter[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: "android" | "kotlin" | "cyan" | "amber";
  items: {
    name: string;
    context: string;
  }[];
}

export interface FeaturedCaseStudy {
  id: string;
  category: string;
  title: string;
  organization: string;
  impactBadge: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface EducationEntry {
  institution: string;
  degree: string;
  period: string;
  description: string;
  tag: string;
}

export interface CertificateEntry {
  title: string;
  issuer: string;
}

export interface LanguageEntry {
  language: string;
  level: string;
  proficiencyPercent: number;
  note?: string;
}

export interface InterestEntry {
  name: string;
  detail: string;
  icon: "music" | "mountain";
}

export interface PortfolioContent {
  meta: {
    roleTagline: string;
    cvSubtitle: string;
    availabilityBadge: string;
    heroSummary: string;
    heroArchitectureNote: string;
  };
  nav: NavItem[];
  ui: {
    viewModeLabel: string;
    fullView: string;
    tabView: string;
    tabViewHint: string;
    downloadCv: string;
    contactCta: string;
    exploreExperienceCta: string;
    filterLabel: string;
    filters: Record<ExperienceFilter, string>;
    currentBadge: string;
    technologiesLabel: string;
    softSkillsTitle: string;
    softSkillsSubtitle: string;
    educationTitle: string;
    educationSubtitle: string;
    certificatesTitle: string;
    languagesTitle: string;
    interestsTitle: string;
    contactTitle: string;
    contactSubtitle: string;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    linkedinLabel: string;
    githubLabel: string;
    copyAction: string;
    copiedAction: string;
    openProfile: string;
    downloadPdfCardTitle: string;
    downloadPdfCardDesc: string;
    prevSection: string;
    nextSection: string;
    footerNote: string;
  };
  stats: StatHighlight[];
  experienceSection: {
    title: string;
    subtitle: string;
    entries: ExperienceEntry[];
  };
  stackSection: {
    title: string;
    subtitle: string;
    groups: SkillGroup[];
    softSkills: string[];
  };
  projectsSection: {
    title: string;
    subtitle: string;
    items: FeaturedCaseStudy[];
  };
  education: EducationEntry[];
  certificates: CertificateEntry[];
  languages: LanguageEntry[];
  interests: InterestEntry[];
}

export const PROFILE_CONSTANTS = {
  fullName: "Manuel Lucas Sánchez",
  monogram: "ML",
  email: "manulucas0396@gmail.com",
  phone: "+34 690 986 255",
  phoneHref: "tel:+34690986255",
  cityEN: "Badajoz, Spain",
  cityES: "Badajoz, España",
  linkedinUrl: "https://www.linkedin.com/in/manuellucassanchez-a9343817a",
  linkedinHandle: "linkedin.com/in/manuellucassanchez-a9343817a",
  githubUrl: "https://github.com/manuellucasneogenesis-maker",
  githubHandle: "github.com/manuellucasneogenesis-maker",
  cvPdfPath: "/Manuel_Lucas_Sanchez_CV_EN.pdf",
  portraitPath: "/profile.png",
} as const;

export const PORTFOLIO_DATA: Record<Locale, PortfolioContent> = {
  en: {
    meta: {
      roleTagline: "Senior Android Engineer · Kotlin Multiplatform Architect",
      cvSubtitle: "Android Developer · Biotechnologist",
      availabilityBadge: "Active @ Sngular · Founder @ NeoGenesis Development",
      heroSummary:
        "Android Engineer with 4.5+ years delivering mission-critical mobile applications, multi-module Jetpack Compose libraries, and Kotlin Multiplatform architectures for tier-1 banking, retail, fintech POS terminals, and scientific SaaS.",
      heroArchitectureNote:
        "Kotlin · Jetpack Compose · KMP · MVVM / MVI · Dagger Hilt & Koin · Ktor · SOLID & Clean Code",
    },
    nav: [
      { id: "overview", label: "Overview", shortLabel: "Overview" },
      { id: "experience", label: "Experience", shortLabel: "Experience" },
      { id: "stack", label: "Android & KMP Stack", shortLabel: "Tech Stack" },
      { id: "projects", label: "Key Projects", shortLabel: "Projects" },
      { id: "education", label: "Education & Certs", shortLabel: "Education" },
      { id: "contact", label: "Contact", shortLabel: "Contact" },
    ],
    ui: {
      viewModeLabel: "CV Mode",
      fullView: "Full CV",
      tabView: "Focus Tab",
      tabViewHint:
        "Focus Tab mode active — select any option in the top bar to switch CV sections directly.",
      downloadCv: "Download CV",
      contactCta: "Direct Contact",
      exploreExperienceCta: "Explore Experience",
      filterLabel: "Filter by expertise:",
      filters: {
        all: "All Roles (7)",
        compose: "Jetpack Compose",
        kmp: "Kotlin Multiplatform",
        "banking-enterprise": "Banking & Enterprise",
        "pos-fintech": "Fintech & A920 POS",
        "lead-analyst": "Android Lead / Analyst",
        "saas-biotech": "Full-Stack & Biotech",
      },
      currentBadge: "Current",
      technologiesLabel: "Stack",
      softSkillsTitle: "Engineering & Leadership Competencies",
      softSkillsSubtitle:
        "Core interpersonal and execution capabilities across distributed multidisciplinary teams.",
      educationTitle: "Education & Academic Background",
      educationSubtitle:
        "Dual foundation in Multiplatform Software Engineering, Clinical Bioinformatics, and Biotechnology.",
      certificatesTitle: "Certificates & Specialized Courses",
      languagesTitle: "Languages",
      interestsTitle: "Personal Interests",
      contactTitle: "Direct Contact & Curriculum Vitae",
      contactSubtitle:
        "Reach out directly regarding Senior Android, Jetpack Compose, or Kotlin Multiplatform engineering opportunities.",
      emailLabel: "Email",
      phoneLabel: "Phone",
      locationLabel: "Location",
      linkedinLabel: "LinkedIn",
      githubLabel: "GitHub",
      copyAction: "Copy",
      copiedAction: "Copied",
      openProfile: "Open Profile",
      downloadPdfCardTitle: "Official CV (PDF)",
      downloadPdfCardDesc:
        "Download the complete 2-page English curriculum vitae ready for ATS and engineering review.",
      prevSection: "Previous Section",
      nextSection: "Next Section",
      footerNote:
        "Engineered with Next.js, TypeScript & Tailwind CSS · Source data verified against official CV.",
    },
    stats: [
      {
        value: "4.5+ yrs",
        label: "Android Engineering",
        detail: "Production Kotlin & Java apps since 2021",
      },
      {
        value: "5 Countries",
        label: "Enterprise Banking Scale",
        detail: "BBVA (ES, DE, IT, PE, PT), Santander BE, RCI, CaixaNow",
      },
      {
        value: "8 Devs",
        label: "Technical Leadership",
        detail: "Android Lead & Analyst leading PR reviews & Clean Code",
      },
      {
        value: "KMP + SaaS",
        label: "End-to-End Architecture",
        detail: "Compose Multiplatform, Ktor 3, PostgreSQL & AWS",
      },
    ],
    experienceSection: {
      title: "Professional Experience",
      subtitle:
        "Complete career timeline across enterprise consulting, European banking, smart payment terminals, and multi-tenant scientific SaaS.",
      entries: [
        {
          id: "sngular",
          company: "Sngular",
          role: "Android Developer",
          period: "05/2025 – Present",
          isCurrent: true,
          domainBadge: "Enterprise Retail & International Banking",
          subProjects: [
            {
              name: "Inditex — CHECK App",
              roleBadge: "Android Analyst",
              description:
                "Android Analyst on CHECK, an internal employee access-control application orchestrating multiple corporate services for Inditex staff.",
              technologies: [
                "Kotlin",
                "Jetpack Compose",
                "Dagger Hilt",
                "JIRA",
                "GitHub",
                "GitHub Actions",
              ],
            },
            {
              name: "BBVA — International Group Apps",
              roleBadge: "Android & KMP Developer",
              description:
                "Android Developer across BBVA group banking applications in Spain, Germany, Italy, Peru, and Portugal. Delivered Jetpack Compose modules, MVVM architecture, Koin & Dagger Hilt DI, Ktor/Retrofit networking, and Kotlin Multiplatform plugins.",
              technologies: [
                "Kotlin",
                "Jetpack Compose",
                "Kotlin Multiplatform",
                "Koin",
                "Dagger Hilt",
                "MVVM",
                "Ktor",
                "Retrofit",
                "Bitbucket",
                "Jenkins",
                "SonarQube",
              ],
            },
          ],
          technologies: [
            "Kotlin",
            "Jetpack Compose",
            "Kotlin Multiplatform",
            "Dagger Hilt",
            "Koin",
            "MVVM",
            "Ktor",
            "Retrofit",
            "GitHub Actions",
            "Jenkins",
            "SonarQube",
          ],
          filters: ["compose", "kmp", "banking-enterprise", "lead-analyst"],
        },
        {
          id: "neogenesis",
          company: "NeoGenesis Development",
          role: "Founder & Developer",
          period: "Ongoing (Own project, alongside Sngular)",
          isCurrent: true,
          domainBadge: "Multi-Tenant B2B Scientific SaaS & KMP",
          summary:
            "Multi-tenant B2B SaaS platform for scientific data analysis aimed at public research institutions. Solo end-to-end architecture, security hardening, and deployment.",
          bullets: [
            "Architected a Kotlin (Ktor 3) backend with PostgreSQL and Flyway migrations on AWS (EC2, RDS, S3) behind nginx, featuring SSH-free zero-trust deployments via AWS SSM.",
            "Built a Kotlin Multiplatform client using Compose Multiplatform, Voyager navigation, and MVI alongside a Next.js web platform deployed on Vercel.",
            "Engineered JWT authentication with tenant claims plus per-user and per-institution isolation in epigenomics; audited, discovered, and remediated cross-tenant (IDOR) vulnerabilities.",
            "Shipped production analytical verticals (plant genomics, astrobiology) with interactive D3 visualizations and unified AI gateway, enforced via Gitflow, ktlint pre-commit hooks, Playwright E2E suites, and ADRs.",
          ],
          technologies: [
            "Kotlin",
            "Kotlin Multiplatform",
            "Compose Multiplatform",
            "Voyager",
            "MVI",
            "Ktor 3",
            "PostgreSQL",
            "Flyway",
            "Next.js",
            "AWS (EC2, RDS, S3, SSM)",
            "Vercel",
            "Playwright",
          ],
          filters: ["compose", "kmp", "saas-biotech", "lead-analyst"],
        },
        {
          id: "sandav",
          company: "Sandav",
          role: "Android Developer",
          period: "01/2025 – 04/2025",
          domainBadge: "Transport Mobility & Compose SDK",
          bullets: [
            "Designed and developed a reusable Jetpack Compose UI/feature library inside a modularized multi-module Android architecture for an external transport-sector application.",
            "Implemented clean reactive flows with MVVM, Koin dependency injection, and Ktor HTTP client under Azure DevOps CI workflows.",
          ],
          technologies: [
            "Kotlin",
            "Jetpack Compose",
            "Multi-Module Library",
            "Koin",
            "MVVM",
            "Ktor",
            "Azure DevOps",
            "Confluence",
            "Git",
          ],
          filters: ["compose"],
        },
        {
          id: "paytef",
          company: "Paytef",
          role: "Android Developer",
          period: "05/2023 – 12/2024",
          domainBadge: "Fintech Payment Gateways · A920 Smart Terminals",
          summary:
            "Built mission-critical payment applications from scratch for PAX A920 Android POS terminals using MVVM architecture, Dagger/Hilt DI, Jetpack Compose UI, and strict SOLID & Clean Code principles.",
          subProjects: [
            {
              name: "Hiopos-Connector",
              description:
                "Payment gateway bridging the PAYTEF payment engine directly with the Hiopos hospitality/restaurant platform.",
            },
            {
              name: "Pay-at-Table",
              description:
                "Standalone smart-terminal application integrated with PAYTEF enabling instant table-side customer checkout.",
            },
            {
              name: "CEPSA Payment App",
              description:
                "Enterprise payment solution for the CEPSA energy group integrating PAYTEF checkout and connecting directly to the Cepsa API via AWS.",
            },
            {
              name: "PAYTEF Mobile",
              description:
                "Embedded PAYTEF REST API service deployed directly on client payment terminals; led ongoing maintenance and new feature delivery.",
            },
          ],
          technologies: [
            "Kotlin",
            "Jetpack Compose",
            "Dagger Hilt",
            "MVVM",
            "SOLID & Clean Code",
            "PAX A920 POS",
            "REST APIs",
            "AWS",
            "GitHub",
            "SonarQube",
          ],
          filters: ["compose", "pos-fintech", "banking-enterprise"],
        },
        {
          id: "indra",
          company: "Indra",
          role: "Android Developer",
          period: "03/2023 – 05/2023",
          domainBadge: "International Transport POS Terminals",
          bullets: [
            "Engineered new features, resolved production incidents, and proposed functional UX/operational improvements for transport-sector PAX A920 terminals deployed across Málaga (Spain) and Cairo (Egypt).",
          ],
          technologies: ["Java", "Android SDK", "PAX A920 POS", "Bitbucket", "JIRA", "Git"],
          filters: ["pos-fintech"],
        },
        {
          id: "vass",
          company: "VASS Consultoría",
          role: "Android Developer · Android Lead & Analyst",
          period: "10/2021 – 02/2023",
          domainBadge: "European Digital Banking · Mobility & IoT",
          summary:
            "Delivered native Android applications within the Mobility & IoT division under Agile/Scrum and continuous integration pipelines.",
          subProjects: [
            {
              name: "CaixaNow (MOVETIA, VASS Group)",
              roleBadge: "Android Analyst · 8 Developers",
              description:
                "Coordinated an 8-engineer Android team: enforced Clean Code and SOLID architecture guidelines, led Pull Request code reviews, and delivered production banking features with accessibility tooling.",
            },
            {
              name: "RCI (Renault Bank)",
              roleBadge: "Android Lead",
              description:
                "Led feature delivery and production maintenance incorporating biometric security & accessibility integrations (fingerprint and facial recognition).",
            },
            {
              name: "Santander Belgium",
              roleBadge: "Android Lead",
              description:
                "Owned new feature implementation, accessibility compliance, and production release stability for Santander Belgium's mobile banking app.",
            },
            {
              name: "VassApp (Internal Corporate Platform)",
              roleBadge: "Android Lead",
              description:
                "Designed the technical Android architecture and implemented core modules specified by business analysts.",
            },
          ],
          technologies: [
            "Kotlin",
            "Java",
            "Android SDK",
            "Biometrics (Fingerprint & Face)",
            "Accessibility",
            "SOLID & Clean Code",
            "Gradle",
            "Android Studio",
            "Bitbucket",
            "JIRA",
            "Git",
          ],
          filters: ["banking-enterprise", "lead-analyst"],
        },
        {
          id: "hospital-infanta-cristina",
          company: "Infanta Cristina University Hospital",
          role: "Molecular Cytogenetics Intern & Final Degree Project",
          period: "08/2017 – 09/2018",
          domainBadge: "Clinical Genetics & Molecular Diagnostics",
          bullets: [
            "Performed genetic diagnosis of patients with hematological malignancies using karyotyping, Fluorescence In Situ Hybridization (FISH), and Sanger sequencing.",
            "Managed production and sterile maintenance of clinical cell cultures derived from patient samples.",
          ],
          technologies: [
            "Molecular Cytogenetics",
            "Sanger Sequencing",
            "FISH",
            "Karyotyping",
            "Clinical Cell Culture",
          ],
          filters: ["saas-biotech"],
        },
      ],
    },
    stackSection: {
      title: "Android, KMP & Full-Stack Engineering Matrix",
      subtitle:
        "Production-tested technologies extracted directly from enterprise banking, smart POS, and multi-tenant SaaS systems.",
      groups: [
        {
          id: "android-kmp",
          title: "Android Native & Kotlin Multiplatform",
          subtitle: "Modern declarative UI & cross-platform mobile sharing",
          accent: "android",
          items: [
            { name: "Kotlin & Coroutines/Flow", context: "Primary language across all modern apps" },
            { name: "Jetpack Compose", context: "Inditex, BBVA, Sandav SDK, Paytef, NeoGenesis" },
            { name: "Kotlin Multiplatform (KMP)", context: "BBVA KMP plugins & NeoGenesis Compose client" },
            { name: "Android SDK & Java", context: "Legacy interop, A920 POS hardware & banking apps" },
            { name: "Biometrics & Accessibility", context: "Fingerprint, facial recognition & a11y (RCI, Santander, CaixaNow)" },
            { name: "Voyager Navigation", context: "Multiplatform screen routing & state management" },
          ],
        },
        {
          id: "architecture-di",
          title: "Mobile Architecture & Dependency Injection",
          subtitle: "Scalable multi-module patterns built for large teams",
          accent: "kotlin",
          items: [
            { name: "MVVM & MVI", context: "Unidirectional data flow in Compose & KMP" },
            { name: "SOLID & Clean Code", context: "Enforced across 8-developer PR reviews & greenfield POS apps" },
            { name: "Multi-Module Libraries", context: "Reusable Jetpack Compose SDKs (Sandav, KMP plugins)" },
            { name: "Dagger Hilt", context: "Compile-time DI (Inditex CHECK, BBVA, Paytef)" },
            { name: "Koin", context: "Idiomatic Kotlin/KMP DI (BBVA, Sandav)" },
            { name: "ADRs & Tenant Isolation", context: "Architectural Decision Records & IDOR security auditing" },
          ],
        },
        {
          id: "networking-cloud",
          title: "Networking, Backend & Cloud Infrastructure",
          subtitle: "End-to-end API design, databases, and zero-SSH cloud ops",
          accent: "cyan",
          items: [
            { name: "Ktor (Client & Ktor 3 Server)", context: "Mobile networking & full backend microservices" },
            { name: "Retrofit & Embedded REST", context: "Banking APIs & on-terminal PAYTEF Mobile REST server" },
            { name: "PostgreSQL & Flyway", context: "Multi-tenant relational schemas & versioned migrations" },
            { name: "AWS (EC2, RDS, S3, SSM)", context: "CEPSA cloud integration & SSH-free SaaS deployments" },
            { name: "JWT Multi-Tenant Auth", context: "Per-user & per-institution security claims" },
            { name: "Next.js, D3 & Vercel", context: "Scientific data visualization & web frontends" },
          ],
        },
        {
          id: "cicd-quality",
          title: "CI/CD, Quality Gates & Agile Tooling",
          subtitle: "Automated pipelines, static analysis, and E2E verification",
          accent: "amber",
          items: [
            { name: "GitHub Actions, Jenkins & Azure DevOps", context: "Enterprise CI/CD pipelines" },
            { name: "SonarQube & ktlint", context: "Continuous code quality & pre-commit lint gates" },
            { name: "Playwright E2E", context: "Automated end-to-end regression testing" },
            { name: "Gitflow (Git, GitHub, Bitbucket)", context: "Disciplined branching & PR review workflows" },
            { name: "Gradle Build System", context: "Multi-module builds & convention plugins" },
            { name: "JIRA & Confluence", context: "Agile Scrum estimation, specs & technical docs" },
          ],
        },
      ],
      softSkills: [
        "Curiosity and proactivity in researching and implementing new engineering solutions.",
        "Technical leadership ability — experienced coordinating up to 8 Android developers.",
        "High autonomy in end-to-end task and architectural problem resolution.",
        "Cross-disciplinary problem solving bridging mobile software engineering and biotechnology.",
        "Seamless collaboration across multiple concurrent engineering teams and international stakeholders.",
      ],
    },
    projectsSection: {
      title: "Flagship Engineering Highlights",
      subtitle:
        "Representative architectural challenges solved across international banking, fintech hardware, and scientific computing.",
      items: [
        {
          id: "banking-retail-scale",
          category: "Enterprise Android & KMP",
          title: "Multi-Country Banking & Enterprise Access Platforms",
          organization: "Sngular (BBVA, Inditex) & VASS (CaixaNow, Santander BE, RCI)",
          impactBadge: "5 Countries · 8-Dev Team Coordination",
          summary:
            "Engineered and led production Android modules for high-compliance European and Latin American financial institutions and global retail.",
          highlights: [
            "Implemented Kotlin Multiplatform plugins and Jetpack Compose features across BBVA apps in Spain, Germany, Italy, Peru, and Portugal.",
            "Served as Android Analyst on Inditex CHECK (employee access control) and coordinated 8 Android developers on CaixaNow enforcing Clean Code & SOLID.",
            "Delivered biometric authentication (fingerprint & facial recognition) and accessibility standards for Renault Bank (RCI) and Santander Belgium.",
          ],
          stack: ["Kotlin", "Jetpack Compose", "KMP", "Dagger Hilt", "Koin", "Ktor", "Retrofit", "Biometrics", "SonarQube"],
        },
        {
          id: "neogenesis-platform",
          category: "Founder · KMP + Cloud SaaS",
          title: "NeoGenesis Multi-Tenant Scientific Analytics Platform",
          organization: "NeoGenesis Development",
          impactBadge: "Solo Architecture to Production",
          summary:
            "Full-stack B2B SaaS platform and Kotlin Multiplatform client built for public research institutions analyzing epigenomics, plant genomics, and astrobiology.",
          highlights: [
            "Compose Multiplatform client (Voyager + MVI) paired with a Ktor 3 + PostgreSQL/Flyway backend on AWS (EC2/RDS/S3) deployed without SSH via AWS SSM.",
            "Designed strict JWT tenant-claim isolation and proactively discovered & patched cross-tenant IDOR vulnerabilities.",
            "Production AI gateway and D3 visual analytics backed by ADRs, ktlint hooks, and Playwright E2E tests.",
          ],
          stack: ["Kotlin Multiplatform", "Compose", "MVI", "Ktor 3", "PostgreSQL", "AWS SSM", "Next.js", "Vercel", "Playwright"],
        },
        {
          id: "paytef-a920-suite",
          category: "Fintech & Embedded Android POS",
          title: "PAX A920 Smart Terminal Payment Ecosystem",
          organization: "Paytef & Indra",
          impactBadge: "4 Greenfield Payment Apps",
          summary:
            "End-to-end suite of smart POS payment applications built from scratch with Jetpack Compose, Dagger/Hilt, and MVVM.",
          highlights: [
            "Delivered Hiopos-connector (restaurant gateway), Pay-at-table, and PAYTEF Mobile (on-terminal REST API server).",
            "Built the CEPSA payment application integrating PAYTEF checkout with Cepsa cloud services over AWS.",
            "Extended A920 transport ticketing/payment terminals deployed internationally in Málaga and Cairo.",
          ],
          stack: ["Kotlin", "Jetpack Compose", "Dagger Hilt", "MVVM", "PAX A920", "REST API", "AWS", "SOLID"],
        },
      ],
    },
    education: [
      {
        institution: "Everis School",
        degree: "Higher Vocational Diploma (FP) in Multiplatform Application Development",
        period: "2019 – 2021",
        tag: "Software Engineering",
        description:
          "Software development and network, systems, and database administration. Native Android development with Java/Kotlin (Android Studio), desktop (Eclipse), and web (JSP) applications.",
      },
      {
        institution: "ADEIT — University of Valencia",
        degree: "Postgraduate Diploma in Clinical Bioinformatics",
        period: "2018 – 2019",
        tag: "Bioinformatics",
        description:
          "Specialized computational analysis of genetic and clinical genomic data: pipelines, techniques, and diagnostic procedures.",
      },
      {
        institution: "University of Extremadura",
        degree: "Bachelor's Degree in Biotechnology",
        period: "2014 – 2018",
        tag: "Biotechnology",
        description:
          "Instrumental techniques for biological and inorganic sample analysis, biomedical framework, and large-scale scientific data analysis across specialized software.",
      },
    ],
    certificates: [
      {
        title: "English B2/C1 Proficiency (Certified B2)",
        issuer: "Trinity College London",
      },
      {
        title: "Using TypeScript with React",
        issuer: "Udemy Certificate",
      },
      {
        title: "React Native from 0",
        issuer: "Udemy Certificate",
      },
    ],
    languages: [
      {
        language: "Spanish",
        level: "Native",
        proficiencyPercent: 100,
        note: "Mother tongue",
      },
      {
        language: "English",
        level: "B2 / C1",
        proficiencyPercent: 82,
        note: "B2 Certificate — Trinity College London · Daily international team usage",
      },
    ],
    interests: [
      {
        name: "Music",
        detail: "Self-taught musician",
        icon: "music",
      },
      {
        name: "Climbing",
        detail: "Amateur sport & indoor climbing",
        icon: "mountain",
      },
    ],
  },
  es: {
    meta: {
      roleTagline: "Senior Android Engineer · Arquitecto Kotlin Multiplatform",
      cvSubtitle: "Desarrollador Android · Biotecnólogo",
      availabilityBadge: "Activo en Sngular · Fundador en NeoGenesis Development",
      heroSummary:
        "Ingeniero Android con más de 4,5 años desarrollando aplicaciones móviles críticas, librerías multimódulo en Jetpack Compose y arquitecturas Kotlin Multiplatform para banca internacional, retail, terminales POS fintech y SaaS científico.",
      heroArchitectureNote:
        "Kotlin · Jetpack Compose · KMP · MVVM / MVI · Dagger Hilt & Koin · Ktor · SOLID & Clean Code",
    },
    nav: [
      { id: "overview", label: "Resumen", shortLabel: "Resumen" },
      { id: "experience", label: "Experiencia", shortLabel: "Experiencia" },
      { id: "stack", label: "Stack Android & KMP", shortLabel: "Stack" },
      { id: "projects", label: "Proyectos Clave", shortLabel: "Proyectos" },
      { id: "education", label: "Formación y Certs", shortLabel: "Formación" },
      { id: "contact", label: "Contacto", shortLabel: "Contacto" },
    ],
    ui: {
      viewModeLabel: "Vista CV",
      fullView: "CV Completo",
      tabView: "Modo Pestaña",
      tabViewHint:
        "Modo Pestaña activo — selecciona cualquier opción en la barra superior para cambiar directamente de sección del CV.",
      downloadCv: "Descargar CV",
      contactCta: "Contacto Directo",
      exploreExperienceCta: "Ver Experiencia",
      filterLabel: "Filtrar por especialidad:",
      filters: {
        all: "Todos (7)",
        compose: "Jetpack Compose",
        kmp: "Kotlin Multiplatform",
        "banking-enterprise": "Banca y Enterprise",
        "pos-fintech": "Fintech y POS A920",
        "lead-analyst": "Android Lead / Analista",
        "saas-biotech": "Full-Stack y Biotech",
      },
      currentBadge: "Actual",
      technologiesLabel: "Tecnologías",
      softSkillsTitle: "Competencias de Ingeniería y Liderazgo",
      softSkillsSubtitle:
        "Habilidades clave de ejecución técnica, liderazgo y colaboración en equipos multidisciplinares.",
      educationTitle: "Formación Académica",
      educationSubtitle:
        "Doble base técnica en Desarrollo de Aplicaciones Multiplataforma, Bioinformática Clínica y Biotecnología.",
      certificatesTitle: "Certificados y Cursos Especializados",
      languagesTitle: "Idiomas",
      interestsTitle: "Intereses Personales",
      contactTitle: "Contacto Directo y Currículum Vitae",
      contactSubtitle:
        "Disponible para conversar sobre retos de Ingeniería Senior Android, Jetpack Compose o Kotlin Multiplatform.",
      emailLabel: "Correo electrónico",
      phoneLabel: "Teléfono",
      locationLabel: "Ubicación",
      linkedinLabel: "LinkedIn",
      githubLabel: "GitHub",
      copyAction: "Copiar",
      copiedAction: "Copiado",
      openProfile: "Abrir Perfil",
      downloadPdfCardTitle: "CV Oficial (PDF)",
      downloadPdfCardDesc:
        "Descarga el currículum completo de 2 páginas en inglés listo para revisión técnica y ATS.",
      prevSection: "Sección Anterior",
      nextSection: "Siguiente Sección",
      footerNote:
        "Desarrollado con Next.js, TypeScript y Tailwind CSS · Datos verificados con el CV oficial.",
    },
    stats: [
      {
        value: "4,5+ años",
        label: "Ingeniería Android",
        detail: "Apps en producción con Kotlin y Java desde 2021",
      },
      {
        value: "5 Países",
        label: "Escala Bancaria Europea/LatAm",
        detail: "BBVA (ES, DE, IT, PE, PT), Santander BE, RCI, CaixaNow",
      },
      {
        value: "8 Devs",
        label: "Liderazgo Técnico",
        detail: "Android Lead y Analista liderando PR reviews y Clean Code",
      },
      {
        value: "KMP + SaaS",
        label: "Arquitectura End-to-End",
        detail: "Compose Multiplatform, Ktor 3, PostgreSQL y AWS",
      },
    ],
    experienceSection: {
      title: "Experiencia Profesional",
      subtitle:
        "Trayectoria completa en consultoría tecnológica, banca internacional, medios de pago en terminales inteligentes y SaaS científico multi-tenant.",
      entries: [
        {
          id: "sngular",
          company: "Sngular",
          role: "Android Developer",
          period: "05/2025 – Actualidad",
          isCurrent: true,
          domainBadge: "Retail Corporativo y Banca Internacional",
          subProjects: [
            {
              name: "Inditex — App CHECK",
              roleBadge: "Android Analyst",
              description:
                "Analista Android en CHECK, aplicación corporativa de control de accesos a múltiples servicios internos para empleados del grupo Inditex.",
              technologies: [
                "Kotlin",
                "Jetpack Compose",
                "Dagger Hilt",
                "JIRA",
                "GitHub",
                "GitHub Actions",
              ],
            },
            {
              name: "BBVA — Apps del Grupo Internacional",
              roleBadge: "Android & KMP Developer",
              description:
                "Desarrollador Android en las aplicaciones bancarias del grupo BBVA para España, Alemania, Italia, Perú y Portugal. Desarrollo con Jetpack Compose, Koin, Dagger Hilt, MVVM, Ktor, Retrofit e implementación de plugins con Kotlin Multiplatform.",
              technologies: [
                "Kotlin",
                "Jetpack Compose",
                "Kotlin Multiplatform",
                "Koin",
                "Dagger Hilt",
                "MVVM",
                "Ktor",
                "Retrofit",
                "Bitbucket",
                "Jenkins",
                "SonarQube",
              ],
            },
          ],
          technologies: [
            "Kotlin",
            "Jetpack Compose",
            "Kotlin Multiplatform",
            "Dagger Hilt",
            "Koin",
            "MVVM",
            "Ktor",
            "Retrofit",
            "GitHub Actions",
            "Jenkins",
            "SonarQube",
          ],
          filters: ["compose", "kmp", "banking-enterprise", "lead-analyst"],
        },
        {
          id: "neogenesis",
          company: "NeoGenesis Development",
          role: "Founder & Developer",
          period: "En curso (Proyecto propio junto a Sngular)",
          isCurrent: true,
          domainBadge: "SaaS B2B Científico Multi-Tenant y KMP",
          summary:
            "Plataforma SaaS B2B multi-tenant para análisis de datos científicos orientada a instituciones públicas de investigación. Diseño y desarrollo integral en solitario, desde la arquitectura hasta el despliegue.",
          bullets: [
            "Backend en Kotlin (Ktor 3) con PostgreSQL y Flyway desplegado en AWS (EC2, RDS, S3) tras nginx, con despliegues sin SSH mediante AWS SSM.",
            "Frontend web en Next.js (Vercel) y cliente Kotlin Multiplatform con Compose, Voyager y arquitectura MVI.",
            "Autenticación JWT con claim de tenant y aislamiento por usuario e institución en epigenómica; detección y corrección proactiva de vulnerabilidades cross-tenant (IDOR).",
            "Verticales analíticas en producción (genómica vegetal, astrobiología) con visualización D3 e IA tras pasarela única. Gitflow, hooks pre-commit con ktlint, tests E2E en Playwright y ADRs.",
          ],
          technologies: [
            "Kotlin",
            "Kotlin Multiplatform",
            "Compose Multiplatform",
            "Voyager",
            "MVI",
            "Ktor 3",
            "PostgreSQL",
            "Flyway",
            "Next.js",
            "AWS (EC2, RDS, S3, SSM)",
            "Vercel",
            "Playwright",
          ],
          filters: ["compose", "kmp", "saas-biotech", "lead-analyst"],
        },
        {
          id: "sandav",
          company: "Sandav",
          role: "Android Developer",
          period: "01/2025 – 04/2025",
          domainBadge: "Movilidad / Transporte y Librería Compose",
          bullets: [
            "Proyecto del sector transporte: desarrollo de una librería en Jetpack Compose integrada en una aplicación multimódulo para una app externa de movilidad.",
            "Implementación con Jetpack Compose, inyección de dependencias con Koin, arquitectura MVVM y cliente Ktor bajo Azure DevOps.",
          ],
          technologies: [
            "Kotlin",
            "Jetpack Compose",
            "Librería Multimódulo",
            "Koin",
            "MVVM",
            "Ktor",
            "Azure DevOps",
            "Confluence",
            "Git",
          ],
          filters: ["compose"],
        },
        {
          id: "paytef",
          company: "Paytef",
          role: "Android Developer",
          period: "05/2023 – 12/2024",
          domainBadge: "Pasarelas de Pago Fintech · Terminales A920",
          summary:
            "Proyectos de medios de pago para terminales inteligentes A920 creados desde cero con arquitectura MVVM, Dagger/Hilt, capa UI en Jetpack Compose y principios SOLID y Clean Code.",
          subProjects: [
            {
              name: "Hiopos-Connector",
              description:
                "Pasarela de pago que conecta el servicio de pagos PAYTEF con la aplicación de restauración Hiopos.",
            },
            {
              name: "Pay-at-Table",
              description:
                "Aplicación conectada a PAYTEF que permite el cobro directo en mesa a los clientes.",
            },
            {
              name: "Aplicación CEPSA",
              description:
                "Aplicación para el grupo CEPSA incorporando PAYTEF como método de pago, destacando la integración con la API de Cepsa a través de AWS.",
            },
            {
              name: "PAYTEF Mobile",
              description:
                "API REST de PAYTEF instalada directamente en los terminales de cliente; mantenimiento evolutivo e implementación de nuevas funcionalidades.",
            },
          ],
          technologies: [
            "Kotlin",
            "Jetpack Compose",
            "Dagger Hilt",
            "MVVM",
            "SOLID & Clean Code",
            "PAX A920 POS",
            "REST APIs",
            "AWS",
            "GitHub",
            "SonarQube",
          ],
          filters: ["compose", "pos-fintech", "banking-enterprise"],
        },
        {
          id: "indra",
          company: "Indra",
          role: "Android Developer",
          period: "03/2023 – 05/2023",
          domainBadge: "Terminales POS de Transporte Internacional",
          bullets: [
            "Proyecto del sector transporte para terminales A920 desplegados en Málaga y El Cairo: implementación de nuevas funcionalidades, resolución de incidencias y propuestas de mejora funcional.",
          ],
          technologies: ["Java", "Android SDK", "PAX A920 POS", "Bitbucket", "JIRA", "Git"],
          filters: ["pos-fintech"],
        },
        {
          id: "vass",
          company: "VASS Consultoría",
          role: "Android Developer · Android Lead & Analyst",
          period: "10/2021 – 02/2023",
          domainBadge: "Banca Digital Europea · Mobility & IoT",
          summary:
            "División de Mobility & IoT en múltiples proyectos bancarios y corporativos bajo metodologías ágiles (JIRA e integración continua).",
          subProjects: [
            {
              name: "CaixaNow (MOVETIA, grupo VASS)",
              roleBadge: "Android Analyst · 8 Desarrolladores",
              description:
                "Coordinación de un equipo de 8 desarrolladores Android: revisiones de código y buenas prácticas (Clean Code, SOLID), revisión de Pull Requests e implementación de nuevas funcionalidades.",
            },
            {
              name: "RCI (Renault Bank)",
              roleBadge: "Android Lead",
              description:
                "Liderazgo en nuevas funcionalidades y mantenimiento en producción integrando herramientas de accesibilidad y biometría (huella dactilar y reconocimiento facial).",
            },
            {
              name: "Santander Bélgica",
              roleBadge: "Android Lead",
              description:
                "Nuevas funcionalidades, herramientas de accesibilidad y mantenimiento evolutivo de versiones en producción.",
            },
            {
              name: "VassApp (Proyecto Interno)",
              roleBadge: "Android Lead",
              description:
                "Diseño de la solución técnica e implementación de las funcionalidades definidas por el equipo de análisis.",
            },
          ],
          technologies: [
            "Kotlin",
            "Java",
            "Android SDK",
            "Biometría (Huella y Facial)",
            "Accesibilidad",
            "SOLID & Clean Code",
            "Gradle",
            "Android Studio",
            "Bitbucket",
            "JIRA",
            "Git",
          ],
          filters: ["banking-enterprise", "lead-analyst"],
        },
        {
          id: "hospital-infanta-cristina",
          company: "Hospital Universitario Infanta Cristina",
          role: "Prácticas y Trabajo Fin de Grado · Citogenética Molecular",
          period: "08/2017 – 09/2018",
          domainBadge: "Genética Clínica y Diagnóstico Molecular",
          bullets: [
            "Diagnóstico genético de pacientes con neoplasias hematológicas mediante cariotipado, hibridación fluorescente in situ (FISH) y secuenciación Sanger.",
            "Producción y mantenimiento de cultivos celulares a partir de muestras clínicas de pacientes.",
          ],
          technologies: [
            "Citogenética Molecular",
            "Secuenciación Sanger",
            "FISH",
            "Cariotipado",
            "Cultivo Celular Clínico",
          ],
          filters: ["saas-biotech"],
        },
      ],
    },
    stackSection: {
      title: "Matriz Tecnológica Android, KMP y Cloud",
      subtitle:
        "Tecnologías validadas en producción en banca internacional, terminales de pago y plataformas SaaS multi-tenant.",
      groups: [
        {
          id: "android-kmp",
          title: "Android Nativo y Kotlin Multiplatform",
          subtitle: "UI declarativa moderna y código compartido multiplataforma",
          accent: "android",
          items: [
            { name: "Kotlin y Coroutines/Flow", context: "Lenguaje principal en todos los proyectos modernos" },
            { name: "Jetpack Compose", context: "Inditex, BBVA, SDK Sandav, Paytef, NeoGenesis" },
            { name: "Kotlin Multiplatform (KMP)", context: "Plugins KMP en BBVA y cliente Compose en NeoGenesis" },
            { name: "Android SDK y Java", context: "Interoperabilidad, hardware POS A920 y banca" },
            { name: "Biometría y Accesibilidad", context: "Huella, reconocimiento facial y a11y (RCI, Santander, CaixaNow)" },
            { name: "Voyager Navigation", context: "Navegación multiplataforma y gestión de estado" },
          ],
        },
        {
          id: "architecture-di",
          title: "Arquitectura Móvil e Inyección de Dependencias",
          subtitle: "Patrones multimódulo escalables para equipos grandes",
          accent: "kotlin",
          items: [
            { name: "MVVM y MVI", context: "Flujo de datos unidireccional en Compose y KMP" },
            { name: "SOLID y Clean Code", context: "Estándar aplicado liderando revisiones de código de 8 devs" },
            { name: "Librerías Multimódulo", context: "SDKs reutilizables en Jetpack Compose (Sandav, plugins KMP)" },
            { name: "Dagger Hilt", context: "Inyección en tiempo de compilación (Inditex, BBVA, Paytef)" },
            { name: "Koin", context: "DI idiomático para Kotlin y KMP (BBVA, Sandav)" },
            { name: "ADRs y Aislamiento Multi-Tenant", context: "Decisiones de arquitectura y auditoría de seguridad IDOR" },
          ],
        },
        {
          id: "networking-cloud",
          title: "Networking, Backend e Infraestructura Cloud",
          subtitle: "Diseño de APIs, bases de datos y despliegue cloud sin SSH",
          accent: "cyan",
          items: [
            { name: "Ktor (Cliente y Servidor Ktor 3)", context: "Networking móvil y microservicios backend" },
            { name: "Retrofit y REST Embebido", context: "APIs bancarias y servidor REST local en terminal PAYTEF" },
            { name: "PostgreSQL y Flyway", context: "Esquemas relacionales multi-tenant y migraciones" },
            { name: "AWS (EC2, RDS, S3, SSM)", context: "Integración cloud CEPSA y despliegues sin SSH" },
            { name: "Autenticación JWT Multi-Tenant", context: "Aislamiento por usuario e institución" },
            { name: "Next.js, D3 y Vercel", context: "Visualización científica y frontends web" },
          ],
        },
        {
          id: "cicd-quality",
          title: "CI/CD, Calidad de Código y Metodologías",
          subtitle: "Pipelines automatizados, análisis estático y tests E2E",
          accent: "amber",
          items: [
            { name: "GitHub Actions, Jenkins y Azure DevOps", context: "Integración y entrega continua enterprise" },
            { name: "SonarQube y ktlint", context: "Calidad continua y validación pre-commit" },
            { name: "Playwright E2E", context: "Tests automatizados de extremo a extremo" },
            { name: "Gitflow (Git, GitHub, Bitbucket)", context: "Disciplina de ramas y revisión de Pull Requests" },
            { name: "Gradle Build System", context: "Proyectos multimódulo y plugins de convención" },
            { name: "JIRA y Confluence", context: "Gestión Agile/Scrum y documentación técnica" },
          ],
        },
      ],
      softSkills: [
        "Curiosidad y proactividad en la búsqueda e implementación de nuevas soluciones técnicas.",
        "Capacidad de liderazgo técnico — experiencia coordinando equipos de hasta 8 desarrolladores Android.",
        "Alta autonomía en la resolución de tareas y problemas de arquitectura.",
        "Resolución de problemas multidisciplinares combinando ingeniería móvil y biotecnología.",
        "Capacidad demostrada para trabajar simultáneamente con varios equipos internacionales.",
      ],
    },
    projectsSection: {
      title: "Proyectos e Hitos de Ingeniería",
      subtitle:
        "Casos representativos resueltos en banca internacional, hardware fintech de pagos y computación científica.",
      items: [
        {
          id: "banking-retail-scale",
          category: "Android Enterprise y KMP",
          title: "Plataformas Bancarias Multi-País y Control de Accesos",
          organization: "Sngular (BBVA, Inditex) y VASS (CaixaNow, Santander BE, RCI)",
          impactBadge: "5 Países · Equipo de 8 Devs",
          summary:
            "Desarrollo y liderazgo técnico en aplicaciones Android de alta criticidad para entidades financieras europeas/latinoamericanas y retail global.",
          highlights: [
            "Implementación de plugins Kotlin Multiplatform y módulos Jetpack Compose en apps del grupo BBVA (España, Alemania, Italia, Perú y Portugal).",
            "Analista Android en Inditex CHECK y coordinador de 8 desarrolladores Android en CaixaNow aplicando Clean Code y SOLID.",
            "Integración de biometría (huella dactilar y reconocimiento facial) y accesibilidad en Renault Bank (RCI) y Santander Bélgica.",
          ],
          stack: ["Kotlin", "Jetpack Compose", "KMP", "Dagger Hilt", "Koin", "Ktor", "Retrofit", "Biometría", "SonarQube"],
        },
        {
          id: "neogenesis-platform",
          category: "Fundador · KMP + Cloud SaaS",
          title: "Plataforma Científica Multi-Tenant NeoGenesis",
          organization: "NeoGenesis Development",
          impactBadge: "Arquitectura Integral en Producción",
          summary:
            "Plataforma SaaS B2B y cliente Kotlin Multiplatform diseñada para centros públicos de investigación en epigenómica, genómica vegetal y astrobiología.",
          highlights: [
            "Cliente Compose Multiplatform (Voyager + MVI) conectado a backend Ktor 3 + PostgreSQL/Flyway en AWS (EC2/RDS/S3) con despliegues vía AWS SSM.",
            "Aislamiento estricto JWT por tenant/institución con auditoría y resolución de vulnerabilidades IDOR cross-tenant.",
            "Visualización científica en D3 y pasarela unificada de IA respaldadas por ADRs, ktlint y tests E2E con Playwright.",
          ],
          stack: ["Kotlin Multiplatform", "Compose", "MVI", "Ktor 3", "PostgreSQL", "AWS SSM", "Next.js", "Vercel", "Playwright"],
        },
        {
          id: "paytef-a920-suite",
          category: "Fintech y Android POS Embebido",
          title: "Ecosistema de Medios de Pago para Terminales PAX A920",
          organization: "Paytef e Indra",
          impactBadge: "4 Apps de Pago desde Cero",
          summary:
            "Suite completa de aplicaciones de pago para terminales inteligentes creada desde cero con Jetpack Compose, Dagger/Hilt y MVVM.",
          highlights: [
            "Desarrollo de Hiopos-connector (pasarela hostelería), Pay-at-table y PAYTEF Mobile (API REST instalada en el propio terminal).",
            "Aplicación de pago para el grupo CEPSA conectada a la API corporativa de Cepsa mediante AWS.",
            "Evolución de terminales A920 del sector transporte operativos en Málaga y El Cairo.",
          ],
          stack: ["Kotlin", "Jetpack Compose", "Dagger Hilt", "MVVM", "PAX A920", "REST API", "AWS", "SOLID"],
        },
      ],
    },
    education: [
      {
        institution: "Everis School",
        degree: "CFGS (FP) en Desarrollo de Aplicaciones Multiplataforma",
        period: "2019 – 2021",
        tag: "Ingeniería de Software",
        description:
          "Desarrollo de software y administración de redes, sistemas y bases de datos. Desarrollo nativo Android con Java/Kotlin (Android Studio), escritorio (Eclipse) y web (JSP).",
      },
      {
        institution: "ADEIT — Universitat de València",
        degree: "Diploma en Bioinformática Clínica",
        period: "2018 – 2019",
        tag: "Bioinformática",
        description:
          "Análisis computacional de datos genéticos y genómica clínica: técnicas, flujos de trabajo y procedimientos diagnósticos.",
      },
      {
        institution: "Universidad de Extremadura",
        degree: "Grado en Biotecnología",
        period: "2014 – 2018",
        tag: "Biotecnología",
        description:
          "Técnicas instrumentales para el análisis de muestras biológicas e inorgánicas, marco teórico biomédico y análisis masivo de información con software especializado.",
      },
    ],
    certificates: [
      {
        title: "Inglés B2/C1 (Certificado oficial B2)",
        issuer: "Trinity College London",
      },
      {
        title: "Using TypeScript with React",
        issuer: "Certificado Udemy",
      },
      {
        title: "React Native from 0",
        issuer: "Certificado Udemy",
      },
    ],
    languages: [
      {
        language: "Español",
        level: "Nativo",
        proficiencyPercent: 100,
        note: "Lengua materna",
      },
      {
        language: "Inglés",
        level: "B2 / C1",
        proficiencyPercent: 82,
        note: "Certificado B2 — Trinity College London · Uso diario en proyectos internacionales",
      },
    ],
    interests: [
      {
        name: "Música",
        detail: "Aprendizaje autodidacta",
        icon: "music",
      },
      {
        name: "Escalada",
        detail: "Práctica amateur",
        icon: "mountain",
      },
    ],
  },
};
