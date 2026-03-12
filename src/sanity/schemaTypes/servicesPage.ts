import { defineField, defineType } from "sanity";

export const servicesPage = defineType({
  name: "servicesPage",
  title: "Services Page",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "intro", type: "text", rows: 3 }),
    defineField({
      name: "services",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "description", type: "text", rows: 3 }),
          ],
        },
      ],
    }),
    defineField({ name: "ctaTitle", type: "string" }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "intro",
    },
  },
});
