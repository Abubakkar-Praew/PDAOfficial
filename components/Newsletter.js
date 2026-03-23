"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email || !email.includes("@")) {
      setStatus({ type: "error", message: "Please enter a valid email." });
      return;
    }
    setStatus({ type: "success", message: "Thanks for subscribing!" });
    setEmail("");
  };

  return (
    <section className="section" style={{ padding: "3.5rem 0" }}>
      <div className="container" style={{ textAlign: "center", maxWidth: "720px" }}>
        <h2 className="heading-2" style={{ marginBottom: "1rem" }}>
          Stay in the loop
        </h2>
        <p className="text-muted" style={{ marginBottom: "1.5rem" }}>
          Get weekly insights and tool updates delivered directly to your inbox.
        </p>
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            gap: "0.75rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            aria-label="Email"
            className="card"
            style={{
              flex: "1 1 260px",
              maxWidth: "420px",
              padding: "0.95rem 1rem",
              borderRadius: "999px",
              border: "1px solid var(--border)",
              background: "var(--surface)",
              fontSize: "1rem",
              outline: "none",
            }}
          />
          <button type="submit" className="button button--primary" style={{ padding: "0.95rem 1.4rem" }}>
            Subscribe
          </button>
        </form>
        {status && (
          <p
            style={{
              marginTop: "1rem",
              color: status.type === "error" ? "#dc2626" : "var(--accent)",
              fontWeight: 600,
            }}
          >
            {status.message}
          </p>
        )}
      </div>
    </section>
  );
}
