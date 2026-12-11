import { Calculator } from "./Icons";

import { SectionHeading } from "./Sections";

const objections = [
  {
    q: "É difícil de usar se eu não entendo de cálculos?",
    a: "Não. A calculadora já faz as contas para você: basta informar ingredientes, embalagens, gás e energia. O resultado mostra o custo por marmita e o preço de venda sugerido.",
    icon: Calculator,
  },
  {
    q: "Posso usar pelo celular?",
    a: "Sim. Você acessa a planilha pelo celular com qualquer aplicativo compatível com planilhas. O guia de preenchimento orienta cada passo direto na tela do celular.",
  },
  {
    q: "Preciso instalar algum programa?",
    a: "Não. É uma ferramenta digital: você recebe o acesso por e-mail e preenche direto no navegador ou no aplicativo de planilhas que já usa. Não há instalação.",
  },
  {
    q: "Como recebo o acesso depois de comprar?",
    a: "Assim que o pagamento é aprovado, as instruções de acesso são enviadas para o e-mail que você informou no checkout da Cakto.",
  },
  {
    q: "E se eu tiver dúvida ao preencher?",
    a: "O guia de preenchimento acompanha a ferramenta com um passo a passo simples. Nos planos que incluem, o tutorial em vídeo mostra um exemplo já preenchido.",
  },
];

export function ObjectionsSection() {
  return (
    <section className="section-pad bg-card" aria-labelledby="objecoes-titulo">
      <div className="mx-auto max-w-5xl px-5">
        <SectionHeading
          id="objecoes-titulo"
          eyebrow="Tire suas dúvidas"
          title="As perguntas mais comuns antes de começar"
          intro="Se ainda fica alguma coisa no ar, confira abaixo as dúvidas que mais aparecem."
        />
        <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {objections.map(({ q, a, icon: Icon }) => (
            <li
              key={q}
              className="flex flex-col gap-3 rounded-xl border border-border bg-background p-5"
            >
              {Icon && (
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
              )}
              <h4 className="font-semibold text-primary-deep">{q}</h4>
              <p className="flex-1 text-sm text-muted-foreground leading-relaxed">{a}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
