import { defineType, defineField } from "sanity";

/**
 * Singleton document (_id: "homePage") holding editable homepage content:
 * the hero text and the hero videos (desktop landscape + mobile vertical).
 *
 * Video assets are Sanity `file` assets (heroVideoDesktop / heroVideoMobile),
 * streamed from Sanity's CDN and picked by breakpoint in the Hero component.
 */
export const homePage = defineType({
  name: "homePage",
  title: "Home Page",
  type: "document",
  fields: [
    // ── Hero text ───────────────────────────────────────────────
    defineField({
      name: "heroKicker",
      title: "Hero kicker",
      type: "string",
      initialValue: "Creative · Developer · Growth Strategist",
      description: "Small eyebrow line above the heading.",
    }),
    defineField({
      name: "heroHeading",
      title: "Hero heading",
      type: "string",
      initialValue: "melquidez",
      description: "The big wordmark. The accent dot is added automatically in code.",
    }),
    defineField({
      name: "heroSubtitle",
      title: "Hero subtitle",
      type: "text",
      rows: 2,
      initialValue:
        "Bridging design, code, and brand strategy to build digital experiences that actually move businesses forward.",
    }),
    defineField({
      name: "heroPoster",
      title: "Hero poster",
      type: "image",
      options: { hotspot: true },
      description: "Fallback frame shown while the video loads.",
    }),

    // ── Hero videos ─────────────────────────────────────────────
    defineField({
      name: "heroVideoDesktop",
      title: "Hero video — desktop (landscape)",
      type: "file",
      options: { accept: "video/mp4" },
      description: "Landscape video (e.g. 1280×720) shown on desktop.",
    }),
    defineField({
      name: "heroVideoMobile",
      title: "Hero video — mobile (vertical)",
      type: "file",
      options: { accept: "video/mp4" },
      description: "Vertical video (e.g. 720×1280) shown on mobile.",
    }),
  ],
  preview: {
    select: { title: "heroHeading", subtitle: "heroSubtitle" },
  },
});
