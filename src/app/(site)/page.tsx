import Hero from "@/sections/Hero";
import Services from "@/sections/Services";
import About from "@/sections/About";
import Projects from "@/sections/Projects";
import HowWeWork from "@/sections/HowWeWork";
import Insights from "@/sections/Insights";
import Contact from "@/sections/Contact";
import type { Metadata } from "next";
import { fetchSanity } from "@/lib/sanity";
import { pageMetadataQuery, homePageQuery } from "@/lib/queries";
import { buildPageMetadata } from "@/lib/seo";
import type { HomePageData } from "@/lib/types";

async function getPageMeta(slug: string) {
  return fetchSanity<Record<string, string | undefined>>(pageMetadataQuery, {
    slug,
  });
}

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const meta = await getPageMeta("home");
  return buildPageMetadata(meta as never, {
    description:
      "I'm Melquidez Lazaro — a self-taught designer, full-stack developer, and growth strategist bridging design, code, and brand strategy to build digital experiences that move businesses forward.",
  });
}

export default async function Home() {
    const home = await fetchSanity<HomePageData | null>(homePageQuery);
    return (
        <>
            <Hero content={home ?? {}} />
            <About />
            <Projects />
            <Services />
            <HowWeWork />
            {/* <Testimonials /> */}
            <Insights />
            <Contact />
        </>
    );
}
