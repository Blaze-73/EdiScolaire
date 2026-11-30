export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

export function formatPrice(amount: number, currency = "DH") {
  // Espace insécable : le montant ne se sépare jamais de sa devise.
  return `${amount}\u00A0${currency}`;
}

/**
 * Accorde un nom selon le nombre, à la française :
 * 0 et 1 restent au singulier, 2 et plus au pluriel.
 */
export function plural(count: number, singular: string, pluralForm?: string) {
  return count > 1 ? (pluralForm ?? `${singular}s`) : singular;
}

export function slugToLabel(slug: string) {
  return slug.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function withParams(base: string, params: Record<string, string | undefined>) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value) search.set(key, value);
  }
  const query = search.toString();
  return query ? `${base}?${query}` : base;
}

/**
 * Évite qu’un titre se coupe juste avant le séparateur « · »
 * (ex. « Analyse de texte » / « · Tronc commun »).
 */
export function titleText(value: string) {
  return value.replace(/\s·\s/g, "\u00A0· ");
}
