const formatterMAD = new Intl.NumberFormat("fr-MA", {
  style: "currency",
  currency: "MAD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const formatterDate = new Intl.DateTimeFormat("fr-MA", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

/**
 * Formate un prix stocké en centimes (entier) en chaîne lisible en dirhams marocains.
 * Exemple : 24900 -> "249,00 MAD"
 */
export function formatPrix(centimes) {
  const valeur = Number.isFinite(Number(centimes)) ? Number(centimes) : 0;
  return formatterMAD
    .format(valeur / 100)
    .replace(/\u202f/g, " ")
    .replace(/\u00a0/g, " ");
}

/**
 * Convertit une saisie en dirhams ("249,90" ou "249.90") en centimes entiers (24990).
 */
export function dirhamsVersCentimes(valeur) {
  if (typeof valeur === "number") return Math.round(valeur * 100);
  const nettoye = String(valeur ?? "")
    .trim()
    .replace(/\s/g, "")
    .replace(",", ".");
  const num = Number.parseFloat(nettoye);
  if (!Number.isFinite(num)) return NaN;
  return Math.round(num * 100);
}

/**
 * Formate une date ISO en français (Maroc).
 */
export function formatDate(isoString) {
  if (!isoString) return "";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return String(isoString);
  return formatterDate.format(date);
}

/**
 * Image SVG de secours hors-ligne (si picsum.photos est inaccessible).
 */
export function createFallbackImage(label = "ShopLite") {
  const safe = String(label).slice(0, 26).replace(/[<>&"']/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
    <rect width="600" height="600" fill="#F6F8FA"/>
    <rect x="40" y="40" width="520" height="520" rx="16" fill="#E6F4F8" stroke="#087EA4" stroke-width="3" stroke-dasharray="12 10"/>
    <path d="M230 330l55-65 45 50 40-40 60 75H170z" fill="#087EA4" opacity="0.25"/>
    <circle cx="240" cy="230" r="24" fill="#087EA4" opacity="0.3"/>
    <text x="300" y="400" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="24" font-weight="600" fill="#087EA4">${safe}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
