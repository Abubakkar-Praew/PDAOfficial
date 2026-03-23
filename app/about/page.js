import Link from "next/link";
import { tools } from "@/data/tools";
import { categories } from "@/data/categories";
import { testimonials } from "@/data/testimonials";

export const metadata = {
  title: "About - Digital Services Directory",
  description:
    "Learn more about the vision, standards, and editorial approach behind this digital services directory.",
};

const stats = [
  { label: "Tools listed", value: tools.length, href: "/tools" },
  { label: "Categories", value: categories.length, href: "/categories" },
  { label: "Reviews", value: testimonials.length, href: "/reviews" },
];

export default function AboutPage() {
  return (
    <div className="section" style={{ paddingTop: "5rem" }}>
      <div className="container" style={{ textAlign: "center" }}>
        <header className="page__header page__headerMain">
          <h1 className="heading-2">Our story</h1>
          <p className="text-muted page__headerText">
            This directory was built to help creators, founders, marketers, and growing teams
            navigate digital services with greater clarity and confidence. Instead of presenting
            an overwhelming mix of offers, we focus on curated recommendations, practical context,
            and dependable guidance that help professionals make better decisions faster.
          </p>
        </header>

        <section style={{ marginBottom: "3rem" }}>
          <div
            style={{
              display: "grid",
              gap: "2rem",
              gridTemplateColumns: "1fr",
              maxWidth: "900px",
              margin: "0 auto",
            }}
          >
            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ marginTop: 0 }}>Our mission</h2>
              <p className="text-muted" style={{ margin: 0, textAlign: "justify" }}>
                Our mission is to make digital service buying more practical, informed, and
                results-driven for modern businesses and independent professionals. We focus on
                identifying services, subscriptions, and premium tools that solve meaningful
                operational, creative, and strategic challenges, then present them with the context
                needed to understand where they fit, what value they offer, and how they can
                support measurable progress. By combining careful curation with clear explanations,
                we help our audience move from exploration to confident action with less
                uncertainty and greater efficiency.
              </p>
            </div>
            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ marginTop: 0 }}>Our values</h2>
              <ul
                style={{
                  listStylePosition: "outside",
                  margin: "0 auto",
                  paddingLeft: "1.5rem",
                  maxWidth: "760px",
                  textAlign: "left",
                }}
              >
                <li className="text-muted" style={{ margin: "0.5rem 0" }}>
                  Trust: Every recommendation is selected with care and reviewed against a clear
                  quality standard so visitors can rely on the tools we feature.
                </li>
                <li className="text-muted" style={{ margin: "0.5rem 0" }}>
                  Transparency: We explain what makes a tool valuable, where it fits best, and why
                  it earns a place in our directory.
                </li>
                <li className="text-muted" style={{ margin: "0.5rem 0" }}>
                  Community: We pay close attention to user feedback, emerging workflows, and
                  market demand to keep our recommendations useful and current.
                </li>
                <li className="text-muted" style={{ margin: "0.5rem 0" }}>
                  Relevance: We prioritize tools that address practical business needs and reflect
                  how modern teams actually work, create, and deliver results.
                </li>
                <li className="text-muted" style={{ margin: "0.5rem 0" }}>
                  Clarity: We present information in a direct, structured way so visitors can
                  compare options quickly and move forward with confidence.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section style={{ marginBottom: "3rem" }}>
          <h2 className="heading-2">By the numbers</h2>
          <p className="text-muted" style={{ margin: "0.75rem auto 0", maxWidth: "720px" }}>
            Our directory continues to grow as we refine our categories, expand our research, and
            help more businesses discover tools that support meaningful productivity and creative
            performance.
          </p>
          <div
            style={{
              display: "grid",
              gap: "1.5rem",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 320px))",
              justifyContent: "center",
              margin: "1.75rem auto 0",
            }}
          >
            {stats.map((stat) => (
              <Link
                key={stat.label}
                href={stat.href}
                className="card"
                style={{ padding: "1.5rem", display: "block" }}
              >
                <div style={{ fontSize: "2.25rem", fontWeight: 800, marginBottom: "0.5rem" }}>
                  {stat.value}
                </div>
                <p className="text-muted" style={{ margin: 0 }}>
                  {stat.label}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section style={{ marginTop: "3rem" }}>
          <div
            className="card"
            style={{
              padding: "2.25rem",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              alignItems: "center",
            }}
          >
            <h2 className="heading-2" style={{ margin: 0 }}>
              Ready to discover your next digital service?
            </h2>
            <p className="text-muted" style={{ margin: 0 }}>
              Explore a carefully selected collection of services, premium tools, and subscription
              offers built to support better content, faster operations, smarter decision-making,
              and more efficient digital workflows.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
              <Link href="/tools" className="button button--primary">
                Explore tools
              </Link>
              <Link href="/contact" className="button button--secondary">
                Get in touch
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
