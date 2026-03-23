"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { formatCurrencyAmount } from "@/lib/formatting";

const CurrencyContext = createContext({
  currency: "PKR",
  setCurrency: () => { },
  formatPrice: (pricePKR) => pricePKR,
});

// Rough conversion rate for demonstration purposes.
const EXCHANGE_RATES = {
  PKR: 1,
  USD: 1 / 280, // 1 USD ≈ 280 PKR
};

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState("PKR");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem("currency");
    if (stored) {
      setCurrency(stored);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem("currency", currency);
  }, [currency]);

  const formatPrice = useMemo(
    () => (pricePKR) => {
      const rate = EXCHANGE_RATES[currency] ?? 1;
      const amount = pricePKR * rate;
      return formatCurrencyAmount(amount, currency);
    },
    [currency]
  );

  const value = useMemo(
    () => ({ currency, setCurrency, formatPrice }),
    [currency, formatPrice]
  );

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
}
