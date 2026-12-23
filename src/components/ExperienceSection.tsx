"use client";

import React, { useState } from "react";
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  Filter,
  Layers,
} from "lucide-react";
import { ExperienceFilter, PortfolioContent } from "@/data/cv";

interface ExperienceSectionProps {
  content: PortfolioContent;
}

const FILTER_ORDER: ExperienceFilter[] = [
  "all",
  "compose",
  "kmp",
  "banking-enterprise",
  "pos-fintech",
  "lead-analyst",
  "saas-biotech",
];

export function ExperienceSection({ content }: ExperienceSectionProps) {
  const [selectedFilter, setSelectedFilter] =
    useState<ExperienceFilter>("all");

  const filteredEntries =
    selectedFilter === "all"
      ? content.experienceSection.entries
      : content.experienceSection.entries.filter((entry) =>
          entry.filters.includes(selectedFilter)
        );

  return (
    <section id="experience" className="py-12">
      {/* Section Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div
            style={{ color: "var(--accent-android)" }}
            className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider"
          >
            <Briefcase className="h-4 w-4" />
            <span>Career Timeline · 2017 – Present</span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
            {content.experienceSection.title}
          </h2>
          <p
            style={{ color: "var(--text-secondary)" }}
            className="mt-1.5 max-w-3xl text-sm sm:text-base"
          >
            {content.experienceSection.subtitle}
          </p>
        </div>
      </div>

      {/* Interactive Expertise Filter Bar */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span
          style={{ color: "var(--text-muted)" }}
          className="mr-1 inline-flex items-center gap-1.5 font-mono-tech text-xs"
        >
          <Filter className="h-3.5 w-3.5" />
          {content.ui.filterLabel}
        </span>
        {FILTER_ORDER.map((filterKey) => {
          const active = selectedFilter === filterKey;
          return (
            <button
              key={filterKey}
              type="button"
              onClick={() => setSelectedFilter(filterKey)}
              style={
                active
                  ? {
                      backgroundColor: "var(--accent-android-soft)",
                      borderColor: "var(--border-strong)",
                      color: "var(--accent-android)",
                    }
                  : {
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-secondary)",
                    }
              }
              className="rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all hover:opacity-100"
            >
              {content.ui.filters[filterKey]}
            </button>
          );
        })}
      </div>

      {/* Vertical Timeline */}
      <div className="relative mt-8 space-y-6 before:absolute before:top-3 before:bottom-3 before:left-4 before:hidden before:w-px before:bg-[var(--border-subtle)] md:pl-12 md:before:block">
        {filteredEntries.map((entry) => (
          <article
            key={entry.id}
            className="surface-card surface-card-hover relative rounded-3xl p-6 sm:p-7"
          >
            {/* Timeline Node Dot (Desktop) */}
            <span
              aria-hidden="true"
              style={{
                backgroundColor: entry.isCurrent
                  ? "var(--accent-android)"
                  : "var(--bg-elevated)",
                borderColor: entry.isCurrent
                  ? "var(--accent-android)"
                  : "var(--border-subtle)",
              }}
              className="absolute top-8 -left-[2.35rem] hidden h-3.5 w-3.5 rounded-full border-2 md:block"
            />

            {/* Header Row */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-xl font-bold tracking-tight">
                    {entry.company}
                  </h3>
                  {entry.isCurrent && (
                    <span
                      style={{
                        backgroundColor: "var(--accent-android-soft)",
                        color: "var(--accent-android)",
                        borderColor: "var(--border-strong)",
                      }}
                      className="rounded-full border px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold"
                    >
                      ● {content.ui.currentBadge}
                    </span>
                  )}
                  <span
                    style={{
                      backgroundColor: "var(--accent-kotlin-soft)",
                      color: "var(--accent-kotlin)",
                    }}
                    className="rounded-lg px-2.5 py-0.5 font-mono-tech text-[11px] font-medium"
                  >
                    {entry.domainBadge}
                  </span>
                </div>
                <p
                  style={{ color: "var(--text-primary)" }}
                  className="mt-1 text-sm font-semibold"
                >
                  {entry.role}
                </p>
              </div>

              <div
                style={{
                  backgroundColor: "var(--bg-surface-alt)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-secondary)",
                }}
                className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border px-3 py-1.5 font-mono-tech text-xs"
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>{entry.period}</span>
              </div>
            </div>

            {/* Optional Role Summary */}
            {entry.summary && (
              <p
                style={{ color: "var(--text-secondary)" }}
                className="mt-4 text-sm leading-relaxed"
              >
                {entry.summary}
              </p>
            )}

            {/* Sub-Projects Grid (e.g. Inditex/BBVA, CaixaNow/Santander/RCI, Paytef apps) */}
            {entry.subProjects && entry.subProjects.length > 0 && (
              <div className="mt-5 grid grid-cols-1 gap-3.5 lg:grid-cols-2">
                {entry.subProjects.map((sub) => (
                  <div
                    key={sub.name}
                    style={{
                      backgroundColor: "var(--bg-surface-alt)",
                      borderColor: "var(--border-subtle)",
                    }}
                    className="rounded-2xl border p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="flex items-center gap-1.5 text-sm font-bold">
                        <Layers
                          style={{ color: "var(--accent-android)" }}
                          className="h-3.5 w-3.5 shrink-0"
                        />
                        <span>{sub.name}</span>
                      </h4>
                      {sub.roleBadge && (
                        <span
                          style={{
                            backgroundColor: "var(--accent-cyan-soft)",
                            color: "var(--accent-cyan)",
                          }}
                          className="rounded-md px-2 py-0.5 font-mono-tech text-[10px] font-semibold"
                        >
                          {sub.roleBadge}
                        </span>
                      )}
                    </div>
                    <p
                      style={{ color: "var(--text-secondary)" }}
                      className="mt-2 text-xs leading-relaxed sm:text-sm"
                    >
                      {sub.description}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Direct Bullet Points */}
            {entry.bullets && entry.bullets.length > 0 && (
              <ul className="mt-4 space-y-2.5">
                {entry.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    style={{ color: "var(--text-secondary)" }}
                    className="flex items-start gap-2.5 text-sm leading-relaxed"
                  >
                    <CheckCircle2
                      style={{ color: "var(--accent-android)" }}
                      className="mt-1 h-4 w-4 shrink-0"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Technologies Footer */}
            <div
              style={{ borderColor: "var(--border-subtle)" }}
              className="mt-5 flex flex-wrap items-center gap-1.5 border-t pt-4"
            >
              <span
                style={{ color: "var(--text-muted)" }}
                className="mr-1.5 font-mono-tech text-[11px] uppercase"
              >
                {content.ui.technologiesLabel}:
              </span>
              {entry.technologies.map((tech) => (
                <span
                  key={tech}
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    color: "var(--text-primary)",
                  }}
                  className="rounded-lg px-2.5 py-1 font-mono-tech text-[11px] font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
