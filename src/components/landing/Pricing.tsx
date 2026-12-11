import { useEffect, useRef } from "react";
import { Star } from "./Icons";

import { OFFER_TERMS, PLANS } from "@/config/offer";
import { trackViewContent } from "@/lib/tracking/pixel";
import { CheckoutButton } from "./CheckoutButton";

export function PricingSection() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        trackViewContent();
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const essencial = PLANS.essencial;
  const completo = PLANS.completo;
  return (
    <section id="planos" ref={ref} className="reference-green-section section-pad scroll-mt-4" aria-labelledby="planos-titulo">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-10 text-center">
          <div className="mx-auto inline-flex rounded-full bg-white/15 px-5 py-2 text-sm font-extrabold uppercase tracking-wide text-white">
            🍱 Escolha a opção ideal para sua marmitaria
          </div>
          <h2 id="planos-titulo" className="reference-section-title mt-5 text-4xl text-white md:text-6xl">ESCOLHA SEU PLANO</h2>
          <p className="mt-3 text-lg font-semibold text-white/85 md:text-xl">Acesso digital · Pagamento único · Comece a organizar seus custos</p>
        </div>
        <div className="grid items-stretch gap-7 md:grid-cols-2">
          <article className="reference-plan-card relative flex flex-col border-t-[10px] border-orange-500 p-6 md:p-9">
            <span className="mx-auto rounded-full bg-orange-100 px-5 py-2 text-sm font-extrabold uppercase text-orange-600">⚡ Plano essencial</span>
            <h3 className="mt-5 text-center text-2xl font-extrabold text-[#f4510b] md:text-3xl">{essencial.name}</h3>
            <p className="mt-2 text-center text-base font-semibold text-stone-600">O necessário para começar a calcular.</p>
            <ul className="mt-7 flex-1 space-y-4 text-base font-semibold text-stone-800 md:text-lg">
              {essencial.features.map((feature) => <li key={feature} className="flex gap-3"><span className="font-black text-green-600">✓</span><span>{feature}</span></li>)}
            </ul>
            <p className="mt-8 text-center text-sm font-bold text-stone-500">PAGAMENTO ÚNICO</p>
            <p className="mt-3 text-center text-xl font-extrabold text-red-600 line-through decoration-2">De R$ 69,90</p>
            <p className="mt-1 text-center text-5xl font-black tracking-tight text-[#286b59] md:text-6xl">R$ {essencial.priceLabel}</p>
            <CheckoutButton planId="essencial" variant="plan" className="reference-green-cta mt-6 h-auto min-h-16 w-full whitespace-normal px-4 py-4 text-lg">COMPRAR AGORA</CheckoutButton>
          </article>
          <article className="reference-plan-card relative flex flex-col border-t-[10px] border-green-600 p-6 md:p-9">
            <span className="mx-auto rounded-full bg-orange-600 px-5 py-2 text-sm font-extrabold uppercase text-white">🔥 Plano mais completo · Melhor escolha</span>
            <h3 className="mt-5 text-center text-2xl font-extrabold text-[#f4510b] md:text-3xl">{completo.name}</h3>
            <p className="mt-2 text-center text-base font-semibold text-stone-600">Mais recursos para acompanhar sua produção.</p>
            <ul className="mt-7 flex-1 space-y-4 text-base font-semibold text-stone-800 md:text-lg">
              {completo.features.map((feature) => <li key={feature} className="flex gap-3"><span className="font-black text-green-600">✓</span><span>{feature}</span></li>)}
            </ul>
            <p className="mt-8 text-center text-sm font-bold text-stone-500">PAGAMENTO ÚNICO</p>
            <p className="mt-3 text-center text-xl font-extrabold text-red-600 line-through decoration-2">De R$ 97,90</p>
            <p className="mt-1 text-center text-5xl font-black tracking-tight text-[#286b59] md:text-6xl">R$ {completo.priceLabel}</p>
            <p className="mt-2 text-center text-sm font-extrabold text-green-700">Apenas R$ 5,00 a mais que o Essencial</p>
            <CheckoutButton planId="completo" variant="plan" className="reference-green-cta mt-6 h-auto min-h-16 w-full whitespace-normal px-4 py-4 text-lg">COMPRAR AGORA</CheckoutButton>
          </article>
        </div>
        <p className="mt-7 text-center text-sm text-white/85">Produto digital. Após a confirmação do pagamento, as instruções de acesso são enviadas ao e-mail informado no checkout.</p>
        {OFFER_TERMS.garantiaDias !== null && OFFER_TERMS.garantiaDias > 0 && (
          <p className="mt-4 text-center text-base font-extrabold text-white">✓ {OFFER_TERMS.garantiaDias} dias de garantia nos dois planos</p>
        )}
      </div>
    </section>
  );
}
