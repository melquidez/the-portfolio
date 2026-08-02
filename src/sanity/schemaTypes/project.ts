import { defineType, defineField } from "sanity";

/**
 * Case study / portfolio project.
 * Mirrors the fields currently hardcoded in `src/app/projects/[slug]/page.tsx`.
 */
export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      description: "e.g. Marketing, Web design, Branding, Development",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "color",
      title: "Accent color (hex)",
      type: "string",
      description: "Accent color used for labels & hover, e.g. #f55733",
      validation: (Rule) =>
        Rule.regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/).error(
          "Must be a hex color like #f55733",
        ),
    }),
    defineField({
      name: "subtitle",
      title: "Subtitle / tagline",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "Short description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "heroImage",
      title: "Hero image",
      type: "image",
      description: "Upload or pick the project cover / hero image.",
      options: { hotspot: true },
      fields: [
        {
          name: "alt",
          title: "Alt text",
          type: "string",
        },
      ],
    }),
    defineField({
      name: "client",
      title: "Client",
      type: "string",
    }),
    defineField({
      name: "industry",
      title: "Industry",
      type: "string",
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "string",
    }),
    defineField({
      name: "duration",
      title: "Duration",
      type: "string",
      description: "e.g. 4 weeks",
    }),
    defineField({
      name: "objective",
      title: "Objective",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "challenge",
      title: "Challenge",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "result",
      title: "Result",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "resultStat",
      title: "Key result stat",
      type: "string",
      description: "e.g. 1,200+ waitlist signups in 10 days",
    }),
    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      description: "Show in the featured sticky-scroll stack on the home page.",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Sort order",
      type: "number",
      description: "Lower = appears first. Only applies within its list.",
    }),
  ],
  preview: {
    select: {
      title: "title",
      category: "category",
      media: "heroImage",
    },
    prepare({ title, category, media }) {
      return {
        title: title ?? "Untitled project",
        subtitle: category,
        media,
      };
    },
  },
});
