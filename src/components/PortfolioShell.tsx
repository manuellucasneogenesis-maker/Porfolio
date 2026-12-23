"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import {
  Locale,
  PORTFOLIO_DATA,
  PROFILE_CONSTANTS,
  SectionId,
} from "@/data/cv";
import { TopNavBar, ViewMode } from "@/components/TopNavBar";
import { HeroOverview } from "@/components/HeroOverview";
import { ExperienceSection } from "@/components/ExperienceSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { EducationSection } from "@/components/EducationSection";
import { ContactSection } from "@/components/ContactSection";

const SECTION_SEQUENCE: SectionId[] = [
  "overview",
  "experience",
  "stack",
  "projects",
  "education",
  "contact",
];

export function PortfolioShell() {
  const [locale, setLocale] = useState<Locale>("en");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [viewMode, setViewMode] = useState<ViewMode>("all");
  const [activeSection, setActiveSection] = useState<SectionId>("overview");

  const content = PORTFOLIO_DATA[locale];

  // Sync HTML theme & lang attributes cleanly
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Scroll-spy for Full CV mode so the Top Bar always reflects the visible section
  useEffect(() => {
    if (viewMode !== "all") return;

    const elements = SECTION_SEQUENCE.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id as SectionId;
          if (SECTION_SEQUENCE.includes(id)) {
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [viewMode, locale]);

  const handleSelectSection = useCallback(
    (id: SectionId) => {
      setActiveSection(id);
      if (viewMode === "all") {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [viewMode]
  );

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const currentIdx = SECTION_SEQUENCE.indexOf(activeSection);
  const prevSectionId =
    currentIdx > 0 ? SECTION_SEQUENCE[currentIdx - 1] : null;
  const nextSectionId =
    currentIdx < SECTION_SEQUENCE.length - 1
      ? SECTION_SEQUENCE[currentIdx + 1]
      : null;

  const showSection = (id: SectionId) =>
    viewMode === "all" || activeSection === id;

  return (
    <div className="flex min-h-screen flex-col">
      <TopNavBar
        navItems={content.nav}
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
        locale={locale}
        onChangeLocale={setLocale}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        ui={content.ui}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 lg:px-8">
        {/* Focus Tab Mode Banner */}
        {viewMode === "focused" && (
          <div
            style={{
              backgroundColor: "var(--accent-kotlin-soft)",
              borderColor: "rgba(139, 92, 246, 0.3)",
              color: "var(--text-primary)",
            }}
            className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 text-xs"
          >
            <span className="inline-flex items-center gap-2 font-medium">
              <Sparkles
                style={{ color: "var(--accent-kotlin)" }}
                className="h-3.5 w-3.5 shrink-0"
              />
              {content.ui.tabViewHint}
            </span>
            <button
              type="button"
              onClick={() => setViewMode("all")}
              style={{ color: "var(--accent-android)" }}
              className="font-mono-tech font-bold hover:underline"
            >
              {content.ui.fullView} →
            </button>
          </div>
        )}

        {showSection("overview") && (
          <HeroOverview
            content={content}
            locale={locale}
            onNavigate={handleSelectSection}
          />
        )}

        {showSection("experience") && <ExperienceSection content={content} />}

        {showSection("stack") && <SkillsSection content={content} />}

        {showSection("projects") && <ProjectsSection content={content} />}

        {showSection("education") && <EducationSection content={content} />}

        {showSection("contact") && (
          <ContactSection content={content} locale={locale} />
        )}

        {/* Focus Tab Mode Bottom Stepper */}
        {viewMode === "focused" && (
          <div
            style={{ borderColor: "var(--border-subtle)" }}
            className="mt-4 mb-12 flex items-center justify-between border-t pt-6"
          >
            {prevSectionId ? (
              <button
                type="button"
                onClick={() => handleSelectSection(prevSectionId)}
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                }}
                className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors hover:border-[var(--border-strong)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>
                  {content.ui.prevSection}:{" "}
                  {content.nav.find((n) => n.id === prevSectionId)?.shortLabel}
                </span>
              </button>
            ) : (
              <span />
            )}

            {nextSectionId && (
              <button
                type="button"
                onClick={() => handleSelectSection(nextSectionId)}
                style={{
                  backgroundColor: "var(--accent-android-soft)",
                  borderColor: "var(--border-strong)",
                  color: "var(--accent-android)",
                }}
                className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold"
              >
                <span>
                  {content.ui.nextSection}:{" "}
                  {content.nav.find((n) => n.id === nextSectionId)?.shortLabel}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer
        style={{
          borderColor: "var(--border-subtle)",
          backgroundColor: "var(--bg-surface)",
        }}
        className="mt-12 border-t"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-center text-xs sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p style={{ color: "var(--text-secondary)" }}>
            © {new Date().getFullYear()}{" "}
            <strong style={{ color: "var(--text-primary)" }}>
              {PROFILE_CONSTANTS.fullName}
            </strong>{" "}
            · Senior Android Engineer & Biotechnologist
          </p>
          <p
            style={{ color: "var(--text-muted)" }}
            className="font-mono-tech text-[11px]"
          >
            {content.ui.footerNote}
          </p>
        </div>
      </footer>
    </div>
  );
}
