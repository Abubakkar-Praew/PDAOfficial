import BlogCard from "@/components/BlogCard";
import { blogs } from "@/data/blogs";

export const metadata = {
  title: "Blog - Digital Services Directory",
  description: "Explore articles and insights about digital services, premium tools, subscriptions, marketing workflows, and business growth.",
};

export default function BlogPage() {
  return (
    <div className="section" style={{ paddingTop: "5rem" }}>
      <div className="container">
        <header className="page__header page__headerMain">
          <h1 className="heading-2">Latest articles</h1>
          <p className="text-muted page__headerText">
            Stay up to date with workflows, pricing ideas, service delivery tips, and stories from the world of digital services.
          </p>
        </header>

        <div className="grid grid--3" style={{ gap: "1.75rem" }}>
          {blogs.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
