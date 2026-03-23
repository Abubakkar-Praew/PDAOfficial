import CategoryCard from "@/components/CategoryCard";
import { categories } from "@/data/categories";
import { tools } from "@/data/tools";

export const metadata = {
  title: "Service Categories",
  description: "Browse digital services, premium tools, and subscriptions by category to find the right solution for your workflow.",
};

export default function CategoriesPage() {
  return (
    <div className="section" style={{ paddingTop: "5rem" }}>
      <div className="container">
        <header className="directory__hero page__header page__headerMain">
          <h1 className="heading-2 directory__heroTitle">Categories</h1>
          <p className="directory__heroText page__headerText">
            Browse digital services by category and filter listings to discover exactly what your business needs.
          </p>
        </header>

        <div className="grid grid--4" style={{ gap: "1.75rem" }}>
          {categories.map((category) => {
            const toolCount = tools.filter((tool) => tool.category === category.title).length;
            return <CategoryCard key={category.id} category={category} toolCount={toolCount} />;
          })}
        </div>
      </div>
    </div>
  );
}
