import type { Review } from "@/config/offer";

function hasValidRating(r: Review) {
  return Number.isInteger(r.nota) && r.nota >= 1 && r.nota <= 5;
}

/** Avaliações que podem aparecer: autorizadas, não ocultas, com texto e nota válida. Mais recentes primeiro. */
export function publishedReviews(reviews: Review[]): Review[] {
  return reviews
    .filter((r) => r.autorizada === true && r.oculta !== true && r.texto.trim() !== "" && hasValidRating(r))
    .sort((a, b) => (b.data ?? "").localeCompare(a.data ?? ""));
}

/** Média das estrelas das avaliações publicadas (1 casa decimal) ou null quando não há nenhuma. */
export function averageRating(reviews: Review[]): number | null {
  const list = publishedReviews(reviews);
  if (list.length === 0) return null;
  const sum = list.reduce((acc, r) => acc + r.nota, 0);
  return Math.round((sum / list.length) * 10) / 10;
}

export function formatReviewDate(iso?: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return "";
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Quantas avaliações publicadas há para cada nota (5 a 1). */
export function ratingDistribution(reviews: Review[]): { nota: number; total: number }[] {
  const list = publishedReviews(reviews);
  return [5, 4, 3, 2, 1].map((nota) => ({ nota, total: list.filter((r) => r.nota === nota).length }));
}

/** Iniciais para o avatar quando não há foto (ex.: "Ana M." → "AM"). */
export function reviewInitials(nome: string): string {
  const parts = nome.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return (first + last).toUpperCase();
}
