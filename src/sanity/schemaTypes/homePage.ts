import { defineField, defineType } from "sanity";

export const homePage = defineType({
  name: "homePage",
  title: "Home Page",
  type: "document",
  fields: [
    defineField({ name: "heroTitle", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "heroSubtitle", type: "string" }),
    defineField({ name: "heroDescription", type: "text", rows: 4 }),
    defineField({
      name: "featuredPortfolioSlugs",
      title: "Featured Portfolio Slugs",
      type: "array",
      of: [{ type: "string" }],
    }),
  ],
  preview: {
    select: {
      title: "heroTitle",
      subtitle: "heroSubtitle",
    },
  },
});
