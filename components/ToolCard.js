"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useCurrency } from "@/components/CurrencyProvider";
import { formatVisits } from "@/lib/formatting";

const DESCRIPTION_SUFFIX = ".....";
const MAX_DESCRIPTION_LINES = 3;

function buildTruncatedDescription(node, text) {
  if (typeof window === "undefined" || !node) return text;

  const computed = window.getComputedStyle(node);
  const lineHeight = parseFloat(computed.lineHeight);
  if (!Number.isFinite(lineHeight) || node.clientWidth === 0) return text;

  const maxHeight = lineHeight * MAX_DESCRIPTION_LINES;
  const measureNode = document.createElement("p");

  measureNode.style.position = "absolute";
  measureNode.style.visibility = "hidden";
  measureNode.style.pointerEvents = "none";
  measureNode.style.zIndex = "-1";
  measureNode.style.top = "0";
  measureNode.style.left = "-9999px";
  measureNode.style.margin = "0";
  measureNode.style.width = `${node.clientWidth}px`;
  measureNode.style.fontFamily = computed.fontFamily;
  measureNode.style.fontSize = computed.fontSize;
  measureNode.style.fontWeight = computed.fontWeight;
  measureNode.style.lineHeight = computed.lineHeight;
  measureNode.style.letterSpacing = computed.letterSpacing;
  measureNode.style.whiteSpace = "normal";
  measureNode.style.wordBreak = "normal";
  measureNode.style.overflowWrap = "break-word";

  document.body.appendChild(measureNode);

  const fits = (value) => {
    measureNode.textContent = value;
    return measureNode.scrollHeight <= maxHeight + 1;
  };

  if (fits(text)) {
    document.body.removeChild(measureNode);
    return text;
  }

  let low = 0;
  let high = text.length;

  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    const candidate = `${text.slice(0, mid).trimEnd()}${DESCRIPTION_SUFFIX}`;
    if (fits(candidate)) {
      low = mid;
    } else {
      high = mid - 1;
    }
  }

  let result = text.slice(0, low).trimEnd();
  const wordBoundary = result.lastIndexOf(" ");
  if (wordBoundary > 0) {
    result = result.slice(0, wordBoundary).trimEnd();
  }

  document.body.removeChild(measureNode);
  return `${result}${DESCRIPTION_SUFFIX}`;
}

export default function ToolCard({ tool }) {
  const { formatPrice } = useCurrency();
  const descriptionRef = useRef(null);
  const [displayDescription, setDisplayDescription] = useState(tool.shortDescription);

  useEffect(() => {
    const node = descriptionRef.current;
    if (!node) return undefined;

    const updateDescription = () => {
      setDisplayDescription(buildTruncatedDescription(node, tool.shortDescription));
    };

    updateDescription();

    if (typeof ResizeObserver !== "undefined") {
      const resizeObserver = new ResizeObserver(updateDescription);
      resizeObserver.observe(node);
      return () => resizeObserver.disconnect();
    }

    window.addEventListener("resize", updateDescription);
    return () => window.removeEventListener("resize", updateDescription);
  }, [tool.shortDescription]);

  return (
    <article className="card tool-card">
      <div className="tool-card__header">
        <div
          style={{
            width: "72px",
            height: "72px",
            borderRadius: "18px",
            overflow: "hidden",
            flexShrink: 0,
            background: "rgba(15, 23, 42, 0.05)",
          }}
        >
          <Image
            src={tool.image}
            alt={`${tool.name} logo`}
            width={72}
            height={72}
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="tool-card__content">
          <h3 className="tool-card__title">{tool.name}</h3>
          <div className="tool-card__meta">
            <span className="tool-card__sold">{formatVisits(tool.soldCount)} sold</span>
            <span className="badge badge--muted tool-card__price">{formatPrice(tool.pricePKR)}</span>
          </div>
        </div>
      </div>

      <p ref={descriptionRef} className="text-muted tool-card__description">
        {displayDescription}
      </p>

      <div className="tool-card__footer">
        <a
          href={`https://wa.me/923474765174?text=${encodeURIComponent(
            `Hi, I'm interested in purchasing ${tool.name}`
          )}`}
          target="_blank"
          rel="noreferrer"
          className="button button--primary"
          style={{ width: "100%" }}
        >
          Purchase
        </a>
      </div>
    </article>
  );
}
