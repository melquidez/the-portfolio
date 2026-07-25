import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "MELQUIDEZ — Creative Digital Studio",
  description:
    "Creative studio crafting impactful brands and websites with strategy, design, code, and marketing — built for modern businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <Script id="vh-fix" strategy="beforeInteractive">
        {`document.documentElement.style.setProperty("--rvh", window.innerHeight * 0.01 + "px")`}
      </Script>
      <body className="min-h-full flex flex-col">
        <SmoothScroll />
        <div className="flex flex-col md:flex-row flex-1">
          <Navbar />
          <div className="flex flex-col flex-1 min-w-0">
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
