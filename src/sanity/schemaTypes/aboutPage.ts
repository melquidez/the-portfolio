import { defineType, defineField } from "sanity";

/**
 * Singleton document (_id: "aboutPage") holding ALL editable content for the
 * About page: hero, Who-I-Am, My Journey timeline (milestones), Skills, and
 * Philosophy. Keeps the entire About page editable from one place.
 */
export const aboutPage = defineType({
  name: "aboutPage",
  title: "About Page",
  type: "document",
  fields: [
    // ── Hero ────────────────────────────────────────────────────
    defineField({
      name: "heroHeading",
      title: "Hero heading",
      type: "string",
      initialValue: "about",
      description: "The big # heading shown on the scroll doors.",
    }),
    defineField({
      name: "heroTagline",
      title: "Hero tagline",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "heroBgImage",
      title: "Hero background image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "heroHashColor",
      title: "Hero # color",
      type: "string",
      initialValue: "#f55733",
      description: "Color of the # symbol. Hex value, e.g. #f55733.",
    }),

    // ── Who I Am ────────────────────────────────────────────────
    defineField({
      name: "whoAmILabel",
      title: "Who-I-Am label",
      type: "string",
      initialValue: "Who I Am",
      description: "Small section eyebrow label.",
    }),
    defineField({
      name: "whoAmIHeading",
      title: "Who-I-Am heading",
      type: "string",
      initialValue: "Creative. Developer. Growth Strategist.",
    }),
    defineField({
      name: "whoAmIImage",
      title: "Who-I-Am image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "whoAmIBody",
      title: "Who-I-Am body",
      type: "array",
      of: [{ type: "block" }],
      description: "The short story paragraphs.",
    }),
    defineField({
      name: "stats",
      title: "Stats row",
      type: "array",
      of: [
        {
          type: "object",
          name: "stat",
          fields: [
            { name: "label", title: "Label", type: "string" },
            { name: "value", title: "Value", type: "number" },
            { name: "suffix", title: "Suffix", type: "string" },
          ],
        },
      ],
    }),

    // ── My Journey (milestones) ─────────────────────────────────
    defineField({
      name: "journeyLabel",
      title: "Journey label",
      type: "string",
      initialValue: "My Journey",
    }),
    defineField({
      name: "journeyHeading",
      title: "Journey heading",
      type: "string",
      initialValue: "A Decade of Making Things",
    }),
    defineField({
      name: "journeySubheading",
      title: "Journey subheading",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "milestones",
      title: "Milestones (timeline)",
      type: "array",
      of: [
        {
          type: "object",
          name: "milestone",
          title: "Milestone",
          fields: [
            { name: "date", title: "Date range", type: "string" },
            { name: "title", title: "Title", type: "string" },
            { name: "desc", title: "Description", type: "text", rows: 5 },
            { name: "image", title: "Image", type: "image", options: { hotspot: true } },
            { name: "accent", title: "Accent color", type: "string", initialValue: "#f55733" },
            {
              name: "tags",
              title: "Tags",
              type: "array",
              of: [{ type: "string" }],
            },
            {
              name: "projects",
              title: "Featured projects",
              type: "array",
              of: [{ type: "reference", to: [{ type: "project" }] }],
              description: "Optional featured-work cards linked to project pages.",
            },
          ],
        },
      ],
    }),

    // ── Specialties / Skills ────────────────────────────────────
    defineField({
      name: "specialtiesLabel",
      title: "Specialties label",
      type: "string",
      initialValue: "What I Do",
    }),
    defineField({
      name: "specialtiesHeading",
      title: "Specialties heading",
      type: "string",
      initialValue: "Skills Across the Full Spectrum",
    }),
    defineField({
      name: "specialtiesSubheading",
      title: "Specialties subheading",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "specialties",
      title: "Specialties",
      type: "array",
      of: [
        {
          type: "object",
          name: "specialty",
          title: "Specialty",
          fields: [
            { name: "title", title: "Title", type: "string" },
            { name: "desc", title: "Description", type: "text", rows: 4 },
            {
              name: "iconName",
              title: "Icon",
              type: "string",
              options: {
                list: [
                  { title: "Print", value: "print" },
                  { title: "Code", value: "code" },
                  { title: "Growth", value: "growth" },
                  { title: "AI", value: "ai" },
                ],
              },
            },
            { name: "color", title: "Accent color", type: "string", initialValue: "#f55733" },
          ],
        },
      ],
    }),

    // ── Philosophy ──────────────────────────────────────────────
    defineField({
      name: "philosophyLabel",
      title: "Philosophy label",
      type: "string",
      initialValue: "My Philosophy",
    }),
    defineField({
      name: "philosophyHeading1",
      title: "Philosophy heading line 1",
      type: "string",
      initialValue: "Design without strategy is decoration.",
    }),
    defineField({
      name: "philosophyHeading2",
      title: "Philosophy heading line 2",
      type: "string",
      initialValue: "Strategy without execution is theory.",
    }),
    defineField({
      name: "philosophyBody",
      title: "Philosophy body",
      type: "array",
      of: [{ type: "block" }],
      description: "One or more paragraphs.",
    }),
  ],
  preview: {
    select: { title: "heroHeading", subtitle: "heroTagline" },
  },
});
