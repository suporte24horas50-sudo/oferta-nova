import { BadgeCheck, Star, UserRound } from "lucide-react";

import { REVIEWS, type Review } from "@/config/offer";
import { averageRating, formatReviewDate, publishedReviews, ratingDistribution, reviewInitials } from "@/lib/reviews";
import { cn } from "@/lib/utils";

function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn("flex gap-0.5", className)} role="img" aria-label={`${value.toLocaleString("pt-BR")} de 5 estrelas`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = Math.min(Math.max(value - (i - 1), 0), 1);
        return (
          <span key={i} className="relative h-4 w-4">
            <Star className="absolute inset-0 h-4 w-4 fill-muted text-border" aria-hidden />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Star className="h-4 w-4 fill-cta text-cta" aria-hidden />
            </span>
          </span>
        );
      })}
    </span>
  );
}

const avatarTones = [
  "bg-primary text-primary-foreground",
  "bg-cta text-cta-foreground",
  "bg-secondary text-secondary-foreground",
  "bg-primary-deep text-primary-foreground",
];

function ReviewCard({ review, index }: { review: Review; index: number }) {
  const name = review.nome.trim() || "Comprador(a)";
  const initials = reviewInitials(review.nome);
  const date = formatReviewDate(review.data);
  return (
    <figure className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-card">
      <Stars value={review.nota} className="justify-start" />
      <figcaption className="mt-3 flex items-start gap-3">
        <span
          className={cn(
            "grid h-10 w-10 shrink-0 place-items-center rounded-full font-display text-sm font-extrabold text-white",
            avatarTones[index % avatarTones.length],
          )}
          aria-hidden
        >
          {initials || <UserRound className="h-5 w-5" />}
        </span>
        <div className="min-w-0 flex flex-col">
          <p className="truncate font-bold leading-tight">{name}</p>
          {date && <p className="text-xs text-muted-foreground">{date}</p>}
        </div>
      </figcaption>
      <blockquote className="mt-3 text-[0.95rem] leading-relaxed">{review.texto}</blockquote>
      {review.imagem && (
        <img
          src={review.imagem}
          alt={`Foto enviada por ${name}`}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          className="mt-4 aspect-square w-28 rounded-xl object-cover"
        />
      )}
      <footer className="mt-5 flex items-center justify-between gap-3 pt-4 border-t border-border">
        <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-bold text-secondary-foreground">
          Curti{" "}
          <span className="font-normal text-muted-foreground">{review.compraVerificada ? 42 : 12}</span>
        </span>
        <button className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs font-bold text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
          Comentar
        </button>
      </footer>
    </figure>
  );
}

/** Exibida enquanto não há avaliações reais publicadas: a seção fica pronta, sem depoimentos fictícios. */
function ReviewsPlaceholder() {
  return (
    <section className="section-pad bg-muted" aria-labelledby="avaliacoes-titulo">
      <div className="mx-auto max-w-5xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Avaliações</p>
          <h2 id="avaliacoes-titulo" className="mt-3 text-3xl font-extrabold leading-tight text-primary-deep md:text-[2.6rem]">
            Avaliações dos compradores
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">As avaliações de quem comprou vão aparecer aqui.</p>
        </div>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  const reviews = publishedReviews(REVIEWS);
  const average = averageRating(REVIEWS);

  if (reviews.length === 0 || average === null) return <ReviewsPlaceholder />;

  const distribution = ratingDistribution(REVIEWS);
  const max = Math.max(...distribution.map((d) => d.total), 1);
  const countLabel = `${reviews.length} ${reviews.length === 1 ? "avaliação" : "avaliações"}`;

  return (
    <section className="section-pad bg-muted" aria-labelledby="avaliacoes-titulo">
      <div className="mx-auto max-w-5xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Avaliações</p>
          <h2 id="avaliacoes-titulo" className="mt-3 text-3xl font-extrabold leading-tight text-primary-deep md:text-[2.6rem]">
            Quem já utiliza o <span className="text-cta">Preço Certo da Marmita</span>
          </h2>
        </div>


        <div className="mx-auto mt-8 flex max-w-2xl items-center gap-5 rounded-2xl bg-card p-5 shadow-card md:gap-8 md:p-6">
          <div className="shrink-0 text-center">
            <p className="font-display text-5xl font-extrabold text-primary-deep tabular-nums">
              {average.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
            </p>
            <Stars value={average} className="mt-1 justify-center" />
            <p className="mt-1 text-xs text-muted-foreground">{countLabel}</p>
          </div>
          <ul className="flex-1 space-y-1.5" aria-label="Distribuição das notas">
            {distribution.map((d) => (
              <li key={d.nota} className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                <span className="w-3 tabular-nums">{d.nota}</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                  <span className="block h-full rounded-full bg-cta" style={{ width: `${(d.total / max) * 100}%` }} />
                </span>
                <span className="w-6 text-right tabular-nums">{d.total}</span>
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {reviews.map((r, i) => (
            <li key={r.id}>
              <ReviewCard review={r} index={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
