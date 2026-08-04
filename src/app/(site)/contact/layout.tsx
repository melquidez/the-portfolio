import type { Metadata } from "next";
import { fetchSanity } from "@/lib/sanity";
import { pageMetadataQuery } from "@/lib/queries";
import { buildPageMetadata } from "@/lib/seo";

/**
 * Server layout for /contact — generates Sanity-backed metadata.
 * (The page is a client component; the layout provides SEO/social meta.)
 */
export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const meta = await fetchSanity(pageMetadataQuery, { slug: "contact" });
  return buildPageMetadata(meta as never, {
    description:
      "Let's build something together. Reach out for brand identity, web design and development, or growth strategy.",
  }, undefined, "/contact");
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
