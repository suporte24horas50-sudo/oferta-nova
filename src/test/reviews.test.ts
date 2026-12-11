import { describe, expect, it } from "vitest";

import { REVIEWS, type Review } from "@/config/offer";
import { averageRating, publishedReviews, ratingDistribution, reviewInitials } from "@/lib/reviews";

const base: Review = {
  id: "a",
  nome: "Teste",
  texto: "Comentário",
  nota: 5,
  data: "2026-11-01",
  compraVerificada: false,
  autorizada: true,
};

describe("avaliações", () => {
  it("não publica depoimentos enquanto não há avaliações reais autorizadas", () => {
    expect(REVIEWS).toEqual([]);
    expect(publishedReviews(REVIEWS)).toEqual([]);
    expect(averageRating(REVIEWS)).toBeNull();
  });

  it("sem avaliações publicadas não há nota média", () => {
    expect(averageRating([])).toBeNull();
    expect(averageRating([{ ...base, autorizada: false }])).toBeNull();
  });

  it("avaliação sem autorização não aparece", () => {
    expect(publishedReviews([{ ...base, autorizada: false }])).toHaveLength(0);
  });

  it("avaliação oculta não aparece", () => {
    expect(publishedReviews([{ ...base, oculta: true }])).toHaveLength(0);
  });

  it("nota fora de 1 a 5 não aparece", () => {
    expect(publishedReviews([{ ...base, nota: 0 }, { ...base, id: "b", nota: 6 }])).toHaveLength(0);
  });

  it("a média usa só as avaliações publicadas", () => {
    const list: Review[] = [
      { ...base, id: "1", nota: 5 },
      { ...base, id: "2", nota: 4 },
      { ...base, id: "3", nota: 1, oculta: true },
      { ...base, id: "4", nota: 1, autorizada: false },
    ];
    expect(averageRating(list)).toBe(4.5);
  });

  it("a distribuição conta só as avaliações publicadas por nota", () => {
    const list: Review[] = [
      { ...base, id: "1", nota: 5 },
      { ...base, id: "2", nota: 5 },
      { ...base, id: "3", nota: 4 },
      { ...base, id: "4", nota: 1, oculta: true },
    ];
    expect(ratingDistribution(list)).toEqual([
      { nota: 5, total: 2 },
      { nota: 4, total: 1 },
      { nota: 3, total: 0 },
      { nota: 2, total: 0 },
      { nota: 1, total: 0 },
    ]);
  });

  it("o avatar usa as iniciais do nome", () => {
    expect(reviewInitials("Ana M.")).toBe("AM");
    expect(reviewInitials("Juliana")).toBe("J");
  });
});
