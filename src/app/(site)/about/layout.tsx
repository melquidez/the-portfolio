import type { Metadata } from "next";
import { fetchSanity } from "@/lib/sanity";
import { pageMetadataQuery } from "@/lib/queries";
import { buildPageMetadata } from "@/lib/seo";

/**
 * Server layout for /about — generates Sanity-backed metadata.
 * (The page itself is a client component, but layouts are server-side,
 * so this is where SEO/social metadata is read from the CMS.)
 */
export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const meta = await fetchSanity(pageMetadataQuery, { slug: "about" });
  return buildPageMetadata(meta as never, {
    description:
      "The story of Melquidez Lazaro — from a high-school HTML lesson and a design pivot, through the printing press, to growth marketing and AI. Creative. Developer. Growth Strategist.",
  }, undefined, "/about");
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
