export default function TestimonialCard({ quote, name, role, avatarUrl }) {
  return (
    <article className="card" style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <blockquote style={{ margin: 0, fontStyle: "italic", color: "var(--muted)" }}>
        “{quote}”
      </blockquote>
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <div
          style={{
            width: "52px",
            height: "52px",
            borderRadius: "999px",
            overflow: "hidden",
            background: "rgba(15, 23, 42, 0.05)",
            display: "grid",
            placeItems: "center",
            fontSize: "1.2rem",
            fontWeight: 700,
            color: "var(--accent)",
          }}
        >
          {name.charAt(0)}
        </div>
        <div>
          <p style={{ margin: 0, fontWeight: 700 }}>{name}</p>
          <p className="text-muted" style={{ margin: 0, fontSize: "0.9rem" }}>
            {role}
          </p>
        </div>
      </div>
    </article>
  );
}
