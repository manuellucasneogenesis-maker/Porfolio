"use client";

import React from "react";
import { Check, FolderGit2, Shield } from "lucide-react";
import { PortfolioContent } from "@/data/cv";

interface ProjectsSectionProps {
  content: PortfolioContent;
}

export function ProjectsSection({ content }: ProjectsSectionProps) {
  return (
    <section id="projects" className="py-12">
      <div>
        <div
          style={{ color: "var(--accent-cyan)" }}
          className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider"
        >
          <FolderGit2 className="h-4 w-4" />
          <span>Engineering Case Studies · Architecture & Delivery</span>
        </div>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
          {content.projectsSection.title}
        </h2>
        <p
          style={{ color: "var(--text-secondary)" }}
          className="mt-1.5 max-w-3xl text-sm sm:text-base"
        >
          {content.projectsSection.subtitle}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {content.projectsSection.items.map((project) => (
          <article
            key={project.id}
            className="surface-card surface-card-hover flex flex-col justify-between rounded-3xl p-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  style={{
                    backgroundColor: "var(--accent-kotlin-soft)",
                    color: "var(--accent-kotlin)",
                  }}
                  className="rounded-lg px-2.5 py-1 font-mono-tech text-[11px] font-semibold"
                >
                  {project.category}
                </span>
                <span
                  style={{
                    backgroundColor: "var(--accent-android-soft)",
                    color: "var(--accent-android)",
                  }}
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-mono-tech text-[11px] font-semibold"
                >
                  <Shield className="h-3 w-3" />
                  {project.impactBadge}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold leading-snug">
                {project.title}
              </h3>

              <p
                style={{ color: "var(--accent-cyan)" }}
                className="mt-1 font-mono-tech text-xs font-medium"
              >
                {project.organization}
              </p>

              <p
                style={{ color: "var(--text-secondary)" }}
                className="mt-3 text-sm leading-relaxed"
              >
                {project.summary}
              </p>

              <ul className="mt-4 space-y-2.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    style={{ color: "var(--text-secondary)" }}
                    className="flex items-start gap-2 text-xs leading-relaxed"
                  >
                    <Check
                      style={{ color: "var(--accent-android)" }}
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              style={{ borderColor: "var(--border-subtle)" }}
              className="mt-6 flex flex-wrap gap-1.5 border-t pt-4"
            >
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    color: "var(--text-primary)",
                  }}
                  className="rounded-md px-2 py-0.5 font-mono-tech text-[11px]"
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
