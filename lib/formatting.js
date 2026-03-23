const DISPLAY_LOCALE = "en-US";

// Keep formatting options explicit so prerendered HTML matches hydration output.
export function formatCurrencyAmount(amount, currency) {
  return new Intl.NumberFormat(DISPLAY_LOCALE, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatVisits(visits) {
  return new Intl.NumberFormat(DISPLAY_LOCALE).format(visits);
}
