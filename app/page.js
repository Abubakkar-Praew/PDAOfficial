import Link from "next/link";
import Hero from "@/components/Hero";
import ToolCard from "@/components/ToolCard";
import CategoryCard from "@/components/CategoryCard";
import TestimonialCard from "@/components/TestimonialCard";
import { tools } from "@/data/tools";
import { categories } from "@/data/categories";
import { testimonials } from "@/data/testimonials";

const features = [
  {
    title: "Curated digital services",
    description:
      "Each listing is reviewed to help you compare reliable service providers, premium tools, and subscription offers with less guesswork.",
  },
  {
    title: "Flexible discovery",
    description:
      "Browse by category, pricing, rating, and business need to find the right fit for marketing, design, subscriptions, or analytics.",
  },
  {
    title: "Business-ready offers",
    description:
      "From social media support to premium software access, the directory highlights offers that are practical for real client and team workflows.",
  },
  {
    title: "Growth-focused insights",
    description:
      "New services, fresh offers, and updated positioning help you keep pace with what digital brands actually need.",
  },
];

export default function Home() {
  const featuredTools = tools.filter((tool) => tool.isFeatured).slice(0, 6);
  const popularTools = [...tools].sort((a, b) => b.visits - a.visits).slice(0, 6);

  return (
    <>
      <Hero />

      <section className="section" style={{ paddingTop: "3.5rem" }}>
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <h2 className="heading-2">Popular services right now</h2>
              <p className="text-muted">Browse the services, tools, and bundles that clients are exploring right now.</p>
            </div>
            <Link href="/tools" className="button button--secondary">
              View all tools
            </Link>
          </div>
          <div className="grid grid--3" style={{ marginTop: "2rem" }}>
            {popularTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight" style={{ background: "rgba(99, 102, 241, 0.06)" }}>
        <div className="container">
          <h2 className="heading-2" style={{ marginBottom: "1rem" }}>
            Browse by category
          </h2>
          <p className="text-muted" style={{ marginBottom: "2rem" }}>
            Explore offers across core digital service categories and find the best fit for your project.
          </p>
          <div className="grid grid--4">
            {categories.map((category) => {
              const toolCount = tools.filter((tool) => tool.category === category.title).length;
              return <CategoryCard key={category.id} category={category} toolCount={toolCount} />;
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <h2 className="heading-2">Featured services</h2>
              <p className="text-muted">Selected offers we highlight for their value, delivery quality, and business relevance.</p>
            </div>
            <Link href="/tools" className="button button--secondary">
              See all featured
            </Link>
          </div>
          <div className="grid grid--3" style={{ marginTop: "2rem" }}>
            {featuredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight" style={{ background: "rgba(15, 23, 42, 0.04)" }}>
        <div className="container">
          <div style={{ display: "grid", gap: "2.5rem" }}>
            <div style={{ maxWidth: "640px" }}>
              <h2 className="heading-2">Why use this directory?</h2>
              <p className="text-muted" style={{ marginTop: "0.75rem" }}>
                We surface digital services, subscription offers, and premium tools that support modern brands with practical delivery and measurable value.
              </p>
            </div>
            <div className="grid grid--2" style={{ marginTop: "1.75rem" }}>
              {features.map((item) => (
                <div key={item.title} className="card" style={{ padding: "1.5rem" }}>
                  <h3 style={{ margin: "0 0 0.75rem" }}>{item.title}</h3>
                  <p className="text-muted" style={{ margin: 0 }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <h2 className="heading-2">What people are saying</h2>
              <p className="text-muted">Real feedback from businesses using digital services, subscriptions, and premium tools every week.</p>
            </div>
            <Link href="/reviews" className="button button--secondary">
              View all reviews
            </Link>
          </div>
          <div className="grid grid--3" style={{ marginTop: "2rem" }}>
            {testimonials.slice(0, 3).map((testimonial) => (
              <TestimonialCard key={testimonial.name} {...testimonial} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
