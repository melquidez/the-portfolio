import { urlFor } from "@/lib/sanity";
import type { SanityImageSource } from "@sanity/image-url";

/**
 * Resolve an image to a usable URL.
 *
 * Accepts either:
 *  - a Sanity image reference (e.g. `{ _type: "image", asset: {...} }`)
 *    → returns an optimized Sanity CDN URL
 *  - a plain local filename string (e.g. "8pko4....jpg")
 *    → returns "/assets/images/<filename>" from the existing public assets
 *
 * This lets the site keep using existing `public/assets/images` until images
 * are migrated into Sanity's CDN, and supports both seamlessly.
 */
export function resolveImage(
  image: SanityImageSource | string | undefined | null,
): string {
  if (!image) return "";

  // Plain string: could be a full URL, an absolute path, or a bare local filename.
  if (typeof image === "string") {
    // Already an absolute URL (https://...) or a path starting with / → use as-is.
    if (image.startsWith("/") || /^[a-z]+:\/\//i.test(image)) return image;
    // Bare local filename → serve from /assets/images/
    return `/assets/images/${image}`;
  }

  // Sanity image reference → build CDN URL
  try {
    return urlFor(image).auto("format").url();
  } catch {
    return "";
  }
}
