"use client";

import React from "react";
import {
  Award,
  Globe2,
  GraduationCap,
  Mountain,
  Music,
} from "lucide-react";
import { PortfolioContent } from "@/data/cv";

interface EducationSectionProps {
  content: PortfolioContent;
}

export function EducationSection({ content }: EducationSectionProps) {
  return (
    <section id="education" className="py-12">
      <div>
        <div
          style={{ color: "var(--accent-android)" }}
          className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider"
        >
          <GraduationCap className="h-4 w-4" />
          <span>Academic Foundation · Credentials & Languages</span>
        </div>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
          {content.ui.educationTitle}
        </h2>
        <p
          style={{ color: "var(--text-secondary)" }}
          className="mt-1.5 max-w-3xl text-sm sm:text-base"
        >
          {content.ui.educationSubtitle}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left 7 Cols: Formal Academic Degrees */}
        <div className="space-y-4 lg:col-span-7">
          {content.education.map((edu) => (
            <article
              key={`${edu.institution}-${edu.period}`}
              className="surface-card surface-card-hover rounded-3xl p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  style={{
                    backgroundColor: "var(--accent-android-soft)",
                    color: "var(--accent-android)",
                  }}
                  className="rounded-lg px-2.5 py-1 font-mono-tech text-[11px] font-semibold"
                >
                  {edu.tag}
                </span>
                <span
                  style={{
                    backgroundColor: "var(--bg-surface-alt)",
                    color: "var(--text-secondary)",
                    borderColor: "var(--border-subtle)",
                  }}
                  className="rounded-lg border px-2.5 py-1 font-mono-tech text-xs"
                >
                  {edu.period}
                </span>
              </div>

              <h3 className="mt-3 text-lg font-bold">{edu.degree}</h3>
              <p
                style={{ color: "var(--accent-cyan)" }}
                className="mt-0.5 text-sm font-semibold"
              >
                {edu.institution}
              </p>
              <p
                style={{ color: "var(--text-secondary)" }}
                className="mt-3 text-sm leading-relaxed"
              >
                {edu.description}
              </p>
            </article>
          ))}
        </div>

        {/* Right 5 Cols: Certificates, Languages & Personal Interests */}
        <div className="space-y-6 lg:col-span-5">
          {/* Certificates Card */}
          <div className="surface-card rounded-3xl p-6">
            <div className="flex items-center gap-2">
              <Award
                style={{ color: "var(--accent-amber)" }}
                className="h-5 w-5"
              />
              <h3 className="text-lg font-bold">
                {content.ui.certificatesTitle}
              </h3>
            </div>
            <div className="mt-4 space-y-3">
              {content.certificates.map((cert) => (
                <div
                  key={cert.title}
                  style={{
                    backgroundColor: "var(--bg-surface-alt)",
                    borderColor: "var(--border-subtle)",
                  }}
                  className="rounded-2xl border p-3.5"
                >
                  <p className="text-sm font-semibold">{cert.title}</p>
                  <p
                    style={{ color: "var(--text-secondary)" }}
                    className="mt-0.5 font-mono-tech text-xs"
                  >
                    {cert.issuer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Languages Card */}
          <div className="surface-card rounded-3xl p-6">
            <div className="flex items-center gap-2">
              <Globe2
                style={{ color: "var(--accent-cyan)" }}
                className="h-5 w-5"
              />
              <h3 className="text-lg font-bold">{content.ui.languagesTitle}</h3>
            </div>
            <div className="mt-4 space-y-4">
              {content.languages.map((lang) => (
                <div key={lang.language}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold">{lang.language}</span>
                    <span
                      style={{ color: "var(--accent-android)" }}
                      className="font-mono-tech text-xs font-semibold"
                    >
                      {lang.level}
                    </span>
                  </div>
                  <div
                    style={{ backgroundColor: "var(--bg-elevated)" }}
                    className="mt-2 h-2 w-full overflow-hidden rounded-full"
                  >
                    <div
                      style={{
                        width: `${lang.proficiencyPercent}%`,
                        background:
                          "linear-gradient(90deg, var(--accent-android), var(--accent-cyan))",
                      }}
                      className="h-full rounded-full"
                    />
                  </div>
                  {lang.note && (
                    <p
                      style={{ color: "var(--text-secondary)" }}
                      className="mt-1 text-xs"
                    >
                      {lang.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Personal Interests Card */}
          <div className="surface-card rounded-3xl p-6">
            <h3 className="text-lg font-bold">{content.ui.interestsTitle}</h3>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {content.interests.map((interest) => (
                <div
                  key={interest.name}
                  style={{
                    backgroundColor: "var(--bg-surface-alt)",
                    borderColor: "var(--border-subtle)",
                  }}
                  className="flex items-center gap-3 rounded-2xl border p-3.5"
                >
                  <div
                    style={{
                      backgroundColor: "var(--accent-kotlin-soft)",
                      color: "var(--accent-kotlin)",
                    }}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                  >
                    {interest.icon === "music" ? (
                      <Music className="h-4 w-4" />
                    ) : (
                      <Mountain className="h-4 w-4" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-bold">{interest.name}</p>
                    <p
                      style={{ color: "var(--text-secondary)" }}
                      className="text-[11px]"
                    >
                      {interest.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
