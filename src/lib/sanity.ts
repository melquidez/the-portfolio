import { createClient } from "next-sanity";
import { createImageUrlBuilder } from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";

/**
 * Read-only client used by server components to fetch content.
 * useCdn:false so revalidation (ISR) pulls fresh data.
 */
export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-01-01",
  useCdn: false,
});

const builder = createImageUrlBuilder(client);

/** Build an optimized Sanity CDN URL for an image asset. */
export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

/**
 * Fetch Sanity content with Next.js ISR caching.
 * - Revalidates after 60s (pages update automatically).
 * - Tagged "sanity" so a webhook can revalidateTag instantly.
 */
export async function fetchSanity<T>(
  query: string,
  params: Record<string, unknown> = {},
): Promise<T> {
  return client.fetch<T>(query, params, {
    next: { revalidate: 60, tags: ["sanity"] },
  });
}
