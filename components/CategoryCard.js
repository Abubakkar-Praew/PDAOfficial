import Link from "next/link";

export default function CategoryCard({ category, toolCount }) {
  return (
    <Link
      href={`/tools?category=${encodeURIComponent(category.slug)}`}
      className="card"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        minHeight: "210px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <div
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "14px",
            background: "rgba(99, 102, 241, 0.12)",
            display: "grid",
            placeItems: "center",
            fontSize: "1.5rem",
          }}
        >
          {category.icon}
        </div>
        <h3 style={{ margin: 0, fontSize: "1.25rem" }}>{category.title}</h3>
      </div>
      <p className="text-muted" style={{ margin: 0, flex: 1 }}>
        {category.description}
      </p>
      <span className="badge badge--muted">{toolCount} listings</span>
    </Link>
  );
}
