import Link from "next/link";
import { draftMode } from "next/headers";
import { ContactForm } from "@/components/contact-form";
import {
  getBlogPosts,
  getContactSettings,
  getGlobalSettings,
} from "@/lib/content";

export default async function HomePage() {
  const preview = (await draftMode()).isEnabled;
  const [settings, blogPosts, contact] = await Promise.all([
    getGlobalSettings(preview),
    getBlogPosts(preview),
    getContactSettings(preview),
  ]);

  const latestPosts = blogPosts.slice(0, 2);

  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="home-hero-overlay">
          <h1 className="home-wordmark">
            <span>ANTOINE</span>
            <span className="accent">DUBOS</span>
          </h1>
          <p className="home-subline">{settings.heroTagline}</p>
          <div className="home-socials">
            {contact.socials.slice(0, 3).map((social) => (
              <a
                key={`${social.label}-${social.url}`}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className={`home-social ${social.label.toLowerCase()}`}
              >
                {social.label.slice(0, 1).toUpperCase()}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="home-content">
        <div className="home-blog-wrap">
          <div className="home-post-column">
            {latestPosts.map((post) => (
              <article key={post._id} className="home-post-card">
                <p className="home-post-meta">
                  Antoine Dubos · {new Date(post.publishedAt).toLocaleDateString("fr-FR")} ·{" "}
                  {post.readingTimeMinutes} min de lecture
                </p>
                <h2>
                  <Link href={`/post/${post.slug}`}>{post.title}</Link>
                </h2>
                <p>{post.excerpt}</p>
              </article>
            ))}
          </div>

          <aside className="home-side-nav" aria-label="Liens rapides">
            <Link href="/blog" className="active">
              BLOG
            </Link>
            <Link href="/album-resviews">BIO</Link>
          </aside>
        </div>
      </section>

      <section className="home-contact" id="contact">
        <div className="home-contact-card">
          <h2>Contactez-moi</h2>
          <ContactForm variant="minimal" />
        </div>
      </section>
    </div>
  );
}
