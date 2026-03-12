import type { Metadata } from "next";
import Link from "next/link";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { getBlogCategoryList, getBlogPosts, toSlug } from "@/lib/content";

type BlogCategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const categories = await getBlogCategoryList(false);
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: BlogCategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const categories = await getBlogCategoryList(false);
  const category = categories.find((item) => item.slug === slug);

  if (!category) {
    return { title: "Categorie" };
  }

  return {
    title: `Blog · ${category.title}`,
    description: `Articles de la categorie ${category.title}`,
  };
}

export default async function BlogCategoryPage({ params }: BlogCategoryPageProps) {
  const { slug } = await params;
  const preview = (await draftMode()).isEnabled;

  const [posts, categories] = await Promise.all([
    getBlogPosts(preview),
    getBlogCategoryList(preview),
  ]);

  const category = categories.find((item) => item.slug === slug);
  if (!category) {
    notFound();
  }

  const filteredPosts = posts.filter((post) =>
    post.categories.some((value) => toSlug(value) === slug),
  );

  return (
    <section className="page-section">
      <h1>{category.title}</h1>
      <p className="lead">Articles classes dans cette categorie.</p>
      <p>
        <Link href="/blog">← Retour au blog</Link>
      </p>

      <div className="blog-grid">
        {filteredPosts.length ? (
          filteredPosts.map((post) => (
            <article key={post._id} className="card">
              <div className="card-body">
                <p className="kicker">
                  {new Date(post.publishedAt).toLocaleDateString("fr-FR")} · {post.readingTimeMinutes} min de lecture
                </p>
                <h2>
                  <Link href={`/post/${post.slug}`}>{post.title}</Link>
                </h2>
                <p>{post.excerpt}</p>
              </div>
            </article>
          ))
        ) : (
          <p>Aucun article dans cette categorie pour le moment.</p>
        )}
      </div>
    </section>
  );
}
