import { groq } from "next-sanity";

export const globalSettingsQuery = groq`
  *[_type == "globalSettings"][0] {
    siteName,
    siteDescription,
    logoTop,
    logoBottom,
    heroTagline,
    navLinks,
    socialLinks
  }
`;

export const homePageQuery = groq`
  *[_type == "homePage"][0] {
    heroTitle,
    heroSubtitle,
    heroDescription,
    featuredPortfolioSlugs
  }
`;

export const bioPageQuery = groq`
  *[_type == "bioPage"][0] {
    title,
    intro,
    body,
    heroImageUrl
  }
`;

export const servicesPageQuery = groq`
  *[_type == "servicesPage"][0] {
    title,
    intro,
    services,
    ctaTitle
  }
`;

export const contactSettingsQuery = groq`
  *[_type == "contactSettings"][0] {
    recipientEmail,
    publicEmail,
    phone,
    socials
  }
`;

export const portfolioItemsQuery = groq`
  *[_type == "portfolioItem"] | order(title asc) {
    _id,
    title,
    "slug": slug.current,
    category,
    summary,
    credits,
    imageUrl,
    videoUrl
  }
`;

export const musicTrackBySlugQuery = groq`
  *[_type == "musicTrack" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    description,
    body,
    embedUrl,
    resources
  }
`;

export const allMusicTracksQuery = groq`
  *[_type == "musicTrack"] | order(title asc) {
    _id,
    title,
    "slug": slug.current,
    description,
    body,
    embedUrl,
    resources
  }
`;

export const blogPostsQuery = groq`
  *[_type == "blogPost"] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    seoDescription,
    publishedAt,
    author,
    categories,
    readingTimeMinutes,
    coverImageUrl,
    body
  }
`;

export const blogPostBySlugQuery = groq`
  *[_type == "blogPost" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    seoDescription,
    publishedAt,
    author,
    categories,
    readingTimeMinutes,
    coverImageUrl,
    body
  }
`;
