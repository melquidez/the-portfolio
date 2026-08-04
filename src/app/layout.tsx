import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";

/**
 * Self-hosted fonts via next/font — guarantees the SAME typefaces on every
 * machine/browser (no more falling back to system-ui when Inter/Archivo
 * aren't installed locally). Weights match usage across the site.
 */
const archivo = Archivo({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.melquidez.com";

export const metadata: Metadata = {
  // metadataBase lets Next.js resolve relative URLs (incl. og:url + og:image)
  // to the correct per-page absolute URL at build time.
  metadataBase: new URL(siteUrl),
  title: {
    default: "MELQUIDEZ — Creative · Developer · Growth Strategist",
    template: "%s — MELQUIDEZ",
  },
  description:
    "MELQUIDEZ is Melquidez Lazaro — a self-taught designer, full-stack developer, and growth strategist in one. Design, code, and marketing as one integrated way of thinking, with AI and automation woven in at every layer.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

/**
 * Root layout is intentionally minimal (only <html>/<body>).
 * The site chrome (Navbar/Footer/loading) lives in the `(site)` route
 * group layout, and the Sanity Studio lives in the `(studio)` route
 * group so it is fully isolated from the site UI.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${archivo.variable} ${inter.variable}`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
