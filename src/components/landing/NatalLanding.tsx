import React, { useEffect, useRef } from "react";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Check,
  Gift,
  Printer,
  Scissors,
  Sparkles,
  Tags,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { DELIVERABLES, FAQ, NATAL_BONUSES, OFFER_TERMS, PLANS, PRODUCT_NAME, REVIEWS } from "@/config/offer";
import { CheckoutButton } from "./CheckoutButton";
import { trackViewContent } from "@/lib/tracking/pixel";

const featureIcons = {
  moldes: Printer,
  personagens: Gift,
  lembrancinhas: Sparkles,
  recorte: Scissors,
  tags: Tags,
  cartoes: BookOpen,
  guia: BookOpen,
} as const;


function TopBar() {
  const [remainingSeconds, setRemainingSeconds] = React.useState(15 * 60);

  useEffect(() => {
    const storageKey = "moldes-de-natal-promo-deadline-v1";
    let deadline = 0;

    try {
      const storedDeadline = window.sessionStorage.getItem(storageKey);
      if (storedDeadline) {
        const parsedDeadline = Number(storedDeadline);
        if (Number.isFinite(parsedDeadline)) deadline = parsedDeadline;
      }

      if (!deadline) {
        deadline = Date.now() + 15 * 60 * 1000;
        window.sessionStorage.setItem(storageKey, String(deadline));
      }
    } catch {
      deadline = Date.now() + 15 * 60 * 1000;
    }

    const updateCountdown = () => {
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemainingSeconds(seconds);
    };

    updateCountdown();
    const intervalId = window.setInterval(() => {
      updateCountdown();
      if (deadline - Date.now() <= 0) window.clearInterval(intervalId);
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const minutes = String(Math.floor(remainingSeconds / 60)).padStart(2, "0");
  const seconds = String(remainingSeconds % 60).padStart(2, "0");

  return (
    <div className="sticky top-0 z-50 w-full bg-[#18452f] px-4 py-3 text-center text-xs font-extrabold uppercase tracking-[.12em] text-[#fff7e8] shadow-md sm:text-sm">
      <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
        <span>🎄 PROMOÇÃO DE NATAL ACABA EM</span>
        <span
          className="inline-flex min-w-[4.5rem] items-center justify-center rounded-md bg-[#fff7e8] px-2.5 py-1 font-black tabular-nums tracking-[.08em] text-[#b72d2d] shadow-sm"
          role="timer"
          aria-live="off"
          aria-label={`Tempo restante: ${minutes} minutos e ${seconds} segundos`}
        >
          {minutes}:{seconds}
        </span>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="overflow-hidden bg-[linear-gradient(180deg,#fff8eb_0%,#f8f1e4_100%)] px-5 pb-14 pt-12 md:pb-20 md:pt-16">
      <div className="mx-auto max-w-5xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#e7d8b8] bg-white/80 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[.13em] text-[#9a6c2d]">
          <span aria-hidden>🎄</span> Material natalino para professores
        </span>
        <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-black leading-[1.03] tracking-[-.045em] text-[#18452f] md:text-6xl lg:text-7xl">
          +300 MOLDES DE NATAL PARA IMPRIMIR E USAR COM SEUS ALUNOS
        </h1>
        <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-stone-700 md:text-xl">
          Prepare atividades natalinas para sua turma com moldes de Papai Noel, rena, boneco de neve e outros personagens. Baixe, imprima e leve propostas criativas para seus alunos.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-xs font-bold text-[#28563c] sm:text-sm">
          <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4" /> +300 moldes para sua turma</span>
          <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4" /> Prontos para imprimir</span>
          <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4" /> Atividades com a turma</span>
        </div>
        <p className="mt-3 text-xs font-semibold text-stone-500">Material digital • Para professores imprimirem e usarem com seus alunos</p>
      </div>
    </section>
  );
}

function InsideMaterial() {
  const drawings = [
    {
      src: "/images/christmas-santa-coloring.png",
      title: "Papai Noel para colorir",
      description: "Desenho natalino para imprimir e trabalhar com a turma.",
      alt: "Desenho em preto e branco do Papai Noel para colorir",
    },
    {
      src: "/images/christmas-reindeer-coloring.png",
      title: "Rena natalina",
      description: "Personagem de Natal para atividades de pintura e recorte.",
      alt: "Desenho em preto e branco de uma rena natalina para colorir",
    },
    {
      src: "/images/christmas-tree-coloring.png",
      title: "Árvore de Natal",
      description: "Árvore decorada com presentes para os alunos colorirem.",
      alt: "Desenho em preto e branco de árvore de Natal com presentes",
    },
    {
      src: "/images/christmas-snowman-coloring.png",
      title: "Boneco de neve",
      description: "Mais uma opção de desenho para as atividades de Natal.",
      alt: "Desenho em preto e branco de um boneco de neve para colorir",
    },
  ];

  return (
    <section className="below-fold-render below-fold-xl bg-white px-5 py-14 md:py-20" aria-labelledby="material-titulo">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#b17c36]">DESENHOS NATALINOS PARA IMPRIMIR</p>
          <h2 id="material-titulo" className="mt-3 text-3xl font-black leading-tight text-[#18452f] md:text-5xl">
            Veja alguns moldes da coleção
          </h2>
          <p className="mt-4 text-base leading-relaxed text-stone-600 md:text-lg">
            Desenhos em preto e branco para imprimir e usar nas atividades com seus alunos.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {drawings.map((drawing) => (
            <figure
              key={drawing.src}
              className="overflow-hidden rounded-2xl border border-[#e8e2d7] bg-white p-3 shadow-sm sm:p-4"
            >
              <div className="flex aspect-square items-center justify-center bg-white">
                <img
                  src={drawing.src}
                  alt={drawing.alt}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  width="640"
                  height="640"
                  className="h-full w-full object-contain"
                />
              </div>
              <figcaption className="mt-3 text-center">
                <p className="text-sm font-extrabold text-[#18452f]">{drawing.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-stone-500">{drawing.description}</p>
                <span className="mt-2 inline-block text-[9px] font-bold uppercase tracking-wide text-[#9a6c2d]">
                  Página para colorir
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-5 text-center text-xs font-medium text-stone-500">
          Prévia ilustrativa de quatro desenhos diferentes da coleção.
        </p>

        <div className="mt-9 rounded-2xl border border-[#eadfcf] bg-[#fff8eb] p-5 sm:p-7">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[.16em] text-[#b17c36]">O que vem na coleção</p>
            <h3 className="mt-2 text-2xl font-black text-[#18452f] md:text-3xl">Materiais para enriquecer as atividades de Natal</h3>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {DELIVERABLES.map((item) => {
              const Icon = featureIcons[item.icon];
              return (
                <div key={item.title} className="flex items-start gap-3 rounded-xl border border-[#eadfcf] bg-white p-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#eaf1e8]">
                    <Icon className="h-5 w-5 text-[#286044]" aria-hidden />
                  </span>
                  <div>
                    <p className="text-sm font-extrabold text-[#18452f]">{item.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-stone-500">{item.text}</p>
                    <span className="mt-2 inline-block text-[9px] font-extrabold uppercase tracking-wide text-[#9a6c2d]">
                      {item.planos === "todos" ? "Simples + Completo" : "Kit Completo"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}


function WhyItHelps() {
  const items = [
    { icon: Printer, title: "Ganhe tempo na preparação", text: "Tenha moldes prontos para imprimir sem precisar desenhar cada personagem do zero." },
    { icon: Scissors, title: "Atividades manuais com a turma", text: "Use os modelos em propostas de recorte, pintura, montagem e criação com os alunos." },
    { icon: Sparkles, title: "Diversifique as propostas", text: "Escolha entre diferentes personagens e temas para trabalhar o Natal na sala de aula." },
  ];
  return (
    <section className="below-fold-render below-fold-md bg-[#18452f] px-5 py-14 text-white md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#f0d99f]">POR QUE ESSE MATERIAL FUNCIONA</p>
          <h2 className="mt-3 text-3xl font-black leading-tight md:text-5xl">Porque ajuda o professor a preparar atividades natalinas</h2>
          <p className="mt-4 text-base leading-relaxed text-white/75 md:text-lg">Com moldes prontos, você reduz o tempo de preparação e leva propostas de recorte, pintura e montagem para trabalhar o tema Natal com sua turma.</p>
        </div>
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {items.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-2xl border border-white/15 bg-white/10 p-6">
              <Icon className="h-9 w-9 text-[#f0d99f]" strokeWidth={1.7} aria-hidden />
              <h3 className="mt-5 text-xl font-extrabold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{text}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button asChild size="xl" className="h-auto min-h-14 w-full max-w-xl whitespace-normal rounded-xl bg-[#d9b65f] px-6 py-4 text-base font-black text-[#18452f] shadow-lg hover:bg-[#c9a64f] md:text-lg">
            <a href="#bonus-titulo">VER OFERTA ESPECIAL <ArrowRight className="ml-2 h-5 w-5" aria-hidden /></a>
          </Button>
          <p className="mt-3 text-xs font-semibold text-white/70">Conheça os bônus incluídos antes de conferir os kits.</p>
        </div>
      </div>
    </section>
  );
}

function BonusSection() {
  return (
    <section className="below-fold-render below-fold-lg bg-[#fff8eb] px-5 py-14 md:py-20" aria-labelledby="bonus-titulo">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-[#b72d2d] px-4 py-2 text-xs font-extrabold uppercase tracking-[.13em] text-white"><Gift className="mr-2 h-4 w-4" /> BÔNUS EXCLUSIVOS DO KIT COMPLETO</span>
          <h2 id="bonus-titulo" className="mt-5 text-3xl font-black leading-tight text-[#18452f] md:text-5xl">Bônus para complementar as atividades da sua turma</h2>
          <p className="mt-4 text-base text-stone-600 md:text-lg">No Kit Completo, são mais de 500 moldes no total, além de materiais extras para complementar trabalhos, cartões e lembrancinhas feitos pelos alunos.</p>
        </div>
        <div className="mt-9 grid gap-4 md:grid-cols-2">
          {NATAL_BONUSES.map((bonus, index) => (
            <article key={bonus.title} className="grid grid-cols-[92px_1fr] overflow-hidden rounded-2xl border border-[#eadfcf] bg-white shadow-sm sm:grid-cols-[132px_1fr]">
              <div className="grid min-h-28 place-items-center bg-[#f1e5cf] p-3">
                <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white shadow-sm">
                  {index === 0 ? <Tags className="h-8 w-8 text-[#b72d2d]" /> : index === 1 ? <BookOpen className="h-8 w-8 text-[#286044]" /> : <Printer className="h-8 w-8 text-[#b17c36]" />}
                </div>
              </div>
              <div className="flex flex-col justify-center p-4 sm:p-5">
                <span className="text-[10px] font-extrabold uppercase tracking-[.15em] text-[#b17c36]">Bônus {index + 1} • {bonus.label}</span>
                <h3 className="mt-1 text-lg font-extrabold leading-tight text-[#18452f]">{bonus.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{bonus.text}</p>
                <span className="mt-3 text-[10px] font-extrabold uppercase tracking-wide text-[#286044]">Incluído no Kit Completo</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  const pricingRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = pricingRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        trackViewContent();
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const essencial = PLANS.essencial;
  const completo = PLANS.completo;

  return (
    <section id="planos" ref={pricingRef} className="below-fold-render below-fold-lg scroll-mt-4 bg-[#18452f] px-5 py-14 text-white md:py-20" aria-labelledby="planos-titulo">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#f0d99f]">OFERTA ESPECIAL</p>
          <h2 id="planos-titulo" className="mt-3 text-3xl font-black md:text-5xl">Escolha seu kit de moldes natalinos</h2>
          <p className="mt-4 text-base text-white/75 md:text-lg">Escolha o kit que combina com as atividades de Natal que você quer preparar para seus alunos.</p>
        </div>
        <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2">
          <article className="relative order-1 flex flex-col rounded-[1.75rem] border-t-8 border-[#d9b65f] bg-[#fffaf0] p-6 text-stone-800 shadow-2xl ring-2 ring-[#d9b65f]/40 md:p-8">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#d9b65f] px-4 py-1.5 text-[10px] font-black uppercase tracking-wide text-[#3c2b13]">MAIS ESCOLHIDO • KIT COMPLETO</span>
            <h3 className="mt-5 text-center text-2xl font-black text-[#18452f]">{completo.name}</h3>
            <p className="mt-2 text-center text-sm text-stone-600">{completo.summary}</p>
            <ul className="mt-7 flex-1 space-y-3">
              {completo.features.map((feature) => <li key={feature} className="flex gap-3 text-sm font-semibold"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2f7548]" />{feature}</li>)}
            </ul>
            <p className="mt-8 text-center text-xs font-extrabold uppercase tracking-wide text-stone-500">Pagamento único</p>
            <p className="mt-1 text-center text-5xl font-black tracking-tight text-[#18452f]">R$ {completo.priceLabel}</p>
            <p className="mt-2 text-center text-xs font-bold text-[#286044]">+500 moldes + bônus para professores</p>
            <CheckoutButton planId="completo" variant="plan" className="mt-6 h-auto min-h-14 w-full whitespace-normal rounded-xl bg-[#b72d2d] px-4 py-4 text-base font-black text-white hover:bg-[#982323]">QUERO O KIT COMPLETO</CheckoutButton>
          </article>
          <article className="order-2 flex flex-col rounded-[1.75rem] border-t-8 border-[#b17c36] bg-white p-6 text-stone-800 shadow-xl md:p-8">
            <span className="mx-auto rounded-full bg-[#f5ead7] px-4 py-2 text-xs font-black uppercase tracking-wide text-[#906127]">Kit Simples</span>
            <h3 className="mt-5 text-center text-2xl font-black text-[#18452f]">{essencial.name}</h3>
            <p className="mt-2 text-center text-sm text-stone-600">{essencial.summary}</p>
            <ul className="mt-7 flex-1 space-y-3">
              {essencial.features.map((feature) => <li key={feature} className="flex gap-3 text-sm font-semibold"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2f7548]" />{feature}</li>)}
            </ul>
            <p className="mt-8 text-center text-xs font-extrabold uppercase tracking-wide text-stone-500">Pagamento único</p>
            <p className="mt-1 text-center text-5xl font-black tracking-tight text-[#18452f]">R$ {essencial.priceLabel}</p>
            <CheckoutButton planId="essencial" variant="plan" className="mt-6 h-auto min-h-14 w-full whitespace-normal rounded-xl bg-[#b72d2d] px-4 py-4 text-base font-black text-white hover:bg-[#982323]">QUERO OS +300 MOLDES</CheckoutButton>
          </article>
        </div>
        <p className="mt-7 text-center text-xs text-white/70">Produto digital. O professor recebe os arquivos para baixar e imprimir. Papel, impressão, recorte e montagem são realizados na escola ou em casa.</p>
        {OFFER_TERMS.garantiaDias !== null && OFFER_TERMS.garantiaDias > 0 && <p className="mt-3 text-center text-sm font-extrabold text-[#f0d99f]"><BadgeCheck className="mr-1 inline h-4 w-4" /> {OFFER_TERMS.garantiaDias} dias de garantia</p>}
      </div>
    </section>
  );
}


function ReviewsSection() {
  const reviews = REVIEWS.filter(
    (review) => review.autorizada && !review.oculta && Number.isFinite(review.nota) && review.nota >= 1 && review.nota <= 5 && review.nome.trim() && review.texto.trim(),
  );
  const average = reviews.length
    ? (reviews.reduce((sum, review) => sum + review.nota, 0) / reviews.length).toFixed(2).replace(".", ",")
    : null;
  const distribution = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviews.filter((review) => review.nota === rating).length,
  }));


  return (
    <section className="below-fold-render below-fold-reviews bg-white px-5 py-14 md:py-20" aria-labelledby="avaliacoes-titulo">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#b17c36]">
            "AVALIAÇÕES DE PROFESSORES"
          </p>
          <h2 id="avaliacoes-titulo" className="mt-3 text-3xl font-black text-[#18452f] md:text-5xl">Avaliações de professores</h2>
          <p className="mt-4 text-base leading-relaxed text-stone-600 md:text-lg">
            {reviews.length
              ? "Confira experiências de professores que utilizaram os moldes em atividades com suas turmas."
              : "As avaliações de professores serão publicadas aqui quando houver relatos sobre este kit."}
          </p>
        </div>

        {reviews.length > 0 ? (
          <>
            <div className="mt-9 grid gap-5 rounded-3xl border border-[#eee6d8] bg-[#fffdf8] p-5 shadow-sm md:grid-cols-[.8fr_1.5fr] md:p-8">
              <div className="flex flex-col items-center justify-center border-b border-[#eee6d8] pb-5 text-center md:border-b-0 md:border-r md:pb-0 md:pr-7">
                <p className="text-6xl font-black tracking-tight text-[#286044]">{average}</p>
                <p className="mt-1 text-2xl tracking-[.16em] text-[#e46a27]" aria-label={`Média de ${average} de 5 estrelas`}>★★★★★</p>
                <p className="mt-2 text-sm font-semibold text-stone-500">{reviews.length} {reviews.length === 1 ? "avaliação publicada" : "avaliações publicadas"}</p>
              </div>
              <div className="flex flex-col justify-center gap-2.5">
                {distribution.map(({ rating, count }) => (
                  <div key={rating} className="grid grid-cols-[18px_1fr_28px] items-center gap-3 text-sm">
                    <span className="font-bold text-stone-600">{rating}</span>
                    <div className="h-3 overflow-hidden rounded-full bg-stone-200">
                      <div className="h-full rounded-full bg-[#e46a27]" style={{ width: `${(count / reviews.length) * 100}%` }} />
                    </div>
                    <span className="text-right text-xs font-semibold tabular-nums text-stone-500">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {reviews.map((review, index) => (
                <article key={review.id} className="rounded-2xl border border-[#eee6d8] bg-white p-5 shadow-[0_3px_12px_rgba(28,61,43,.08)]">
                  <div className="flex items-center gap-1 text-base tracking-[.12em] text-[#e46a27]" aria-label={`${review.nota} de 5 estrelas`}>
                    {"★".repeat(review.nota)}<span className="text-stone-300">{"★".repeat(5 - review.nota)}</span>
                  </div>
                  <p className="mt-3 min-h-[72px] text-sm leading-relaxed text-stone-700">“{review.texto}”</p>
                  <div className="mt-4 flex items-center gap-3 border-t border-[#eee6d8] pt-3">
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-black text-white ${["bg-[#e65b55]","bg-[#19ad83]","bg-[#8c62d9]","bg-[#ed8735]","bg-[#258db5]"][index % 5]}`}>
                      {review.nome.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-[#18452f]">{review.nome}</p>
                      {review.data && (
                        <time className="text-xs text-stone-500" dateTime={review.data}>
                          {new Intl.DateTimeFormat("pt-BR").format(new Date(`${review.data}T12:00:00`))}
                        </time>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        ) : (
          <div className="mt-9 rounded-3xl border border-dashed border-[#d9cbb5] bg-[#fffdf8] px-6 py-10 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#f4eddf] text-2xl text-[#286044]" aria-hidden>★</div>
            <h3 className="mt-4 text-lg font-black text-[#18452f]">As avaliações de professores aparecerão aqui</h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-stone-600">
              Os relatos de professores sobre o uso dos moldes com suas turmas serão exibidos nesta seção.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="below-fold-render below-fold-md bg-[#fff8eb] px-5 py-14 md:py-20" aria-labelledby="faq-titulo">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#b17c36]">Dúvidas frequentes</p>
          <h2 id="faq-titulo" className="mt-3 text-3xl font-black text-[#18452f] md:text-5xl">Perguntas frequentes</h2>
        </div>
        <div className="mt-8 divide-y divide-[#e8dcc8] rounded-2xl border border-[#e8dcc8] bg-white px-5">
          {FAQ.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-extrabold text-[#18452f] [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="text-xl text-[#b17c36] transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-5 text-sm leading-relaxed text-stone-600">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExclusiveOfferPopup() {
  const [open, setOpen] = React.useState(false);
  const [remainingSeconds, setRemainingSeconds] = React.useState(5 * 60);

  useEffect(() => {
    const seenKey = "moldes-natal-exclusive-popup-seen-v1";
    const deadlineKey = "moldes-natal-exclusive-popup-deadline-v1";
    let showTimer = 0;
    let intervalId = 0;

    try {
      if (window.sessionStorage.getItem(seenKey) === "1") return;
    } catch {
      // Continua com o temporizador em memória se o armazenamento estiver bloqueado.
    }

    showTimer = window.setTimeout(() => {
      let deadline = Date.now() + 5 * 60 * 1000;
      try {
        const stored = Number(window.sessionStorage.getItem(deadlineKey));
        if (Number.isFinite(stored) && stored > Date.now()) deadline = stored;
        window.sessionStorage.setItem(seenKey, "1");
        window.sessionStorage.setItem(deadlineKey, String(deadline));
      } catch {
        // O prazo permanece válido durante esta montagem.
      }

      setOpen(true);
      const update = () => {
        const secondsLeft = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
        setRemainingSeconds(secondsLeft);
        if (secondsLeft === 0 && intervalId) {
          window.clearInterval(intervalId);
          intervalId = 0;
        }
      };
      update();
      if (deadline > Date.now()) intervalId = window.setInterval(update, 1000);
    }, 30_000);

    return () => {
      window.clearTimeout(showTimer);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, []);

  if (!open) return null;
  const minutes = String(Math.floor(remainingSeconds / 60)).padStart(2, "0");
  const seconds = String(remainingSeconds % 60).padStart(2, "0");

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/65 p-4" role="dialog" aria-modal="true" aria-labelledby="exclusive-offer-title">
      <div className="relative w-full max-w-md rounded-3xl border-4 border-[#d9b65f] bg-[#fffaf0] p-6 text-center shadow-2xl sm:p-8">
        <button type="button" onClick={() => setOpen(false)} aria-label="Fechar oferta" className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-[#18452f]/10 text-[#18452f] hover:bg-[#18452f]/20">
          <X className="h-5 w-5" />
        </button>
        <span className="inline-flex rounded-full bg-[#b72d2d] px-4 py-2 text-[11px] font-black uppercase tracking-wider text-white">Oferta especial para sua visita</span>
        <h2 id="exclusive-offer-title" className="mt-5 text-3xl font-black leading-tight text-[#18452f]">Leve o Kit Completo de Natal!</h2>
        <p className="mt-3 text-sm leading-relaxed text-stone-600">São mais de 500 moldes natalinos + bônus para preparar atividades com seus alunos.</p>
        <div className="mt-5 rounded-2xl bg-[#18452f] px-5 py-4 text-white">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#f0d99f]">Condição desta visita disponível por</p>
          <p className="mt-1 text-4xl font-black tabular-nums">{minutes}:{seconds}</p>
          <p className="mt-1 text-3xl font-black text-[#f0d99f]">R$ 19,90</p>
        </div>
        <CheckoutButton planId="completo" variant="plan" className="mt-5 h-auto min-h-14 w-full whitespace-normal rounded-xl bg-[#b72d2d] px-4 py-4 text-base font-black text-white hover:bg-[#982323]">QUERO O KIT COMPLETO</CheckoutButton>
        <button type="button" onClick={() => setOpen(false)} className="mt-4 text-xs font-semibold text-stone-500 underline underline-offset-4">Continuar vendo os moldes</button>
      </div>
    </div>
  );
}

export function NatalLanding() {
  return (
    <>
      <TopBar />
      <ExclusiveOfferPopup />
      <main>
        <Hero />
        <InsideMaterial />
        <WhyItHelps />
        <BonusSection />
        <PricingSection />
        <ReviewsSection />
        <FaqSection />
      </main>
      <footer className="bg-[#123622] px-5 py-8 text-center text-xs leading-relaxed text-white/65">
        <p>© {new Date().getFullYear()} {PRODUCT_NAME}. MATERIAL DE APOIO PARA PROFESSORES para baixar, imprimir e criar.</p>
        <p className="mt-1">Os arquivos são digitais. A impressão e o uso em sala dependem do planejamento do professor.</p>
        <p className="mt-1">Produto digital • Não há envio de produto físico.</p>
      </footer>
    </>
  );
}
