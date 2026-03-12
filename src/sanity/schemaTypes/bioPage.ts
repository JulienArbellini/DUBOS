import { defineField, defineType } from "sanity";

export const bioPage = defineType({
  name: "bioPage",
  title: "Bio Page",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "intro", type: "text", rows: 3 }),
    defineField({ name: "heroImageUrl", type: "url" }),
    defineField({
      name: "body",
      type: "array",
      of: [{ type: "block" }],
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "intro",
    },
  },
});
