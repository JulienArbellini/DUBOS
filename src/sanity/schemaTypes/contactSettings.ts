import { defineField, defineType } from "sanity";

export const contactSettings = defineType({
  name: "contactSettings",
  title: "Contact Settings",
  type: "document",
  fields: [
    defineField({ name: "recipientEmail", type: "string", validation: (rule) => rule.required().email() }),
    defineField({ name: "publicEmail", type: "string", validation: (rule) => rule.required().email() }),
    defineField({ name: "phone", type: "string" }),
    defineField({
      name: "socials",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "label", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "url", type: "url", validation: (rule) => rule.required() }),
          ],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "publicEmail",
      subtitle: "recipientEmail",
    },
  },
});
