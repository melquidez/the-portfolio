import { defineType, defineField } from "sanity";

/**
 * Singleton document (_id: "howWeWork") holding the "How We Work" process
 * section — shared by BOTH the homepage and the Services page.
 *
 * Contains the section header copy and an ordered, reorderable array of
 * process steps. Editing here updates the section everywhere it's used.
 */
export const howWeWork = defineType({
  name: "howWeWork",
  title: "How We Work (Process)",
  type: "document",
  fields: [
    // ── Section header ──────────────────────────────────────────
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      initialValue: "How We Work",
      description: "Small eyebrow label above the heading.",
    }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      initialValue: "Strategic Steps to Impactful Results",
    }),
    defineField({
      name: "subheading",
      title: "Subheading",
      type: "text",
      rows: 3,
      initialValue:
        "From initial conversation to long-term success — our proven process ensures every project is built on strategy, creativity, and precision.",
    }),

    // ── Process steps ───────────────────────────────────────────
    defineField({
      name: "steps",
      title: "Process steps",
      type: "array",
      of: [
        {
          type: "object",
          name: "step",
          title: "Step",
          fields: [
            { name: "number", title: "Number", type: "string", description: 'e.g. "01"' },
            { name: "title", title: "Title", type: "string" },
            { name: "description", title: "Description", type: "text", rows: 5 },
            {
              name: "details",
              title: "Detail bullets",
              type: "array",
              of: [{ type: "string" }],
            },
            { name: "accent", title: "Accent color", type: "string", initialValue: "#f55733" },
            { name: "image", title: "Image", type: "image", options: { hotspot: true } },
          ],
        },
      ],
    }),
  ],
  preview: {
    select: { title: "heading", subtitle: "label" },
  },
});
