import Link from "next/link";
import BlogCard from "@/components/BlogCard";
import { blogs } from "@/data/blogs";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogs.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = blogs.find((item) => item.slug === slug);
  if (!post) return { title: "Post not found" };

  return {
    title: `${post.title} • Digital Services Directory`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  };
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = blogs.find((item) => item.slug === slug);

  if (!post) {
    return (
      <div className="section" style={{ paddingTop: "5rem" }}>
        <div className="container page__header">
          <h1 className="heading-2">Post not found</h1>
          <p className="text-muted page__headerText">We couldn't find the article you're looking for.</p>
          <Link href="/blog" className="button button--primary">
            Back to blog
          </Link>
        </div>
      </div>
    );
  }

  const related = blogs
    .filter((item) => item.category === post.category && item.slug !== post.slug)
    .slice(0, 3);

  return (
    <div className="section" style={{ paddingTop: "5rem" }}>
      <div className="container" style={{ maxWidth: "840px" }}>
        <div className="page__header page__headerMain">
          <p className="badge badge--muted page__headerBadge">{post.category}</p>
          <h1 className="heading-2" style={{ marginTop: "1rem" }}>
            {post.title}
          </h1>
          <div className="page__headerMeta">
            <span className="text-muted">By {post.author}</span>
            <span className="text-muted">
              {new Date(post.date).toLocaleDateString(undefined, {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
        </div>

        <div style={{ borderRadius: "22px", overflow: "hidden", border: "1px solid var(--border)" }}>
          <img
            src={post.coverImage}
            alt={post.title}
            style={{ width: "100%", display: "block", height: "auto" }}
          />
        </div>

        <article style={{ marginTop: "2rem" }}>
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </article>

        <section style={{ marginTop: "3rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <h2 className="heading-2" style={{ marginBottom: "0.5rem" }}>
                Related articles
              </h2>
              <p className="text-muted">More posts from the {post.category} category.</p>
            </div>
            <Link href="/blog" className="button button--secondary">
              See all posts
            </Link>
          </div>
          <div className="grid grid--3" style={{ marginTop: "1.75rem" }}>
            {related.length > 0 ? (
              related.map((item) => <BlogCard key={item.id} post={item} />)
            ) : (
              <div className="card" style={{ textAlign: "center" }}>
                <p className="text-muted" style={{ margin: 0 }}>
                  No related posts found.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
