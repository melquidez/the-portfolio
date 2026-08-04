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

/**
 * Resolve an image to a fixed 1200×630 URL for social share cards.
 *
 * Sanity resizes/crops on the fly, so the served image is ALWAYS exactly
 * 1200×630. This keeps the actual image dimensions in sync with the
 * og:image:width / og:image:height meta tags we emit, which Facebook needs
 * to accept the image (a mismatch — e.g. a 2752px image declared as 1200 —
 * makes Facebook ignore it).
 *
 * Accepts the same inputs as resolveImage (Sanity ref, URL, or path).
 * Falls back to resolveImage when the input is a string we can't resize.
 */
export function resolveOgImage(
  image: SanityImageSource | string | undefined | null,
): string {
  if (!image) return "";
  // Sanity image reference → resize to exactly 1200×630.
  if (typeof image !== "string") {
    try {
      // Force JPG (fm=jpg), NOT auto=format: social crawlers (Facebook,
      // LinkedIn, X) often request WebP via their Accept header, and
      // auto=format would serve WebP — which they reject, silently falling
      // back to the default og image. A forced JPG always works.
      return urlFor(image)
        .width(1200)
        .height(630)
        .fit("fill")
        .crop("center")
        .format("jpg")
        .url();
    } catch {
      return "";
    }
  }
  // Plain string/URL/path → can't resize server-side; use as-is.
  return resolveImage(image);
}
