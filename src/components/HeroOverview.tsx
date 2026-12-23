"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import {
  Locale,
  PROFILE_CONSTANTS,
  PortfolioContent,
  SectionId,
} from "@/data/cv";

interface HeroOverviewProps {
  content: PortfolioContent;
  locale: Locale;
  onNavigate: (section: SectionId) => void;
}

export function HeroOverview({
  content,
  locale,
  onNavigate,
}: HeroOverviewProps) {
  const city =
    locale === "es" ? PROFILE_CONSTANTS.cityES : PROFILE_CONSTANTS.cityEN;

  return (
    <section id="overview" className="pt-6 pb-12 sm:pt-10 sm:pb-16">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left Column: Core Android Engineer Positioning */}
        <div className="lg:col-span-7">
          {/* Status / Active Roles Pill */}
          <div
            style={{
              backgroundColor: "var(--accent-android-soft)",
              borderColor: "var(--border-strong)",
              color: "var(--accent-android)",
            }}
            className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono-tech text-xs font-medium"
          >
            <span className="relative flex h-2 w-2">
              <span
                style={{ backgroundColor: "var(--accent-android)" }}
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
              />
              <span
                style={{ backgroundColor: "var(--accent-android)" }}
                className="relative inline-flex h-2 w-2 rounded-full"
              />
            </span>
            <span>{content.meta.availabilityBadge}</span>
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
            {PROFILE_CONSTANTS.fullName}
          </h1>

          <p
            style={{ color: "var(--accent-android)" }}
            className="mt-3 text-lg font-bold tracking-tight sm:text-xl"
          >
            {content.meta.roleTagline}
          </p>

          <p
            style={{ color: "var(--text-muted)" }}
            className="mt-1 font-mono-tech text-xs uppercase tracking-wider"
          >
            {content.meta.cvSubtitle}
          </p>

          <p
            style={{ color: "var(--text-secondary)" }}
            className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg"
          >
            {content.meta.heroSummary}
          </p>

          {/* Technical Architecture Signature Strip */}
          <div
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
            }}
            className="mt-6 flex items-start gap-3 rounded-2xl border p-3.5"
          >
            <Terminal
              style={{ color: "var(--accent-kotlin)" }}
              className="mt-0.5 h-4 w-4 shrink-0"
            />
            <p
              style={{ color: "var(--text-primary)" }}
              className="font-mono-tech text-xs leading-relaxed"
            >
              {content.meta.heroArchitectureNote}
            </p>
          </div>

          {/* Primary Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate("experience")}
              style={{
                backgroundColor: "var(--accent-android)",
                color: "#04130b",
              }}
              className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold shadow-sm transition-transform hover:scale-[1.02]"
            >
              <span>{content.ui.exploreExperienceCta}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate("contact")}
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
              className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-colors hover:border-[var(--border-strong)]"
            >
              <Mail className="h-4 w-4" />
              <span>{content.ui.contactCta}</span>
            </button>

            <a
              href={PROFILE_CONSTANTS.cvPdfPath}
              download="Manuel_Lucas_Sanchez_Android_Engineer_CV.pdf"
              style={{
                backgroundColor: "var(--accent-kotlin-soft)",
                borderColor: "rgba(139, 92, 246, 0.35)",
                color: "var(--accent-kotlin)",
              }}
              className="inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-transform hover:scale-[1.02]"
            >
              <Download className="h-4 w-4" />
              <span>{content.ui.downloadCv} (PDF)</span>
            </a>
          </div>

          {/* Quick Verified Contact Bar */}
          <div
            style={{ color: "var(--text-secondary)" }}
            className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin
                style={{ color: "var(--accent-android)" }}
                className="h-3.5 w-3.5"
              />
              {city}
            </span>
            <a
              href={`mailto:${PROFILE_CONSTANTS.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:underline"
            >
              <Mail
                style={{ color: "var(--accent-cyan)" }}
                className="h-3.5 w-3.5"
              />
              {PROFILE_CONSTANTS.email}
            </a>
            <a
              href={PROFILE_CONSTANTS.phoneHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:underline"
            >
              <Phone
                style={{ color: "var(--accent-kotlin)" }}
                className="h-3.5 w-3.5"
              />
              {PROFILE_CONSTANTS.phone}
            </a>
            <a
              href={PROFILE_CONSTANTS.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:underline"
            >
              <LinkedInIcon
                style={{ color: "var(--accent-cyan)" }}
                className="h-3.5 w-3.5"
              />
              LinkedIn
            </a>
            <a
              href={PROFILE_CONSTANTS.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:underline"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          </div>
        </div>

        {/* Right Column: Official Portrait + Android Engineering Spec Card */}
        <div className="lg:col-span-5">
          <div className="surface-card relative mx-auto max-w-md overflow-hidden rounded-3xl p-6">
            {/* Decorative Kotlin/Android Top Accent */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-1.5"
              style={{
                background:
                  "linear-gradient(90deg, var(--accent-android) 0%, var(--accent-kotlin) 55%, var(--accent-cyan) 100%)",
              }}
            />

            <div className="flex flex-col items-center text-center sm:flex-row sm:text-left lg:flex-col lg:text-center">
              <div
                className="relative h-36 w-36 shrink-0 overflow-hidden rounded-full p-1"
                style={{
                  background:
                    "linear-gradient(135deg, var(--accent-android), var(--accent-kotlin))",
                }}
              >
                <div className="relative h-full w-full overflow-hidden rounded-full bg-slate-900">
                  <Image
                    src={PROFILE_CONSTANTS.portraitPath}
                    alt={PROFILE_CONSTANTS.fullName}
                    fill
                    sizes="144px"
                    priority
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="mt-4 sm:mt-0 sm:ml-5 lg:mt-4 lg:ml-0">
                <span
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    color: "var(--accent-android)",
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono-tech text-[11px] font-semibold"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  SOLID · Clean Architecture · KMP
                </span>
                <h2 className="mt-2.5 text-lg font-bold">
                  {PROFILE_CONSTANTS.fullName}
                </h2>
                <p
                  style={{ color: "var(--text-secondary)" }}
                  className="mt-1 text-xs leading-relaxed"
                >
                  {locale === "es"
                    ? "Ingeniería Android nativa, Jetpack Compose, Kotlin Multiplatform y liderazgo técnico en entornos bancarios y científicos."
                    : "Native Android engineering, Jetpack Compose, Kotlin Multiplatform, and technical leadership across banking & scientific platforms."}
                </p>
              </div>
            </div>

            {/* Mini Android Studio / Kotlin Build Spec */}
            <div
              style={{
                backgroundColor: "var(--bg-surface-alt)",
                borderColor: "var(--border-subtle)",
              }}
              className="mt-6 rounded-2xl border p-4 font-mono-tech text-xs"
            >
              <div
                style={{ color: "var(--text-muted)" }}
                className="mb-2 flex items-center justify-between text-[11px]"
              >
                <span>androidEngineer.kts</span>
                <span style={{ color: "var(--accent-android)" }}>● READY</span>
              </div>
              <div className="space-y-1.5 leading-relaxed">
                <div>
                  <span style={{ color: "var(--accent-kotlin)" }}>val</span>{" "}
                  <span>uiLayer</span> ={" "}
                  <span style={{ color: "var(--accent-android)" }}>
                    &quot;Jetpack Compose + KMP&quot;
                  </span>
                </div>
                <div>
                  <span style={{ color: "var(--accent-kotlin)" }}>val</span>{" "}
                  <span>architecture</span> ={" "}
                  <span style={{ color: "var(--accent-cyan)" }}>
                    listOf(&quot;MVVM&quot;, &quot;MVI&quot;, &quot;Clean&quot;)
                  </span>
                </div>
                <div>
                  <span style={{ color: "var(--accent-kotlin)" }}>val</span>{" "}
                  <span>diAndNet</span> ={" "}
                  <span style={{ color: "var(--accent-amber)" }}>
                    &quot;Hilt · Koin · Ktor · Retrofit&quot;
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Key Metrics Grid */}
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {content.stats.map((stat) => (
          <div
            key={stat.label}
            className="surface-card surface-card-hover rounded-2xl p-5"
          >
            <p
              style={{ color: "var(--accent-android)" }}
              className="font-mono-tech text-2xl font-extrabold tracking-tight"
            >
              {stat.value}
            </p>
            <p className="mt-1 text-sm font-bold">{stat.label}</p>
            <p
              style={{ color: "var(--text-secondary)" }}
              className="mt-1 text-xs leading-relaxed"
            >
              {stat.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
