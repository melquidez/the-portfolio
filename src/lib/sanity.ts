import { createClient } from "next-sanity";
import { createImageUrlBuilder } from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";

/** Read-only client used by server components to fetch content. */
export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-01-01",
  useCdn: true, // fast cached reads for public content
});

const builder = createImageUrlBuilder(client);

/** Build an optimized Sanity CDN URL for an image asset. */
export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}
