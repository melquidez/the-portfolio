import { defineType, defineField } from "sanity";

/** A service offering, mirroring `src/lib/services.tsx`. */
export const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    defineField({
      name: "order",
      title: "Sort order",
      type: "number",
      description: "Lower = appears first.",
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Subtitle",
      type: "string",
      description: "e.g. Identity & Production",
    }),
    defineField({
      name: "color",
      title: "Accent color (hex)",
      type: "string",
      validation: (Rule) =>
        Rule.regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/).error(
          "Must be a hex color like #f55733",
        ),
    }),
    defineField({
      name: "desc",
      title: "Description",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "skills",
      title: "Skills",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "iconName",
      title: "Icon",
      type: "string",
      description: 'Key of the icon to render: "branding" | "web" | "dev" | "growth".',
      options: {
        list: [
          { title: "Branding & Print", value: "branding" },
          { title: "Web Design & UI/UX", value: "web" },
          { title: "Full-Stack Development", value: "dev" },
          { title: "Growth Marketing", value: "growth" },
        ],
      },
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "subtitle" },
  },
});
