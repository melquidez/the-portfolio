import type { Metadata } from "next";
import type { SanityImageSource } from "@sanity/image-url";
import { resolveOgImage } from "@/lib/image";

/**
 * Default social share image (1200×630) used when a page has no custom
 * ogImage in the CMS. Keeps og:image always present so Facebook/other
 * scrapers never warn that it's missing.
 */
export const DEFAULT_OG_IMAGE = "/og-default.png";

/** Raw pageMetadata document from Sanity. */
export interface PageMetaData {
  slug?: string;
  title?: string;
  description?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: SanityImageSource | string;
}

/**
 * Build a Next.js Metadata object (SEO + social) from a Sanity
 * pageMetadata doc, falling back to sensible defaults.
 *
 * Handles:
 *  - Browser tab title (uses the root layout's template "%s — MELQUIDEZ")
 *  - Meta description
 *  - Open Graph (Facebook/LinkedIn/etc.): og:title, og:description, og:image
 *  - X / Twitter: twitter:card, twitter:title, twitter:description, twitter:image
 */
export function buildPageMetadata(
  meta: PageMetaData | null | undefined,
  fallback: { title?: string; description?: string } = {},
  siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://the-portfolio-one-flame.vercel.app",
  path = "",
): Metadata {
  const title = meta?.title || fallback.title || "MELQUIDEZ";
  const description =
    meta?.description || fallback.description || undefined;
  const ogTitle = meta?.ogTitle || title;
  const ogDescription = meta?.ogDescription || description;
  const ogImage = meta?.ogImage
    ? resolveOgImage(meta.ogImage)
    : DEFAULT_OG_IMAGE;
  // absolute URL for social previews (they don't resolve relative paths)
  const absoluteOgImage = ogImage?.startsWith("http")
    ? ogImage
    : ogImage
      ? `${siteUrl}${ogImage}`
      : undefined;

  // Canonical per-page URL. Facebook keys its share cache by og:url — if
  // every page shared the homepage URL, Facebook would show the homepage
  // image for every share. Pass the page path (e.g. "/services").
  const pageUrl = `${siteUrl.replace(/\/$/, "")}${path}`;

  return {
    title,
    description,
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: pageUrl,
      siteName: "MELQUIDEZ",
      type: "website",
      // Note: og:image width/height are intentionally omitted. Declaring
      // fixed dimensions (e.g. 1200×630) that don't match the served image
      // makes Facebook ignore it. Without them, scrapers read the real size.
      images: absoluteOgImage ? [{ url: absoluteOgImage, alt: ogTitle }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: absoluteOgImage ? [absoluteOgImage] : undefined,
    },
  };
}
