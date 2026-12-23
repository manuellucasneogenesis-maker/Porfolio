"use client";

import React, { useState } from "react";
import {
  Briefcase,
  Cpu,
  Download,
  FolderGit2,
  GraduationCap,
  Layers,
  Mail,
  Menu,
  Moon,
  Smartphone,
  Sun,
  UserCheck,
  X,
} from "lucide-react";
import {
  Locale,
  NavItem,
  PROFILE_CONSTANTS,
  PortfolioContent,
  SectionId,
} from "@/data/cv";

export type ViewMode = "all" | "focused";

interface TopNavBarProps {
  navItems: NavItem[];
  activeSection: SectionId;
  onSelectSection: (id: SectionId) => void;
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  ui: PortfolioContent["ui"];
}

const SECTION_ICONS: Record<SectionId, React.ReactNode> = {
  overview: <UserCheck className="h-3.5 w-3.5" />,
  experience: <Briefcase className="h-3.5 w-3.5" />,
  stack: <Cpu className="h-3.5 w-3.5" />,
  projects: <FolderGit2 className="h-3.5 w-3.5" />,
  education: <GraduationCap className="h-3.5 w-3.5" />,
  contact: <Mail className="h-3.5 w-3.5" />,
};

export function TopNavBar({
  navItems,
  activeSection,
  onSelectSection,
  viewMode,
  onChangeViewMode,
  locale,
  onChangeLocale,
  theme,
  onToggleTheme,
  ui,
}: TopNavBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: SectionId) => {
    onSelectSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      style={{
        backgroundColor: "var(--bg-nav)",
        borderColor: "var(--border-subtle)",
      }}
      className="sticky top-0 z-50 w-full border-b backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand / Android Engineer Identity */}
        <button
          type="button"
          onClick={() => handleNavClick("overview")}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <div
            style={{
              backgroundColor: "var(--accent-android-soft)",
              borderColor: "var(--border-strong)",
              color: "var(--accent-android)",
            }}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border font-mono-tech text-xs font-bold transition-transform group-hover:scale-105"
          >
            <Smartphone className="h-4 w-4" />
          </div>
          <div className="hidden sm:block">
            <div className="flex items-center gap-1.5 text-sm font-bold tracking-tight">
              <span>Manuel Lucas</span>
              <span
                style={{ backgroundColor: "var(--accent-android)" }}
                className="inline-block h-1.5 w-1.5 rounded-full"
                aria-hidden="true"
              />
            </div>
            <p
              style={{ color: "var(--text-secondary)" }}
              className="font-mono-tech text-[11px]"
            >
              Android · Compose · KMP
            </p>
          </div>
        </button>

        {/* Direct CV Section Options (Desktop Top Bar) */}
        <nav
          aria-label="CV Sections"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
          }}
          className="hidden items-center gap-1 rounded-2xl border p-1 lg:flex"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? "page" : undefined}
                style={
                  isActive
                    ? {
                        backgroundColor: "var(--accent-android-soft)",
                        color: "var(--accent-android)",
                        borderColor: "var(--border-strong)",
                      }
                    : {
                        color: "var(--text-secondary)",
                        borderColor: "transparent",
                      }
                }
                className="flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all hover:opacity-100"
              >
                {SECTION_ICONS[item.id]}
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls: View Mode, EN/ES, Theme, Download CV, Mobile Drawer Trigger */}
        <div className="flex items-center gap-2">
          {/* View Mode Toggle: Full Scroll vs Focused CV Section Tab */}
          <div
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
            }}
            className="hidden items-center rounded-xl border p-0.5 text-[11px] font-medium xl:flex"
            title={ui.viewModeLabel}
          >
            <button
              type="button"
              onClick={() => onChangeViewMode("all")}
              style={
                viewMode === "all"
                  ? {
                      backgroundColor: "var(--bg-elevated)",
                      color: "var(--text-primary)",
                    }
                  : { color: "var(--text-secondary)" }
              }
              className="flex items-center gap-1 rounded-lg px-2.5 py-1 transition-colors"
            >
              <Layers className="h-3 w-3" />
              <span>{ui.fullView}</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode("focused")}
              style={
                viewMode === "focused"
                  ? {
                      backgroundColor: "var(--accent-kotlin-soft)",
                      color: "var(--accent-kotlin)",
                    }
                  : { color: "var(--text-secondary)" }
              }
              className="rounded-lg px-2.5 py-1 transition-colors"
            >
              {ui.tabView}
            </button>
          </div>

          {/* Language Switcher EN / ES */}
          <div
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
            }}
            className="flex items-center rounded-xl border p-0.5 font-mono-tech text-[11px] font-semibold"
            role="group"
            aria-label="Language switcher"
          >
            {(["en", "es"] as Locale[]).map((lang) => {
              const selected = locale === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onChangeLocale(lang)}
                  style={
                    selected
                      ? {
                          backgroundColor: "var(--accent-android-soft)",
                          color: "var(--accent-android)",
                        }
                      : { color: "var(--text-secondary)" }
                  }
                  className="rounded-lg px-2 py-1 uppercase transition-colors"
                >
                  {lang}
                </button>
              );
            })}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-secondary)",
            }}
            className="flex h-8 w-8 items-center justify-center rounded-xl border transition-colors hover:opacity-90"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          {/* Direct Download CV Button */}
          <a
            href={PROFILE_CONSTANTS.cvPdfPath}
            download="Manuel_Lucas_Sanchez_Android_Engineer_CV.pdf"
            style={{
              backgroundColor: "var(--accent-android)",
              color: "#04130b",
            }}
            className="hidden items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold shadow-sm transition-transform hover:scale-[1.02] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{ui.downloadCv}</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle CV navigation menu"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
            className="flex h-9 w-9 items-center justify-center rounded-xl border lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Tablet/Mobile Quick Horizontal CV Pill Bar (always visible below header on <lg screens for 1-tap direct switching!) */}
      <div
        style={{ borderColor: "var(--border-subtle)" }}
        className="flex items-center gap-1.5 overflow-x-auto border-t px-4 py-2 lg:hidden"
      >
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              style={
                isActive
                  ? {
                      backgroundColor: "var(--accent-android-soft)",
                      color: "var(--accent-android)",
                      borderColor: "var(--border-strong)",
                    }
                  : {
                      backgroundColor: "var(--bg-surface)",
                      color: "var(--text-secondary)",
                      borderColor: "var(--border-subtle)",
                    }
              }
              className="flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold"
            >
              {SECTION_ICONS[item.id]}
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Expanded Mobile Drawer (View Mode + Full Section Labels + Download CV) */}
      {mobileMenuOpen && (
        <div
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
          }}
          className="border-t px-4 py-4 lg:hidden"
        >
          <div className="grid grid-cols-1 gap-1.5">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  style={
                    isActive
                      ? {
                          backgroundColor: "var(--accent-android-soft)",
                          color: "var(--accent-android)",
                          borderColor: "var(--border-strong)",
                        }
                      : {
                          color: "var(--text-secondary)",
                          borderColor: "transparent",
                        }
                  }
                  className="flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold"
                >
                  <span className="flex items-center gap-2.5">
                    {SECTION_ICONS[item.id]}
                    {item.label}
                  </span>
                  {isActive && (
                    <span className="font-mono-tech text-[10px] uppercase">
                      Active
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div
            style={{ borderColor: "var(--border-subtle)" }}
            className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
          >
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onChangeViewMode("all");
                  setMobileMenuOpen(false);
                }}
                style={
                  viewMode === "all"
                    ? {
                        backgroundColor: "var(--bg-elevated)",
                        color: "var(--text-primary)",
                      }
                    : { color: "var(--text-secondary)" }
                }
                className="rounded-lg px-3 py-1.5 text-xs font-semibold"
              >
                {ui.fullView}
              </button>
              <button
                type="button"
                onClick={() => {
                  onChangeViewMode("focused");
                  setMobileMenuOpen(false);
                }}
                style={
                  viewMode === "focused"
                    ? {
                        backgroundColor: "var(--accent-kotlin-soft)",
                        color: "var(--accent-kotlin)",
                      }
                    : { color: "var(--text-secondary)" }
                }
                className="rounded-lg px-3 py-1.5 text-xs font-semibold"
              >
                {ui.tabView}
              </button>
            </div>

            <a
              href={PROFILE_CONSTANTS.cvPdfPath}
              download="Manuel_Lucas_Sanchez_Android_Engineer_CV.pdf"
              style={{
                backgroundColor: "var(--accent-android)",
                color: "#04130b",
              }}
              className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{ui.downloadCv}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
