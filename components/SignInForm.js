"use client";

import { useState } from "react";

export default function SignInForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus({ type: "success", message: "This is a demo sign-in flow. No data is submitted." });
  };

  return (
    <div className="card" style={{ padding: "2rem" }}>
      <h2 className="heading-2" style={{ marginBottom: "1rem" }}>
        Sign in
      </h2>
      <p className="text-muted" style={{ marginBottom: "1.5rem" }}>
        Sign in to save favorites, access preferences, and sync across devices.
      </p>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1.25rem" }}>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email"
          className="card"
          style={{ padding: "0.9rem 1rem", borderRadius: "1rem", border: "1px solid var(--border)" }}
        />
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Password"
          className="card"
          style={{ padding: "0.9rem 1rem", borderRadius: "1rem", border: "1px solid var(--border)" }}
        />
        <button type="submit" className="button button--primary" style={{ width: "max-content" }}>
          Sign in
        </button>
      </form>
      {status && (
        <p
          style={{
            marginTop: "1.25rem",
            color: status.type === "error" ? "#dc2626" : "var(--accent)",
            fontWeight: 600,
          }}
        >
          {status.message}
        </p>
      )}
    </div>
  );
}
