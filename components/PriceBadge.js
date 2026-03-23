"use client";

import { useCurrency } from "@/components/CurrencyProvider";

export default function PriceBadge({ pricePKR }) {
  const { formatPrice } = useCurrency();
  return <span className="badge badge--muted">Pricing: {formatPrice(pricePKR)}</span>;
}
