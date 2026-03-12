export type SocialLink = {
  label: string;
  url: string;
};

export type NavLink = {
  label: string;
  href: string;
};

export type GlobalSettings = {
  siteName: string;
  siteDescription: string;
  logoTop: string;
  logoBottom: string;
  heroTagline: string;
  navLinks: NavLink[];
  socialLinks: SocialLink[];
};

export type HomePage = {
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  featuredPortfolioSlugs: string[];
};

export type BioPage = {
  title: string;
  intro: string;
  body: string[];
  heroImageUrl?: string;
};

export type ServiceItem = {
  title: string;
  description: string;
};

export type ServicesPage = {
  title: string;
  intro: string;
  services: ServiceItem[];
  ctaTitle: string;
};

export type ContactSettings = {
  recipientEmail: string;
  publicEmail: string;
  phone?: string;
  socials: SocialLink[];
};

export type PortfolioCategory = "jazz-records" | "musique-image";

export type PortfolioItem = {
  _id: string;
  title: string;
  slug: string;
  category: PortfolioCategory;
  summary: string;
  credits: string[];
  imageUrl?: string;
  videoUrl?: string;
};

export type MusicResource = {
  label: string;
  url?: string;
};

export type MusicTrack = {
  _id: string;
  title: string;
  slug: string;
  description: string;
  body: string[];
  embedUrl?: string;
  resources: MusicResource[];
};

export type BlogPost = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  seoDescription: string;
  publishedAt: string;
  author: string;
  categories: string[];
  readingTimeMinutes: number;
  coverImageUrl?: string;
  body: Array<
    | string
    | {
        _type?: string;
        children?: Array<{ text?: string }>;
      }
  >;
};
