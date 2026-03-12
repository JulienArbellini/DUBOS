import { defineField, defineType } from "sanity";

export const globalSettings = defineType({
  name: "globalSettings",
  title: "Global Settings",
  type: "document",
  fields: [
    defineField({ name: "siteName", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "siteDescription", type: "text", rows: 3 }),
    defineField({ name: "logoTop", type: "string" }),
    defineField({ name: "logoBottom", type: "string" }),
    defineField({ name: "heroTagline", type: "string" }),
    defineField({
      name: "navLinks",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "label", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "href", type: "string", validation: (rule) => rule.required() }),
          ],
        },
      ],
    }),
    defineField({
      name: "socialLinks",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "label", type: "string" }),
            defineField({ name: "url", type: "url" }),
          ],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "siteName",
      subtitle: "siteDescription",
    },
  },
});
