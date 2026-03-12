import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { draftMode } from "next/headers";
import { ContactForm } from "@/components/contact-form";
import { MusicTrackView } from "@/components/music-track-view";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { RichBody } from "@/components/rich-body";
import {
  getBioPage,
  getMusicTrackBySlug,
  getPortfolioItems,
  getServicesPage,
} from "@/lib/content";
import {
  PORTFOLIO_PAGE_FILTERS,
  SINGLETON_PAGE_SLUGS,
  STATIC_GENERATED_SINGLE_SEGMENT_SLUGS,
} from "@/lib/site-routes";

const portfolioPageMeta: Record<string, { title: string; description: string }> = {
  "projects-8": {
    title: "MUSIC",
    description: "Music de Antoine Dubos",
  },
  "projects-8-1": {
    title: "Jazz records",
    description: "Enregistrements jazz de Antoine Dubos",
  },
  "projects-8-2": {
    title: "Musique a l'image",
    description: "Soundtracks de Antoine Dubos",
  },
};

type SlugPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return STATIC_GENERATED_SINGLE_SEGMENT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: SlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const preview = (await draftMode()).isEnabled;

  if (slug === SINGLETON_PAGE_SLUGS.bio) {
    const bio = await getBioPage(preview);
    return {
      title: "BIO",
      description: bio.intro,
    };
  }

  if (slug === SINGLETON_PAGE_SLUGS.services) {
    const services = await getServicesPage(preview);
    return {
      title: "Services",
      description: services.intro,
    };
  }

  const portfolioMeta = portfolioPageMeta[slug];
  if (portfolioMeta) {
    return {
      title: portfolioMeta.title,
      description: portfolioMeta.description,
    };
  }

  const track = await getMusicTrackBySlug(slug, preview);
  if (!track) {
    return {
      title: "Page introuvable",
    };
  }

  return {
    title: track.title,
    description: track.description,
  };
}

export default async function SlugPage({ params }: SlugPageProps) {
  const { slug } = await params;
  const preview = (await draftMode()).isEnabled;

  if (slug === SINGLETON_PAGE_SLUGS.bio) {
    const bio = await getBioPage(preview);

    return (
      <section className="page-section">
        <h1>{bio.title}</h1>
        <p className="lead">{bio.intro}</p>

        {bio.heroImageUrl ? (
          <Image
            src={bio.heroImageUrl}
            alt="Portrait d'Antoine Dubos"
            width={508}
            height={676}
            className="bio-image"
          />
        ) : null}

        <RichBody value={bio.body} />
      </section>
    );
  }

  if (slug === SINGLETON_PAGE_SLUGS.services) {
    const services = await getServicesPage(preview);

    return (
      <section className="page-section">
        <h1>{services.title}</h1>
        <p className="lead">{services.intro}</p>

        <div className="service-list">
          {services.services.map((service) => (
            <article key={service.title} className="card compact">
              <div className="card-body">
                <h2>{service.title}</h2>
                <p>{service.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="contact-box">
          <h2>{services.ctaTitle}</h2>
          <ContactForm />
        </div>
      </section>
    );
  }

  if (slug in PORTFOLIO_PAGE_FILTERS) {
    const filter = PORTFOLIO_PAGE_FILTERS[slug];
    const allItems = await getPortfolioItems(preview);
    const items =
      filter === "all"
        ? allItems
        : allItems.filter((item) => item.category === filter);

    const title = portfolioPageMeta[slug]?.title || "Portfolio";

    return (
      <section className="page-section">
        <h1>{title}</h1>
        <p className="lead">
          {filter === "all"
            ? "Toutes les videos"
            : filter === "jazz-records"
              ? "Selection Jazz Records"
              : "Selection Musique a l'image"}
        </p>
        <PortfolioGrid items={items} />
      </section>
    );
  }

  const track = await getMusicTrackBySlug(slug, preview);
  if (!track) {
    notFound();
  }

  return <MusicTrackView track={track} />;
}
