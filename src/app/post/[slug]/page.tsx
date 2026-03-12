import type { Metadata } from "next";
import Link from "next/link";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { RichBody } from "@/components/rich-body";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/content";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = await getBlogPosts(false);
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug, false);

  if (!post) {
    return {
      title: "Article introuvable",
    };
  }

  return {
    title: post.title,
    description: post.seoDescription || post.excerpt,
    openGraph: {
      title: post.title,
      description: post.seoDescription || post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      images: post.coverImageUrl ? [{ url: post.coverImageUrl }] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const preview = (await draftMode()).isEnabled;
  const post = await getBlogPostBySlug(slug, preview);

  if (!post) {
    notFound();
  }

  return (
    <article className="page-section blog-post">
      <p>
        <Link href="/blog">← Retour au blog</Link>
      </p>
      <h1>{post.title}</h1>
      <p className="lead">
        {new Date(post.publishedAt).toLocaleDateString("fr-FR")} · {post.readingTimeMinutes} min de lecture · {post.author}
      </p>
      <p className="post-excerpt">{post.excerpt}</p>
      <RichBody value={post.body} />
    </article>
  );
}
