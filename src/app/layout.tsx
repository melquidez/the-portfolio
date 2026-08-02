import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MELQUIDEZ — Creative Digital Studio",
  description:
    "Creative studio crafting impactful brands and websites with strategy, design, code, and marketing — built for modern businesses.",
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
