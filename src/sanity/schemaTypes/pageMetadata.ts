import { defineType, defineField } from "sanity";

/**
 * Editable SEO + social metadata for a static page.
 * One document per page, keyed by `slug` (home | about | services | projects | contact | blog).
 *
 * Wire into a page via generateMetadata: fetch the matching doc and return
 * title/description plus Open Graph / Twitter / Facebook meta.
 */
export const pageMetadata = defineType({
  name: "pageMetadata",
  title: "Page Metadata (SEO & Social)",
  type: "document",
  fields: [
    defineField({
      name: "slug",
      title: "Page",
      type: "string",
      options: {
        list: [
          { title: "Home", value: "home" },
          { title: "About", value: "about" },
          { title: "Services", value: "services" },
          { title: "Projects", value: "projects" },
          { title: "Blog", value: "blog" },
          { title: "Contact", value: "contact" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    // ── Browser tab / SEO ────────────────────────────────────────
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "Shown in the browser tab and search results.",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      description: "The meta description shown in search results (≈155 chars).",
    }),
    // ── Open Graph / Social (Facebook, LinkedIn, X, etc.) ────────
    defineField({
      name: "ogTitle",
      title: "Social title",
      type: "string",
      description: "Title shown when shared on Facebook/LinkedIn/X. Defaults to the page title.",
    }),
    defineField({
      name: "ogDescription",
      title: "Social description",
      type: "text",
      rows: 3,
      description: "Description shown when shared. Defaults to the meta description.",
    }),
    defineField({
      name: "ogImage",
      title: "Social share image",
      type: "image",
      options: { hotspot: true },
      description: '1200×630 recommended. Used for Facebook, LinkedIn, X/Twitter cards.',
    }),
    // ── Page hero (door-scroll hero) ─────────────────────────────
    // Blog deliberately has NO hero — leave these blank for the "blog" doc.
    defineField({
      name: "heroHeading",
      title: "Hero heading",
      type: "string",
      description: "The big # heading (e.g. \"about\", \"services\"). Shown on the scroll doors.",
    }),
    defineField({
      name: "heroTagline",
      title: "Hero tagline",
      type: "text",
      rows: 2,
      description: "The tagline that fades in over the hero image.",
    }),
    defineField({
      name: "heroBgImage",
      title: "Hero background image",
      type: "image",
      options: { hotspot: true },
      description: "Background image behind the doors.",
    }),
    defineField({
      name: "heroHashColor",
      title: "Hero # color",
      type: "string",
      initialValue: "#f55733",
      description: "Color of the # symbol. Hex value, e.g. #f55733.",
    }),
  ],
  preview: {
    select: { title: "slug", media: "ogImage" },
  },
});
