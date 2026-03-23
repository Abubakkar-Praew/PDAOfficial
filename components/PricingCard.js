export default function PricingCard({ plan }) {
  return (
    <article
      className="card"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1.25rem",
        border: plan.recommended ? "2px solid var(--accent)" : undefined,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h3 style={{ margin: 0, fontSize: "1.25rem" }}>{plan.name}</h3>
          <p className="text-muted" style={{ margin: "0.25rem 0 0" }}>
            {plan.subtitle}
          </p>
        </div>
        {plan.recommended && <span className="badge badge--primary">Recommended</span>}
      </div>
      <div>
        <span style={{ fontSize: "2.4rem", fontWeight: 800 }}>${plan.price}</span>
        <span className="text-muted" style={{ marginLeft: "0.5rem" }}>/month</span>
      </div>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.6rem" }}>
        {plan.features.map((feature) => (
          <li key={feature} style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
            <span style={{ color: "var(--accent)", fontSize: "1.1rem" }}>✓</span>
            <span className="text-muted" style={{ fontSize: "0.95rem" }}>
              {feature}
            </span>
          </li>
        ))}
      </ul>
      <a href="#" className="button button--primary" style={{ marginTop: "auto" }}>
        Choose plan
      </a>
    </article>
  );
}
