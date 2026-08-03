"use client";

import { useState, useCallback } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import LoadingScreen from "@/components/LoadingScreen";

/**
 * Client chrome for the (site) route group: holds the loaded state and
 * renders Navbar/Footer/smooth-scroll once the LoadingScreen finishes.
 *
 * The Sanity preload URLs come from the server wrapper (SiteLayout) so the
 * loader waits for Sanity-hosted images before revealing the site.
 */
export default function SiteLayoutClient({
  children,
  sanityUrls,
}: {
  children: React.ReactNode;
  sanityUrls: string[];
}) {
  const [loaded, setLoaded] = useState(false);

  const handleLoaded = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      <LoadingScreen onLoaded={handleLoaded} sanityUrls={sanityUrls} />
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
