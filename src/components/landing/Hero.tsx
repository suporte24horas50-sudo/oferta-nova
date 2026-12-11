import { ArrowRight } from "./Icons";
import { VideoDemo } from "./VideoDemo";

import { OFFER_TERMS, PLANS } from "@/config/offer";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="reference-hero overflow-hidden" aria-labelledby="hero-titulo">
      <div className="mx-auto max-w-5xl px-5 pb-12 pt-10 text-center md:pb-16 md:pt-16">
        <span className="inline-flex rounded-full bg-orange-100 px-5 py-2 text-sm font-extrabold uppercase text-orange-600">
          🍱 Ferramenta para quem vende marmitas
        </span>
        <h1 id="hero-titulo" className="reference-title mx-auto mt-5 max-w-4xl text-4xl leading-[1.02] md:text-6xl lg:text-7xl">
          DESCUBRA QUANTO CUSTA CADA MARMITA E SAIBA QUANTO COBRAR
        </h1>
        <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-stone-700 md:text-2xl">
          Pare de calcular no chute. Organize ingredientes, embalagens, gás e energia em uma calculadora digital feita para sua marmitaria.
        </p>
        <div className="mx-auto mt-7 max-w-[390px]">
          <VideoDemo />
        </div>
        <Button asChild variant="plan" size="xl" className="reference-green-cta mx-auto mt-7 h-auto min-h-16 w-full max-w-2xl whitespace-normal px-6 py-5 text-base md:text-xl">
          <a href="#planos">QUERO CALCULAR O PREÇO DAS MINHAS MARMITAS <ArrowRight aria-hidden /></a>
        </Button>
        <p className="mt-4 text-sm font-semibold text-stone-600">
          Acesso digital a partir de R$ {PLANS.essencial.priceLabel}
          {OFFER_TERMS.pagamentoUnico === true ? " · Pagamento único" : ""}
          {OFFER_TERMS.garantiaDias ? ` · ${OFFER_TERMS.garantiaDias} dias de garantia` : ""}
        </p>
      </div>
    </section>
  );
}
