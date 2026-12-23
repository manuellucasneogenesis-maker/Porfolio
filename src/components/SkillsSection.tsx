"use client";

import React from "react";
import {
  Boxes,
  Cloud,
  Cpu,
  GitBranch,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { PortfolioContent, SkillGroup } from "@/data/cv";

interface SkillsSectionProps {
  content: PortfolioContent;
}

const ACCENT_STYLES: Record<
  SkillGroup["accent"],
  { bg: string; color: string; icon: React.ReactNode }
> = {
  android: {
    bg: "var(--accent-android-soft)",
    color: "var(--accent-android)",
    icon: <Smartphone className="h-4 w-4" />,
  },
  kotlin: {
    bg: "var(--accent-kotlin-soft)",
    color: "var(--accent-kotlin)",
    icon: <Boxes className="h-4 w-4" />,
  },
  cyan: {
    bg: "var(--accent-cyan-soft)",
    color: "var(--accent-cyan)",
    icon: <Cloud className="h-4 w-4" />,
  },
  amber: {
    bg: "var(--accent-amber-soft)",
    color: "var(--accent-amber)",
    icon: <GitBranch className="h-4 w-4" />,
  },
};

export function SkillsSection({ content }: SkillsSectionProps) {
  return (
    <section id="stack" className="py-12">
      <div>
        <div
          style={{ color: "var(--accent-kotlin)" }}
          className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider"
        >
          <Cpu className="h-4 w-4" />
          <span>Technical Capabilities · Production Matrix</span>
        </div>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
          {content.stackSection.title}
        </h2>
        <p
          style={{ color: "var(--text-secondary)" }}
          className="mt-1.5 max-w-3xl text-sm sm:text-base"
        >
          {content.stackSection.subtitle}
        </p>
      </div>

      {/* 4 Technical Domain Quadrants */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {content.stackSection.groups.map((group) => {
          const style = ACCENT_STYLES[group.accent];
          return (
            <div
              key={group.id}
              className="surface-card surface-card-hover rounded-3xl p-6"
            >
              <div className="flex items-start gap-3.5">
                <div
                  style={{ backgroundColor: style.bg, color: style.color }}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl"
                >
                  {style.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold tracking-tight">
                    {group.title}
                  </h3>
                  <p
                    style={{ color: "var(--text-secondary)" }}
                    className="text-xs"
                  >
                    {group.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    style={{
                      backgroundColor: "var(--bg-surface-alt)",
                      borderColor: "var(--border-subtle)",
                    }}
                    className="rounded-2xl border p-3"
                  >
                    <p
                      style={{ color: "var(--text-primary)" }}
                      className="font-mono-tech text-xs font-bold"
                    >
                      {item.name}
                    </p>
                    <p
                      style={{ color: "var(--text-secondary)" }}
                      className="mt-1 text-[11px] leading-snug"
                    >
                      {item.context}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Soft Skills & Engineering Leadership Strip */}
      <div className="surface-card mt-6 rounded-3xl p-6 sm:p-7">
        <div className="flex items-center gap-2.5">
          <Sparkles
            style={{ color: "var(--accent-android)" }}
            className="h-5 w-5"
          />
          <div>
            <h3 className="text-lg font-bold">{content.ui.softSkillsTitle}</h3>
            <p
              style={{ color: "var(--text-secondary)" }}
              className="text-xs sm:text-sm"
            >
              {content.ui.softSkillsSubtitle}
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {content.stackSection.softSkills.map((skill, idx) => (
            <div
              key={skill}
              style={{
                backgroundColor: "var(--bg-surface-alt)",
                borderColor: "var(--border-subtle)",
              }}
              className="flex items-start gap-3 rounded-2xl border p-3.5"
            >
              <span
                style={{
                  backgroundColor: "var(--accent-android-soft)",
                  color: "var(--accent-android)",
                }}
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono-tech text-xs font-bold"
              >
                0{idx + 1}
              </span>
              <p
                style={{ color: "var(--text-secondary)" }}
                className="text-xs leading-relaxed sm:text-sm"
              >
                {skill}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
