import { defineType, defineField } from "sanity";

/**
 * Singleton (single document) holding site-wide editable copy:
 * contact email, about blurb, etc. Use `_id: "siteSettings"`.
 */
export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "siteName",
      title: "Site name",
      type: "string",
      initialValue: "MELQUIDEZ",
    }),
    defineField({
      name: "contactEmail",
      title: "Contact email",
      type: "string",
    }),
    defineField({
      name: "tagline",
      title: "Tagline",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "aboutTeaser",
      title: "About teaser",
      type: "text",
      rows: 4,
      description: "Short about blurb used on the home page.",
    }),
  ],
});
