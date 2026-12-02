// UK English reader-facing dates for Player News: "1st December 2026", "22nd November", "9th–10th January".
// Structured dates (feed fields, <time datetime>, JSON-LD, sitemap) stay ISO YYYY-MM-DD; only visible text uses these.
// Keep ordinal() in sync with fmt() in news/news.js.
export const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function ordinal(n) {
  const d = Number(n), t = d % 100;
  if (t >= 11 && t <= 13) return `${d}th`;
  return `${d}${{ 1: "st", 2: "nd", 3: "rd" }[d % 10] || "th"}`;
}

// "2026-12-01" -> "1st December 2026"
export function fmtLong(isoDate) {
  const [y, m, day] = String(isoDate).split("-").map(Number);
  return `${ordinal(day)} ${MONTH_NAMES[m - 1]} ${y}`;
}

// Adds ordinals to day-month dates already written in prose ("23 November", "9–10 January",
// "10 April to 23 May 2027"). Idempotent: "1st December" is left alone. Years, counts and ISO dates are untouched.
const MONTH_ALT = MONTH_NAMES.join("|");
const DAY_BEFORE_MONTH = new RegExp(`(?<![\\d,.$£€/])\\b([1-9]|[12]\\d|3[01])(?=(?:\\s*[–-]\\s*(?:[1-9]|[12]\\d|3[01]))?\\s+(?:${MONTH_ALT})\\b)`, "g");
export function ordinalizeText(s) {
  return String(s).replace(DAY_BEFORE_MONTH, (_, d) => ordinal(d));
}
