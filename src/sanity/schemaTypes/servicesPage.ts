import { defineType, defineField } from "sanity";

/**
 * Singleton document (_id: "servicesPage") holding editable copy for the
 * Services page sections that aren't already covered by the CMS — the
 * "What I Offer" section header and the "AI & Tech Bridge" call-to-action.
 *
 * The service cards themselves come from `service` documents; the page hero
 * comes from `pageMetadata`. This doc fills in the remaining static copy.
 */
export const servicesPage = defineType({
  name: "servicesPage",
  title: "Services Page",
  type: "document",
  fields: [
    // ── What We Offer section ──────────────────────────────────
    defineField({
      name: "offerLabel",
      title: "Offer section — label",
      type: "string",
      initialValue: "What I Offer",
    }),
    defineField({
      name: "offerHeading",
      title: "Offer section — heading",
      type: "string",
      initialValue: "Capabilities Across the Full Spectrum",
    }),
    defineField({
      name: "offerSubheading",
      title: "Offer section — subheading",
      type: "text",
      rows: 4,
    }),

    // ── AI & Tech Bridge / Where I'm Headed section ────────────
    defineField({
      name: "bridgeLabel",
      title: "AI & Tech Bridge — label",
      type: "string",
      initialValue: "Where I'm Headed",
    }),
    defineField({
      name: "bridgeHeading",
      title: "AI & Tech Bridge — heading",
      type: "string",
      initialValue: "Bridging AI & Marketing",
    }),
    defineField({
      name: "bridgeBody",
      title: "AI & Tech Bridge — body",
      type: "array",
      of: [{ type: "block" }],
      description: "One or more short paragraphs.",
    }),
    defineField({
      name: "bridgeCtaText",
      title: "AI & Tech Bridge — button text",
      type: "string",
      initialValue: "Let's Talk",
    }),
    defineField({
      name: "bridgeCtaLink",
      title: "AI & Tech Bridge — button link",
      type: "string",
      initialValue: "/contact",
      description: "Internal path or full URL.",
    }),
  ],
  preview: {
    select: { title: "offerHeading", subtitle: "bridgeHeading" },
  },
});
