import { describe, expect, it } from "vitest";
import {
  STATIC_COMPATIBLE_ROUTES,
  STATIC_GENERATED_SINGLE_SEGMENT_SLUGS,
} from "@/lib/site-routes";

describe("legacy routes coverage", () => {
  it("contains key historical public routes", () => {
    const expected = [
      "/",
      "/services-5",
      "/projects-8",
      "/projects-8-1",
      "/projects-8-2",
      "/pédagogie",
      "/backing-tracks",
      "/album-resviews",
      "/real-book",
      "/old-devil-moon",
      "/silent-night",
      "/have-you-met-miss-jones",
      "/boogie-down",
      "/groovin-high",
      "/exercices",
      "/blog",
      "/blog/categories/jazz",
      "/blog/categories/histoires-et-anecdotes",
      "/blog/categories/mao",
    ];

    for (const route of expected) {
      expect(STATIC_COMPATIBLE_ROUTES).toContain(route);
    }
  });

  it("exposes static generated single segment slugs", () => {
    expect(STATIC_GENERATED_SINGLE_SEGMENT_SLUGS).toContain("services-5");
    expect(STATIC_GENERATED_SINGLE_SEGMENT_SLUGS).toContain("album-resviews");
    expect(STATIC_GENERATED_SINGLE_SEGMENT_SLUGS).toContain("pédagogie");
  });
});
