import type { PortfolioCategory } from "@/lib/content-types";

export const SITE_BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://www.antoine-music.com";

export const BLOG_BASE_PATH = "/blog";
export const POST_BASE_PATH = "/post";

export const SINGLETON_PAGE_SLUGS = {
  bio: "album-resviews",
  services: "services-5",
} as const;

export const PORTFOLIO_PAGE_FILTERS: Record<string, PortfolioCategory | "all"> = {
  "projects-8": "all",
  "projects-8-1": "jazz-records",
  "projects-8-2": "musique-image",
};

export const MUSIC_TRACK_SLUGS = [
  "pédagogie",
  "backing-tracks",
  "real-book",
  "old-devil-moon",
  "silent-night",
  "have-you-met-miss-jones",
  "boogie-down",
  "groovin-high",
  "exercices",
] as const;

export const STATIC_COMPATIBLE_ROUTES = [
  "/",
  "/home",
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
] as const;

export const STATIC_GENERATED_SINGLE_SEGMENT_SLUGS = [
  SINGLETON_PAGE_SLUGS.bio,
  SINGLETON_PAGE_SLUGS.services,
  ...Object.keys(PORTFOLIO_PAGE_FILTERS),
  ...MUSIC_TRACK_SLUGS,
] as const;
