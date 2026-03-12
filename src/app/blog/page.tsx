import type { Metadata } from "next";
import Link from "next/link";
import { draftMode } from "next/headers";
import { getBlogCategoryList, getBlogPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "BLOG",
  description: "Blog musical.",
};

export default async function BlogPage() {
  const preview = (await draftMode()).isEnabled;
  const [posts, categories] = await Promise.all([
    getBlogPosts(preview),
    getBlogCategoryList(preview),
  ]);

  return (
    <section className="page-section">
      <h1>Blog</h1>
      <p className="lead">Articles, histoires et anecdotes musicales.</p>

      <div className="category-list">
        {categories.map((category) => (
          <Link key={category.slug} href={`/blog/categories/${category.slug}`}>
            {category.title}
          </Link>
        ))}
      </div>

      <div className="blog-grid">
        {posts.map((post) => (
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
        ))}
      </div>
    </section>
  );
}
