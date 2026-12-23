"use client";

import React, { useState } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { Locale, PROFILE_CONSTANTS, PortfolioContent } from "@/data/cv";

interface ContactSectionProps {
  content: PortfolioContent;
  locale: Locale;
}

export function ContactSection({ content, locale }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null
  );

  const city =
    locale === "es" ? PROFILE_CONSTANTS.cityES : PROFILE_CONSTANTS.cityEN;

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section id="contact" className="py-12">
      <div className="surface-card overflow-hidden rounded-3xl p-6 sm:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 7 Cols: Contact Channels */}
          <div className="lg:col-span-7">
            <div
              style={{ color: "var(--accent-android)" }}
              className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider"
            >
              <Mail className="h-4 w-4" />
              <span>Direct Engineering Contact</span>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
              {content.ui.contactTitle}
            </h2>
            <p
              style={{ color: "var(--text-secondary)" }}
              className="mt-2 max-w-xl text-sm leading-relaxed sm:text-base"
            >
              {content.ui.contactSubtitle}
            </p>

            <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {/* Email Card */}
              <div
                style={{
                  backgroundColor: "var(--bg-surface-alt)",
                  borderColor: "var(--border-subtle)",
                }}
                className="flex flex-col justify-between rounded-2xl border p-4"
              >
                <div className="flex items-center justify-between">
                  <span
                    style={{ color: "var(--text-muted)" }}
                    className="font-mono-tech text-xs uppercase"
                  >
                    {content.ui.emailLabel}
                  </span>
                  <Mail
                    style={{ color: "var(--accent-android)" }}
                    className="h-4 w-4"
                  />
                </div>
                <a
                  href={`mailto:${PROFILE_CONSTANTS.email}`}
                  className="mt-2 break-all text-sm font-bold hover:underline"
                >
                  {PROFILE_CONSTANTS.email}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE_CONSTANTS.email, "email")}
                  style={{ color: "var(--accent-android)" }}
                  className="mt-3 inline-flex items-center gap-1.5 self-start font-mono-tech text-xs font-semibold"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>{content.ui.copiedAction}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{content.ui.copyAction}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone Card */}
              <div
                style={{
                  backgroundColor: "var(--bg-surface-alt)",
                  borderColor: "var(--border-subtle)",
                }}
                className="flex flex-col justify-between rounded-2xl border p-4"
              >
                <div className="flex items-center justify-between">
                  <span
                    style={{ color: "var(--text-muted)" }}
                    className="font-mono-tech text-xs uppercase"
                  >
                    {content.ui.phoneLabel}
                  </span>
                  <Phone
                    style={{ color: "var(--accent-kotlin)" }}
                    className="h-4 w-4"
                  />
                </div>
                <a
                  href={PROFILE_CONSTANTS.phoneHref}
                  className="mt-2 text-sm font-bold hover:underline"
                >
                  {PROFILE_CONSTANTS.phone}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE_CONSTANTS.phone, "phone")}
                  style={{ color: "var(--accent-kotlin)" }}
                  className="mt-3 inline-flex items-center gap-1.5 self-start font-mono-tech text-xs font-semibold"
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>{content.ui.copiedAction}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{content.ui.copyAction}</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn Card */}
              <a
                href={PROFILE_CONSTANTS.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundColor: "var(--bg-surface-alt)",
                  borderColor: "var(--border-subtle)",
                }}
                className="group flex flex-col justify-between rounded-2xl border p-4 transition-colors hover:border-[var(--border-strong)]"
              >
                <div className="flex items-center justify-between">
                  <span
                    style={{ color: "var(--text-muted)" }}
                    className="font-mono-tech text-xs uppercase"
                  >
                    {content.ui.linkedinLabel}
                  </span>
                  <LinkedInIcon
                    style={{ color: "var(--accent-cyan)" }}
                    className="h-4 w-4"
                  />
                </div>
                <p className="mt-2 truncate text-sm font-bold">
                  Manuel Lucas Sánchez
                </p>
                <span
                  style={{ color: "var(--accent-cyan)" }}
                  className="mt-3 inline-flex items-center gap-1 font-mono-tech text-xs font-semibold"
                >
                  <span>{content.ui.openProfile}</span>
                  <ExternalLink className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>

              {/* GitHub & Location Card */}
              <div
                style={{
                  backgroundColor: "var(--bg-surface-alt)",
                  borderColor: "var(--border-subtle)",
                }}
                className="flex flex-col justify-between rounded-2xl border p-4"
              >
                <div className="flex items-center justify-between">
                  <span
                    style={{ color: "var(--text-muted)" }}
                    className="font-mono-tech text-xs uppercase"
                  >
                    {content.ui.locationLabel} & {content.ui.githubLabel}
                  </span>
                  <MapPin
                    style={{ color: "var(--accent-android)" }}
                    className="h-4 w-4"
                  />
                </div>
                <p className="mt-2 text-sm font-bold">{city}</p>
                <a
                  href={PROFILE_CONSTANTS.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--text-secondary)" }}
                  className="mt-3 inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold hover:underline"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>manuellucasneogenesis-maker</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Official Downloadable CV PDF Box */}
          <div className="flex lg:col-span-5">
            <div
              style={{
                backgroundColor: "var(--bg-surface-alt)",
                borderColor: "var(--border-strong)",
              }}
              className="flex w-full flex-col justify-between rounded-3xl border p-6 sm:p-8"
            >
              <div>
                <div
                  style={{
                    backgroundColor: "var(--accent-android-soft)",
                    color: "var(--accent-android)",
                  }}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-2xl"
                >
                  <FileText className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-bold">
                  {content.ui.downloadPdfCardTitle}
                </h3>
                <p
                  style={{ color: "var(--text-secondary)" }}
                  className="mt-2 text-sm leading-relaxed"
                >
                  {content.ui.downloadPdfCardDesc}
                </p>
              </div>

              <div className="mt-6 space-y-3">
                <a
                  href={PROFILE_CONSTANTS.cvPdfPath}
                  download="Manuel_Lucas_Sanchez_Android_Engineer_CV.pdf"
                  style={{
                    backgroundColor: "var(--accent-android)",
                    color: "#04130b",
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold shadow-sm transition-transform hover:scale-[1.01]"
                >
                  <Download className="h-4 w-4" />
                  <span>{content.ui.downloadCv} (PDF)</span>
                </a>

                <a
                  href={PROFILE_CONSTANTS.cvPdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border px-5 py-3 text-xs font-semibold transition-colors hover:border-[var(--border-strong)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>
                    {locale === "es"
                      ? "Abrir PDF en nueva pestaña"
                      : "Preview PDF in new tab"}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
