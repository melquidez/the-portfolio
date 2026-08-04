import Link from "next/link";
import { PortableText } from "@portabletext/react";
import ScrollReveal from "@/components/ScrollReveal";
import ScrollJackHero from "@/components/ScrollJackHero";
import SectionHeading from "@/components/SectionHeading";
import HowWeWork from "@/sections/HowWeWork";
import ServiceDetailCard from "@/components/ServiceDetailCard";
import { fetchSanity } from "@/lib/sanity";
import { allServicesQuery, pageHeroQuery, servicesPageQuery } from "@/lib/queries";
import type { ServiceData, PageHero, ServicesPageData } from "@/lib/types";
import type { Metadata } from "next";
import { pageMetadataQuery } from "@/lib/queries";
import { buildPageMetadata } from "@/lib/seo";
import { resolveImage } from "@/lib/image";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const meta = await fetchSanity(pageMetadataQuery, { slug: "services" });
  return buildPageMetadata(meta as never, {
    description:
      "Full-spectrum capabilities — branding & print design, web design & UI/UX, full-stack development, and growth marketing.",
  }, undefined, "/services");
}

export default async function ServicesPage() {
  const services = await fetchSanity<ServiceData[]>(allServicesQuery);
  const hero = await fetchSanity<PageHero | null>(pageHeroQuery, {
    slug: "services",
  });
  const copy = await fetchSanity<ServicesPageData | null>(servicesPageQuery);

  return (
    <div className="bg-[#fcfcfc]">
      {/* ===== Hero ===== */}
      <ScrollJackHero
        bgImage={hero?.heroBgImage ? resolveImage(hero.heroBgImage) : "/assets/images/6GwrKzXzNodjRpfhql82bLNul1E_c015.jpeg"}
        tagline={hero?.heroTagline ?? "The most interesting work happens where disciplines collide — design, code, and strategy in one craft."}
        heading={hero?.heroHeading ?? "services"}
        hashColor={hero?.heroHashColor ?? "#f55733"}
      />

      {/* ===== What We Offer ===== */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <ScrollReveal>
            <SectionHeading
              label={copy?.offerLabel || "What I Offer"}
              heading={copy?.offerHeading || "Capabilities Across the Full Spectrum"}
              subheading={
                copy?.offerSubheading ||
                "I bring a rare combination: design precision from years in print, technical depth from building production web apps, and strategic thinking from full-time marketing work. These aren't separate services — they're different lenses on the same problem."
              }
              className="mb-16"
            />
          </ScrollReveal>

          {/* Service cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {services.map((s, i) => (
              <ServiceDetailCard key={s._id} s={s} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== How We Work ===== */}
      <HowWeWork />

      {/* ===== AI & Tech Bridge ===== */}
      <section className="py-20 md:py-28 bg-[#fcfcfc]">
        <div className="max-w-4xl mx-auto px-6 md:px-16 text-center">
          <ScrollReveal>
            <SectionHeading
              label={copy?.bridgeLabel || "Where I'm Headed"}
              heading={copy?.bridgeHeading || "Bridging AI & Marketing"}
              center
              className="mb-0"
            />
            {copy?.bridgeBody && copy.bridgeBody.length > 0 ? (
              <div className="text-[#757575] space-y-4 max-w-2xl mx-auto mb-10">
                <PortableText value={copy.bridgeBody} />
              </div>
            ) : (
              <>
                <p className="font-[family-name:var(--font-display)] text-base md:text-lg font-light text-[#757565] leading-relaxed max-w-2xl mx-auto mb-4">
                  I&apos;m actively exploring how artificial intelligence can transform
                  marketing workflows — from content generation and personalization
                  to campaign optimization and predictive analytics.
                </p>
                <p className="font-[family-name:var(--font-display)] text-base md:text-lg font-light text-[#757575] leading-relaxed max-w-2xl mx-auto mb-10">
                  The lines between creative, technical, and strategic work are
                  blurring. I want to be at the front of that curve.
                </p>
              </>
            )}
            <Link
              href={copy?.bridgeCtaLink || "/contact"}
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#f55733] text-white rounded-full text-sm font-bold hover:bg-[#d94a2b] transition-all hover:shadow-lg hover:shadow-[#f55733]/20"
            >
              {copy?.bridgeCtaText || "Let's Talk"}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
