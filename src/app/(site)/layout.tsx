"use client";

import { useState, useCallback } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import LoadingScreen from "@/components/LoadingScreen";

/**
 * (site) route group layout: wraps all public pages in the site chrome
 * (Navbar, Footer, smooth scroll, preload/loading screen).
 * Isolated from (studio) so the Sanity editor stays clean.
 */
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loaded, setLoaded] = useState(false);

  const handleLoaded = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      <LoadingScreen onLoaded={handleLoaded} />
      {loaded && (
        <>
          <SmoothScroll />
          <div className="flex flex-col md:flex-row flex-1">
            <Navbar />
            <div className="flex flex-col flex-1 min-w-0">
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </div>
        </>
      )}
    </>
  );
}
