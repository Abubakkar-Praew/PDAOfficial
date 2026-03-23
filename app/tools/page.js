import { Suspense } from "react";
import ToolsExplorer from "@/components/ToolsExplorer";
import { tools } from "@/data/tools";
import { categories } from "@/data/categories";

export const metadata = {
  title: "Services & Tools - Digital Services Directory",
  description: "Search and compare digital services, premium tools, subscriptions, and business resources across categories and pricing tiers.",
};

export default function ToolsPage() {
  return (
    <div className="section" style={{ paddingTop: "5rem" }}>
      <div className="container">
        <header className="directory__hero page__header page__headerMain">
          <h1 className="heading-2 directory__heroTitle">All services and tools</h1>
          <p className="directory__heroText page__headerText">
            Search services directly, explore categories, and discover the right subscriptions, premium tools, and digital solutions for your workflow.
          </p>
        </header>

        <Suspense fallback={<div className="text-muted">Loading tools…</div>}>
          <ToolsExplorer tools={tools} categories={categories} />
        </Suspense>
      </div>
    </div>
  );
}
