import type {
  BioPage,
  BlogPost,
  ContactSettings,
  GlobalSettings,
  HomePage,
  MusicTrack,
  PortfolioItem,
  ServicesPage,
} from "@/lib/content-types";
import {
  fallbackBioPage,
  fallbackBlogCategories,
  fallbackBlogPosts,
  fallbackContactSettings,
  fallbackGlobalSettings,
  fallbackHomePage,
  fallbackMusicTracks,
  fallbackPortfolioItems,
  fallbackServicesPage,
} from "@/lib/fallback-content";
import {
  allMusicTracksQuery,
  bioPageQuery,
  blogPostBySlugQuery,
  blogPostsQuery,
  contactSettingsQuery,
  globalSettingsQuery,
  homePageQuery,
  musicTrackBySlugQuery,
  portfolioItemsQuery,
  servicesPageQuery,
} from "@/lib/sanity/queries";
import { getSanityClient } from "@/lib/sanity/client";

const SANITY_REVALIDATE_SECONDS = 120;

async function sanityFetch<T>(
  query: string,
  preview: boolean,
  params?: Record<string, unknown>,
): Promise<T | null> {
  const client = getSanityClient(preview);
  if (!client) {
    return null;
  }

  try {
    const data = await client.fetch<T>(query, params ?? {}, {
      next: { revalidate: preview ? 0 : SANITY_REVALIDATE_SECONDS },
    });
    return data;
  } catch {
    return null;
  }
}

export async function getGlobalSettings(preview = false): Promise<GlobalSettings> {
  const fromSanity = await sanityFetch<GlobalSettings>(
    globalSettingsQuery,
    preview,
  );
  return fromSanity ?? fallbackGlobalSettings;
}

export async function getHomePage(preview = false): Promise<HomePage> {
  const fromSanity = await sanityFetch<HomePage>(homePageQuery, preview);
  return fromSanity ?? fallbackHomePage;
}

export async function getBioPage(preview = false): Promise<BioPage> {
  const fromSanity = await sanityFetch<BioPage>(bioPageQuery, preview);
  return fromSanity ?? fallbackBioPage;
}

export async function getServicesPage(preview = false): Promise<ServicesPage> {
  const fromSanity = await sanityFetch<ServicesPage>(servicesPageQuery, preview);
  return fromSanity ?? fallbackServicesPage;
}

export async function getContactSettings(
  preview = false,
): Promise<ContactSettings> {
  const fromSanity = await sanityFetch<ContactSettings>(
    contactSettingsQuery,
    preview,
  );
  return fromSanity ?? fallbackContactSettings;
}

export async function getPortfolioItems(
  preview = false,
): Promise<PortfolioItem[]> {
  const fromSanity = await sanityFetch<PortfolioItem[]>(
    portfolioItemsQuery,
    preview,
  );
  return fromSanity?.length ? fromSanity : fallbackPortfolioItems;
}

export async function getMusicTracks(preview = false): Promise<MusicTrack[]> {
  const fromSanity = await sanityFetch<MusicTrack[]>(allMusicTracksQuery, preview);
  return fromSanity?.length ? fromSanity : fallbackMusicTracks;
}

export async function getMusicTrackBySlug(
  slug: string,
  preview = false,
): Promise<MusicTrack | null> {
  const fromSanity = await sanityFetch<MusicTrack>(
    musicTrackBySlugQuery,
    preview,
    { slug },
  );

  if (fromSanity) {
    return fromSanity;
  }

  return fallbackMusicTracks.find((track) => track.slug === slug) ?? null;
}

export async function getBlogPosts(preview = false): Promise<BlogPost[]> {
  const fromSanity = await sanityFetch<BlogPost[]>(blogPostsQuery, preview);
  return fromSanity?.length ? fromSanity : fallbackBlogPosts;
}

export async function getBlogPostBySlug(
  slug: string,
  preview = false,
): Promise<BlogPost | null> {
  const fromSanity = await sanityFetch<BlogPost>(blogPostBySlugQuery, preview, {
    slug,
  });

  if (fromSanity) {
    return fromSanity;
  }

  return fallbackBlogPosts.find((post) => post.slug === slug) ?? null;
}

export async function getBlogCategoryList(preview = false) {
  const posts = await getBlogPosts(preview);
  const categoryMap = new Map<string, string>();

  for (const post of posts) {
    for (const category of post.categories) {
      const slug = toSlug(category);
      if (!categoryMap.has(slug)) {
        categoryMap.set(slug, toTitle(category));
      }
    }
  }

  for (const category of fallbackBlogCategories) {
    if (!categoryMap.has(category.slug)) {
      categoryMap.set(category.slug, category.title);
    }
  }

  return [...categoryMap.entries()].map(([slug, title]) => ({ slug, title }));
}

export function toSlug(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function toTitle(value: string): string {
  if (!value) {
    return value;
  }

  return value
    .split(/[-_ ]+/)
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(" ");
}
