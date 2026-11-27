// Verdict logic for the Black Friday Deal Finder.
// One job: turn a deal's two prices into the numbers and the honest
// "is it really a deal?" signal the cards show. Nothing here fetches
// anything; every figure is computed from the deal's own prices.

export const VERDICT_ORDER = ["NEW LOW", "STRONG", "SOLID", "ROUTINE", "CHECK FIRST"];

// Verdict rank for sorting: a new low beats a strong cut, which beats a
// solid cut, which beats a routine one.
export function verdictRank(verdict) {
  const i = VERDICT_ORDER.indexOf(verdict);
  return i === -1 ? VERDICT_ORDER.length : i;
}

// Discount percent, rounded to the nearest whole number, from the two
// prices. The card shows this number, so it must match the prices.
export function discountPct(deal) {
  if (!deal.usual || deal.usual <= 0) return 0;
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 100);
}

// Dollars saved, to the cent.
export function savedDollars(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

// Money formatting: $1,299 or $169.99, no trailing noise.
export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

// Sanity check used by the finder before rendering: the prices must add
// up (sale below usual, discount between 0 and 100). A deal that fails
// this never reaches the page.
export function dealIsSound(deal) {
  return (
    typeof deal.sale === "number" &&
    typeof deal.usual === "number" &&
    deal.sale > 0 &&
    deal.usual > deal.sale &&
    discountPct(deal) > 0 &&
    discountPct(deal) < 100 &&
    typeof deal.url === "string" &&
    deal.url.startsWith("http")
  );
}
