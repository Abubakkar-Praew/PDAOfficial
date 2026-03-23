import Image from "next/image";
import Link from "next/link";

export default function BlogCard({ post }) {
  return (
    <article className="card" style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <div style={{ borderRadius: "18px", overflow: "hidden" }}>
        <Image
          src={post.coverImage}
          alt={post.title}
          width={1040}
          height={560}
          style={{ width: "100%", height: "auto" }}
        />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
        <div>
          <p className="badge badge--muted" style={{ margin: 0 }}>
            {post.category}
          </p>
          <h3 style={{ margin: "0.6rem 0 0", fontSize: "1.3rem" }}>{post.title}</h3>
        </div>
        <div className="text-muted" style={{ fontSize: "0.85rem" }}>
          {new Date(post.date).toLocaleDateString(undefined, {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </div>
      </div>
      <p className="text-muted" style={{ margin: 0 }}>
        {post.excerpt}
      </p>
      <Link href={`/blog/${post.slug}`} className="button button--primary">
        Read more
      </Link>
    </article>
  );
}
