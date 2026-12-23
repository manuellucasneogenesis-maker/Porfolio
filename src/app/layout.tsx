import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Manuel Lucas Sánchez | Senior Android Engineer & Kotlin Multiplatform",
  description:
    "Official engineering portfolio and CV of Manuel Lucas Sánchez — Senior Android Developer, Jetpack Compose & Kotlin Multiplatform Specialist, Biotechnologist, and Founder at NeoGenesis Development.",
  keywords: [
    "Manuel Lucas Sánchez",
    "Android Engineer",
    "Android Developer",
    "Jetpack Compose",
    "Kotlin Multiplatform",
    "KMP",
    "Dagger Hilt",
    "Koin",
    "Ktor",
    "MVVM",
    "MVI",
    "Mobile Architect",
  ],
  authors: [{ name: "Manuel Lucas Sánchez" }],
  openGraph: {
    title: "Manuel Lucas Sánchez — Senior Android Engineer Portfolio",
    description:
      "4.5+ years building production Android & Kotlin Multiplatform apps for international banking (BBVA, Santander, RCI, CaixaNow), retail (Inditex), smart POS terminals (Paytef, CEPSA), and scientific SaaS (NeoGenesis).",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
