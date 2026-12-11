import { ArrowRight, Calculator, SlidersHorizontal, Wallet } from "./Icons";
import { Button } from "@/components/ui/button";

import { PRODUCT_SCREENSHOTS } from "@/config/offer";
import { cn } from "@/lib/utils";
import { IllustrativeTag, PhoneMockup, SheetCardMockup } from "./Mockups";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
  id,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  center?: boolean;
  id?: string;
}) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <p className="eyebrow reference-orange">{eyebrow}</p>
      <h2
        id={id}
        className="reference-title mt-2 text-3xl font-extrabold leading-tight md:text-4xl"
      >
        {title}
      </h2>
      {intro && <p className="mt-3 text-base text-muted-foreground">{intro}</p>}
    </div>
  );
}

const solutions = [
  { icon: Calculator, text: "Descubra o custo de produção." },
  { icon: SlidersHorizontal, text: "Simule preços de venda." },
  { icon: Wallet, text: "Organize suas despesas." },
];

export function ProblemSolutionSection() {
  return (
    <section className="section-pad bg-white" aria-labelledby="problema-titulo">
      <div className="mx-auto max-w-5xl px-5">
        <SectionHeading
          id="problema-titulo"
          eyebrow="O problema e a solução"
          title="Não basta somar os ingredientes para definir o preço da sua marmita."
          intro="Embalagens, gás, energia e outros gastos também fazem parte do custo de produção. O Preço Certo da Marmita ajuda você a organizar essas despesas e calcular seus preços com mais clareza."
        />
        <ul className="mt-6 grid gap-3 md:grid-cols-3">
          {solutions.map(({ icon: Icon, text }) => (
            <li
              key={text}
              className="flex items-center gap-3 rounded-lg border border-border bg-background p-4 font-semibold"
            >
              <Icon className="h-5 w-5 shrink-0 text-primary" aria-hidden />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}


export function ProductShowcaseSection() {
  return (
    <section className="section-pad bg-[#fff7ed]" aria-labelledby="recursos-titulo">
      <div className="mx-auto max-w-5xl px-5">
        <SectionHeading
          id="recursos-titulo"
          eyebrow="Conheça a ferramenta"
          title="Veja o que você consegue organizar na sua marmitaria"
          intro="Conheça as principais áreas da calculadora antes de escolher seu plano."
          center
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <SheetCardMockup
            title="Custos por marmita"
            screenshot={PRODUCT_SCREENSHOTS.calculadora}
            variant="calculadora"
          />
          <SheetCardMockup
            title="Ingredientes e receitas"
            screenshot={PRODUCT_SCREENSHOTS.ingredientes}
            variant="ingredientes"
          />
          <SheetCardMockup
            title="Resultados e controle"
            screenshot={PRODUCT_SCREENSHOTS.resultados}
            variant="resultados"
          />
        </div>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          As imagens sem captura real são exemplos ilustrativos da organização da ferramenta.
        </p>
        <div className="mt-7 text-center">
          <Button asChild variant="plan" size="xl" className="w-full max-w-sm">
            <a href="#planos">
              QUERO DESCOBRIR QUANTO COBRAR <ArrowRight aria-hidden />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  return (
    <section className="section-pad" aria-labelledby="funciona-titulo">
      <div className="mx-auto grid max-w-5xl gap-6 px-5 md:grid-cols-[1fr_200px] md:items-center">
        <div>
          <SectionHeading
            id="funciona-titulo"
            eyebrow="Veja por dentro"
            title="Veja como organizar os custos e chegar ao preço de cada marmita." 
            intro="A demonstração abaixo mostra como informar os gastos, visualizar os custos e simular o preço de venda."
          />
          <ol className="mt-6 space-y-4">
            {[
              "Informe os ingredientes e os custos.",
              "Organize as despesas da produção.",
              "Consulte os valores e simule seu preço de venda.",
            ].map((text, i) => (
              <li key={text} className="flex items-center gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-secondary font-bold text-secondary-foreground">
                  {i + 1}
                </span>
                <p className="font-semibold">{text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="mx-auto text-center">
          <PhoneMockup screenshot={PRODUCT_SCREENSHOTS.celular} className="mx-auto w-32" />
          {!PRODUCT_SCREENSHOTS.celular && <IllustrativeTag className="mt-3" />}
        </div>
      </div>
    </section>
  );
}



export function TargetAudienceSection() {
  const audiences = [
    "Quem vende marmitas e ainda calcula os preços de cabeça.",
    "Quem quer descobrir quanto cada receita custa para produzir.",
    "Quem precisa considerar embalagens, gás, energia e perdas.",
    "Quem quer organizar melhor os números da própria marmitaria.",
  ];

  return (
    <section className="section-pad bg-card" aria-labelledby="publico-titulo">
      <div className="mx-auto max-w-5xl px-5">
        <SectionHeading
          id="publico-titulo"
          eyebrow="Para quem é"
          title="Uma ferramenta para quem trabalha com marmitas"
          intro="O Preço Certo foi pensado para ajudar a organizar os custos e tomar decisões de preço com base nos próprios números."
          center
        />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {audiences.map((item) => (
            <li key={item} className="flex items-start gap-3 rounded-xl border border-border bg-background p-5">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground" aria-hidden>✓</span>
              <span className="font-semibold text-primary-deep">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function DeliverySection() {
  const steps = [
    { title: "Finalize a compra", text: "Escolha o plano e conclua o pagamento pelo checkout seguro da Cakto." },
    { title: "Receba as instruções", text: "Após a confirmação do pagamento, as instruções de acesso são enviadas ao e-mail informado no checkout." },
    { title: "Comece a preencher", text: "Abra a ferramenta digital em um dispositivo compatível e informe os custos da sua produção." },
  ];

  return (
    <section className="section-pad bg-card" aria-labelledby="entrega-titulo">
      <div className="mx-auto max-w-5xl px-5">
        <SectionHeading
          id="entrega-titulo"
          eyebrow="Acesso digital"
          title="Como você vai receber a ferramenta"
          intro="Sem produto físico ou envio pelos Correios. O acesso é digital, com instruções encaminhadas após a aprovação do pagamento."
          center
        />
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-xl border border-border bg-background p-6">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-primary text-lg font-extrabold text-primary-foreground">{index + 1}</span>
              <h3 className="mt-4 font-extrabold text-primary-deep">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-center text-xs text-muted-foreground">Você pode acessar pelo celular ou computador usando um aplicativo compatível com planilhas.</p>
      </div>
    </section>
  );
}
