"use client";

import { useState } from "react";

export default function FaqAccordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleIndex = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div style={{ display: "grid", gap: "1rem" }}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={item.question}
            className="card"
            style={{
              padding: "1.25rem 1.5rem",
              cursor: "pointer",
              border: isOpen ? "1px solid var(--accent)" : "1px solid var(--border)",
            }}
            onClick={() => toggleIndex(index)}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "1rem",
              }}
            >
              <h4 style={{ margin: 0, fontSize: "1rem" }}>{item.question}</h4>
              <span style={{ fontSize: "1.25rem" }}>{isOpen ? "−" : "+"}</span>
            </div>
            {isOpen && (
              <p className="text-muted" style={{ marginTop: "0.75rem" }}>
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
