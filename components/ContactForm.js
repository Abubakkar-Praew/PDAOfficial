"use client";

import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState(null);

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus({ type: "error", message: "Please fill in your name, email, and message." });
      return;
    }

    setStatus({ type: "success", message: "Thanks for reaching out! We’ll reply soon." });
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="card" style={{ padding: "2rem" }}>
      <h2 className="heading-2" style={{ marginBottom: "1rem" }}>
        Send us a message
      </h2>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1rem" }}>
        <input
          value={form.name}
          onChange={handleChange("name")}
          placeholder="Name"
          className="card"
          style={{ padding: "0.9rem 1rem", borderRadius: "1rem", border: "1px solid var(--border)" }}
        />
        <input
          value={form.email}
          onChange={handleChange("email")}
          placeholder="Email"
          className="card"
          style={{ padding: "0.9rem 1rem", borderRadius: "1rem", border: "1px solid var(--border)" }}
        />
        <input
          value={form.subject}
          onChange={handleChange("subject")}
          placeholder="Subject"
          className="card"
          style={{ padding: "0.9rem 1rem", borderRadius: "1rem", border: "1px solid var(--border)" }}
        />
        <textarea
          value={form.message}
          onChange={handleChange("message")}
          placeholder="Message"
          rows={6}
          className="card"
          style={{
            padding: "0.9rem 1rem",
            borderRadius: "1rem",
            border: "1px solid var(--border)",
            resize: "vertical",
          }}
        />
        <button type="submit" className="button button--primary" style={{ width: "max-content" }}>
          Send message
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
  );
}
