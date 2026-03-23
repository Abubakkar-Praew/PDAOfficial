import Link from "next/link";
import Image from "next/image";
import ToolCard from "@/components/ToolCard";
import PriceBadge from "@/components/PriceBadge";
import FaqAccordion from "@/components/FaqAccordion";
import { formatVisits } from "@/lib/formatting";
import { tools } from "@/data/tools";

export const dynamicParams = false;

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const tool = tools.find((item) => item.slug === slug);
  if (!tool) {
    return { title: "Tool not found" };
  }

  return {
    title: `${tool.name} • Digital Services Directory`,
    description: tool.shortDescription,
    openGraph: {
      title: `${tool.name} • Digital Services Directory`,
      description: tool.shortDescription,
      images: [tool.image],
    },
  };
}

const faqItems = [
  {
    question: "How do I choose the right offer?",
    answer:
      "Start with your goal and pick the category that matches your business need. Use the filters to compare pricing, reviews, and fit.",
  },
  {
    question: "Are these offers free to use?",
    answer:
      "Some listings offer a free plan or trial, while others are paid services or subscriptions. Check the pricing section on each listing page for details.",
  },
  {
    question: "Can I suggest a service to add?",
    answer:
      "Yes! Use the contact page to send us a recommendation and we’ll evaluate it for inclusion.",
  },
];

export default async function ToolDetail({ params }) {
  const { slug } = await params;
  const tool = tools.find((item) => item.slug === slug);
  const related = tools
    .filter((item) => item.category === tool?.category && item.slug !== tool?.slug)
    .slice(0, 4);

  if (!tool) {
    return (
      <div className="section" style={{ paddingTop: "5rem" }}>
        <div className="container page__header">
          <h1 className="heading-2">Listing not found</h1>
          <p className="text-muted">We couldn’t find the listing you were looking for.</p>
          <Link href="/tools" className="button button--primary">
            Browse listings
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="section" style={{ paddingTop: "5rem" }}>
      <div className="container">
        <div style={{ display: "grid", gap: "2rem" }}>
          <div className="page__header page__headerStack">
            <p className="badge badge--primary page__headerBadge">{tool.category}</p>
            <h1 className="heading-2" style={{ marginBottom: 0 }}>
              {tool.name}
            </h1>
            <p className="text-muted page__headerText">
              {tool.fullDescription}
            </p>
            <div className="page__headerBadges">
              <PriceBadge pricePKR={tool.pricePKR} />
              <span className="badge badge--muted">Rating: {tool.rating.toFixed(1)} ⭐</span>
              <span className="badge badge--muted">Visits: {formatVisits(tool.visits)}</span>
            </div>
            <div className="page__headerActions">
              <a
                href={tool.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="button button--primary"
              >
                Visit website
              </a>
              <Link href="/tools" className="button button--secondary">
                Back to tools
              </Link>
            </div>
          </div>

          <div style={{ display: "grid", gap: "2rem", gridTemplateColumns: "1fr", alignItems: "start" }}>
            <div
              style={{
                borderRadius: "22px",
                overflow: "hidden",
                border: "1px solid var(--border)",
              }}
            >
              <Image
                src={tool.image}
                alt={`${tool.name} screenshot`}
                width={1200}
                height={600}
                style={{ width: "100%", height: "auto" }}
              />
            </div>
            <div className="card" style={{ padding: "1.5rem" }}>
              <h3 style={{ marginTop: 0 }}>Key features</h3>
              <ul style={{ listStyle: "disc inside", margin: 0, paddingLeft: "1rem" }}>
                {tool.features.map((feature) => (
                  <li key={feature} className="text-muted" style={{ margin: "0.45rem 0" }}>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="section" style={{ paddingTop: "0", paddingBottom: "0" }}>
            <div className="container">
              <h2 className="heading-2">Related listings</h2>
              <p className="text-muted" style={{ marginTop: "0.5rem" }}>
                Other listings in the {tool.category} category.
              </p>
              <div className="grid grid--3" style={{ marginTop: "1.75rem" }}>
                {related.length > 0 ? (
                  related.map((item) => <ToolCard key={item.id} tool={item} />)
                ) : (
                  <div className="card" style={{ textAlign: "center" }}>
                    <p className="text-muted" style={{ margin: 0 }}>
                      No related listings available.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="section" style={{ paddingTop: "0", paddingBottom: "0" }}>
            <div className="container">
              <h2 className="heading-2">Frequently asked questions</h2>
              <p className="text-muted" style={{ marginTop: "0.5rem" }}>
                Answers to common questions about using the directory.
              </p>
              <div style={{ marginTop: "1.75rem" }}>
                <FaqAccordion items={faqItems} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
