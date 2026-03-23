"use client";

import { useRouter } from "next/navigation";
import SearchBar from "./SearchBar";
import { categories } from "@/data/categories";

const heroKeywords = [
  "Social media marketing",
  "Premium tools",
  "Web design",
  "Data analytics",
];

export default function Hero() {
  const router = useRouter();

  const handleSearch = ({ term, category }) => {
    const params = new URLSearchParams();

    if (term) params.set("search", term);
    if (category) params.set("category", category);

    const query = params.toString();
    router.push(query ? `/tools?${query}` : "/tools");
  };

  return (
    <section className="section" style={{ paddingTop: "5.5rem", paddingBottom: "4rem" }}>
      <div className="container hero">
        <div className="hero__shell">
          <div className="hero__top">
            <div className="hero__content">
              <h1 className="heading-1" style={{ marginBottom: "1.25rem" }}>
                Find digital services and premium tools for your next project
              </h1>
              <p className="text-muted hero__lead">
                Browse curated offers for social media marketing, web design, premium
                subscriptions, content production, and data analytics. Filter by category, pricing,
                and popularity to find the right fit for your business.
              </p>
            </div>
          </div>

          <SearchBar
            className="hero__searchRow"
            placeholder="Search services, subscriptions, or categories"
            onSearch={handleSearch}
            categories={categories}
          />

          <div className="hero__secondary">
            <h2 className="heading-2 hero__secondaryTitle">Built for digital growth and delivery</h2>
            <p className="text-muted">
              Explore hand-picked services, affordable software access, and specialist solutions in
              one place. Whether you run a solo brand, a growing agency, or an in-house team, you
              can compare options faster and move with more confidence.
            </p>
            <div className="hero__keywords">
              {heroKeywords.map((keyword) => (
                <span key={keyword} className="badge badge--muted">
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
