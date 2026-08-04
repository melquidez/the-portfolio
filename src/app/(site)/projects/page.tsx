import ScrollJackHero from "@/components/ScrollJackHero";
import Projects from "@/sections/Projects";
import type { Metadata } from "next";
import { fetchSanity } from "@/lib/sanity";
import { pageMetadataQuery, pageHeroQuery } from "@/lib/queries";
import { buildPageMetadata } from "@/lib/seo";
import { resolveImage } from "@/lib/image";
import type { PageHero } from "@/lib/types";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const meta = await fetchSanity(pageMetadataQuery, { slug: "projects" });
  return buildPageMetadata(meta as never, {
    description:
      "A selection of work spanning branding, web design, development, and marketing.",
  }, undefined, "/projects");
}

export default async function ProjectsPage() {
    const hero = await fetchSanity<PageHero | null>(pageHeroQuery, {
        slug: "projects",
    });
    return (
        <>
            {/* ===== Hero — ScrollJack doors ===== */}
            <ScrollJackHero
                bgImage={hero?.heroBgImage ? resolveImage(hero.heroBgImage) : "https://cdn.sanity.io/images/rtvrncn0/production/f29928e20d764cfc7a982a8f9fd1e6266bbc0b30-1920x1298.jpg?auto=format"}
                heading={hero?.heroHeading ?? "projects"}
                tagline={hero?.heroTagline ?? "Innovation begins with curiosity — and we never stop asking better questions."}
                hashColor={hero?.heroHashColor ?? "#f55733"}
            />

            {/* ===== Featured Projects ===== */}
            <Projects />
        </>
    );
}
