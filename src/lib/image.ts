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

  // Plain local filename → serve from /assets/images/
  if (typeof image === "string") {
    if (image.startsWith("/")) return image; // already a path or URL
    return `/assets/images/${image}`;
  }

  // Sanity image reference → build CDN URL
  try {
    return urlFor(image).auto("format").url();
  } catch {
    return "";
  }
}
