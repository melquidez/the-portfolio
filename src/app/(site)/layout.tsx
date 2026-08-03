import { getPreloadSanityImages } from "@/lib/preload-resources";
import SiteLayoutClient from "./SiteLayoutClient";

/**
 * (site) route group layout: wraps all public pages in the site chrome
 * (Navbar, Footer, smooth scroll, preload/loading screen).
 *
 * This server wrapper fetches the Sanity image URLs to preload before the
 * site reveals (project heroes, blog covers, ogImages), then delegates the
 * interactive chrome to the client component. Isolated from (studio) so the
 * Sanity editor stays clean.
 */
export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Best-effort: if Sanity is unreachable, return [] so the loader still
  // completes using only the local assets (fail-open).
  let sanityUrls: string[] = [];
  try {
    sanityUrls = await getPreloadSanityImages();
  } catch {
    sanityUrls = [];
  }

  return <SiteLayoutClient sanityUrls={sanityUrls}>{children}</SiteLayoutClient>;
}
