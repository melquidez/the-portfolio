import Image from "next/image";
import { PortableText } from "@portabletext/react";
import ScrollReveal from "@/components/ScrollReveal";
import ScrollJackHero from "@/components/ScrollJackHero";
import SectionHeading from "@/components/SectionHeading";
import DecoBlob from "@/components/DecoBlob";
import StatsRow from "@/components/StatsRow";
import JourneyTimeline from "@/components/about/JourneyTimeline";
import SpecialtyGrid from "@/components/about/SpecialtyGrid";
import { fetchSanity } from "@/lib/sanity";
import { aboutPageQuery } from "@/lib/queries";
import { resolveImage } from "@/lib/image";
import type { AboutPageData } from "@/lib/types";
import type { Metadata } from "next";
import { pageMetadataQuery } from "@/lib/queries";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const meta = await fetchSanity(pageMetadataQuery, { slug: "about" });
  return buildPageMetadata(meta as never, {
    description:
      "About Melquidez Lazaro — designer, full-stack developer, and growth strategist bridging design, code, and brand strategy.",
  }, undefined, "/about");
}

export default async function AboutPage() {
  const page = await fetchSanity<AboutPageData | null>(aboutPageQuery);

  // Fallbacks mirror the previous hardcoded content so the page never breaks
  // if a field is empty.
  const hero = {
    heading: page?.heroHeading || "about",
    tagline:
      page?.heroTagline ||
      "A designer who learned to code. A developer who learned to market. A builder at heart.",
    bgImage:
      page?.heroBgImage
        ? resolveImage(page.heroBgImage)
        : "/assets/images/29amBkkRhwTMnqGwWbRkfjBNCI_fb9f.jpg",
    hashColor: page?.heroHashColor || "#f55733",
  };

  const whoAmIImage =
    page?.whoAmIImage
      ? resolveImage(page.whoAmIImage)
      : "/assets/images/xmKml0E7v2iBI4zbbj0yVccaQwg_2463.jpeg";

  const milestones = page?.milestones || [];
  const specialties = page?.specialties || [];
  const stats =
    page?.stats
      ?.filter((s) => s.label && typeof s.target === "number")
      .map((s) => ({
        label: s.label as string,
        target: s.target as number,
        suffix: s.suffix || "",
      })) || [];

  return (
    <div className="bg-[#fcfcfc]">
      <ScrollJackHero
        bgImage={hero.bgImage}
        tagline={hero.tagline}
        heading={hero.heading}
        hashColor={hero.hashColor}
      />

      {/* ===== WHO I AM ===== */}
      <section className="py-20 md:py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <ScrollReveal>
            <SectionHeading
              label={page?.whoAmILabel || "Who I Am"}
              heading={page?.whoAmIHeading || "Creative. Developer. Growth Strategist."}
              headingSize="lg"
              className="mb-16"
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <ScrollReveal direction="left">
              <div className="relative w-full aspect-[1/1] rounded-3xl overflow-hidden shadow-xl shadow-black/5">
                <Image
                  src={whoAmIImage}
                  alt="MELQUIDEZ Studio"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-[2px] bg-[#f55733]" />
                <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#333] uppercase tracking-wider">
                  My story
                </span>
              </div>

              {page?.whoAmIBody && page.whoAmIBody.length > 0 ? (
                <div className="text-body space-y-6 [&_strong]:font-bold">
                  <PortableText value={page.whoAmIBody} />
                </div>
              ) : (
                <p className="text-body mb-8">
                  I&apos;m <strong>Melquidez Lazaro</strong> — a multi-disciplinary
                  professional bridging design, code, marketing, and AI.
                </p>
              )}

              {stats.length > 0 && <StatsRow stats={stats} />}
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== MY JOURNEY ===== */}
      <section className="py-20 md:py-28 bg-[#fcfcfc] relative overflow-hidden">
        <DecoBlob size="w-[300px] h-[300px]" position="left-[-100px] bottom-1/3" color="bg-[#f55733]" />
        <DecoBlob size="w-[200px] h-[200px]" position="right-[-50px] top-1/4" color="bg-[#5b7cfa]" />

        <div className="relative max-w-6xl mx-auto px-6 md:px-16">
          <ScrollReveal>
            <SectionHeading
              label={page?.journeyLabel || "My Journey"}
              heading={page?.journeyHeading || "A Decade of Making Things"}
              subheading={
                page?.journeySubheading ||
                "My path wasn't linear. It was driven by pure curiosity — from HTML in Notepad to Photoshop freelancing, from printing presses to full-time marketing, always chasing the question: \"How does this work, and how can I use it?\""
              }
              className="mb-16 md:mb-20"
            />
          </ScrollReveal>

          {milestones.length > 0 ? (
            <JourneyTimeline milestones={milestones} />
          ) : (
            <p className="text-center text-[#757575]">
              Journey milestones coming soon.
            </p>
          )}
        </div>
      </section>

      {/* ===== SKILLS & SPECIALTIES ===== */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <ScrollReveal>
            <SectionHeading
              label={page?.specialtiesLabel || "What I Do"}
              heading={page?.specialtiesHeading || "Skills Across the Full Spectrum"}
              subheading={
                page?.specialtiesSubheading ||
                "I don't fit neatly into a single box. That's the point. These are the disciplines I move between — and the connections between them are where the real value lives."
              }
              className="mb-16"
            />
          </ScrollReveal>

          {specialties.length > 0 ? (
            <SpecialtyGrid specialties={specialties} />
          ) : (
            <p className="text-center text-[#757575]">Specialties coming soon.</p>
          )}
        </div>
      </section>

      {/* ===== PHILOSOPHY ===== */}
      <section className="py-20 md:py-28 bg-[#fcfcfc]">
        <div className="max-w-4xl mx-auto px-6 md:px-16 text-center">
          <ScrollReveal>
            <p className="section-label flex items-center justify-center gap-2 mb-3">
              <span className="section-braces">{`{`}</span>
              {page?.philosophyLabel || "My Philosophy"}
              <span className="section-braces">{`}`}</span>
            </p>
            <h2 className="section-heading mb-8">
              {page?.philosophyHeading1 || "Design without strategy is decoration."}{" "}
              <br />
              {page?.philosophyHeading2 || "Strategy without execution is theory."}
            </h2>
            {page?.philosophyBody && page.philosophyBody.length > 0 ? (
              <div className="text-[#757575] space-y-4 max-w-2xl mx-auto">
                <PortableText value={page.philosophyBody} />
              </div>
            ) : (
              <p className="font-[family-name:var(--font-display)] text-base md:text-lg font-light text-[#757575] leading-relaxed max-w-2xl mx-auto">
                I believe the best work comes from understanding the full picture —
                not just one corner of it. That&apos;s why I never stopped learning.
                Every new skill I pick up makes the rest of my toolkit stronger.
              </p>
            )}
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
