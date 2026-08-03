import { client } from "@/lib/sanity";
import { resolveImage } from "@/lib/image";
import type { SanityImageSource } from "@sanity/image-url";

/**
 * Server-side preload helper.
 *
 * Queries Sanity for every image the site renders (project heroes, blog
 * covers, page-metadata ogImages), resolves them to the exact same CDN URLs
 * the components render (via resolveImage), and returns a deduped list.
 *
 * The LoadingScreen merges these into its preload batch so the site doesn't
 * reveal until the Sanity-hosted images are actually loaded — no more images
 * popping in late on first visit.
 */

type MaybeImage = SanityImageSource | string | null | undefined;

interface ProjectImg {
  heroImage?: MaybeImage;
}

interface PostImg {
  coverImage?: MaybeImage;
}

interface PageMetaImg {
  ogImage?: MaybeImage;
}

export async function getPreloadSanityImages(): Promise<string[]> {
  const urls = new Set<string>();

  // Featured + all project heroes (home Projects section, projects index, detail).
  const projects = await client.fetch<ProjectImg[]>(
    `*[_type == "project"] { heroImage }`,
  );
  for (const p of projects ?? []) {
    const url = resolveImage(p.heroImage);
    if (url) urls.add(url);
  }

  // Blog post covers (blog detail pages).
  const posts = await client.fetch<PostImg[]>(
    `*[_type == "post"] { coverImage }`,
  );
  for (const p of posts ?? []) {
    const url = resolveImage(p.coverImage);
    if (url) urls.add(url);
  }

  // Page-metadata ogImages (SEO/social share cards).
  const metas = await client.fetch<PageMetaImg[]>(
    `*[_type == "pageMetadata"] { ogImage }`,
  );
  for (const m of metas ?? []) {
    const url = resolveImage(m.ogImage);
    if (url) urls.add(url);
  }

  return Array.from(urls);
}
