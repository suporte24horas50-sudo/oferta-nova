import { useEffect, useState } from "react";
import { ChevronDown } from "./Icons";

import { Button } from "@/components/ui/button";
import { FAQ, OFFER_TERMS } from "@/config/offer";
import { SectionHeading } from "./Sections";

export function FaqSection() {
  return (
    <section className="section-pad bg-card" aria-labelledby="faq-titulo">
      <div className="mx-auto max-w-3xl px-5">
        {OFFER_TERMS.garantiaDias !== null && OFFER_TERMS.garantiaDias > 0 && (
          <div className="mb-7 border-l-4 border-primary pl-4">
            <p className="text-xl font-extrabold text-primary">
              Garantia de {OFFER_TERMS.garantiaDias} dias
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Válida nos dois planos. Solicite o reembolso pela Cakto dentro do prazo.
            </p>
          </div>
        )}
        <SectionHeading id="faq-titulo" eyebrow="Garantia e FAQ" title="Perguntas frequentes" />
        <div className="mt-6">
          {FAQ.map((item) => (
            <details key={item.q} name="faq" className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-bold [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <div className="pb-4 text-base text-muted-foreground">{item.a}</div>
            </details>
          ))}
        </div>
        {OFFER_TERMS.suporte && (
          <p className="mt-5 break-words text-sm text-muted-foreground">
            Suporte pelo {OFFER_TERMS.suporte}.
          </p>
        )}
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-primary-deep px-5 pb-28 pt-8 text-center text-sm text-primary-foreground/70 md:pb-8">
      <p>
        © {new Date().getFullYear()} Preço Certo da Marmita. Ferramenta digital de apoio ao cálculo
        de custos.
      </p>
      <p className="mt-1">
        Os resultados dependem dos dados informados por você. Não há garantia de lucro.
      </p>
    </footer>
  );
}

/** CTA fixo no celular; some quando os planos estão na tela. */
export function StickyMobileCta() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = document.getElementById("planos");
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setHidden(entries.some((e) => e.isIntersecting)),
      {
        threshold: 0.05,
      },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 px-4 py-3 backdrop-blur transition-transform duration-300 md:hidden ${
        hidden ? "translate-y-full" : "translate-y-0"
      }`}
      aria-hidden={hidden}
    >
      <Button asChild variant="plan" size="xl" className="w-full">
        <a href="#planos" tabIndex={hidden ? -1 : 0}>
          QUERO DESCOBRIR QUANTO COBRAR PELAS MINHAS MARMITAS
        </a>
      </Button>
    </div>
  );
}
