import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MELQUIDEZ — Creative · Developer · Growth Strategist",
    template: "%s — MELQUIDEZ",
  },
  description:
    "MELQUIDEZ is Melquidez Lazaro — a self-taught designer, full-stack developer, and growth strategist in one. Design, code, and marketing as one integrated way of thinking, with AI and automation woven in at every layer.",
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
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
