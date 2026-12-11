import { cn } from "@/lib/utils";

/** Selo obrigatório em qualquer valor de demonstração. */
export function IllustrativeTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-cta-soft px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-cta",
        className,
      )}
    >
      Exemplo ilustrativo
    </span>
  );
}

const ingredientRows = [
  ["Arroz", "1,2 kg", "R$ 7,20"],
  ["Feijão preto", "800 g", "R$ 6,40"],
  ["Peito de frango", "1,5 kg", "R$ 25,50"],
  ["Legumes", "1 kg", "R$ 8,90"],
  ["Temperos", "—", "R$ 2,00"],
];

function SheetGrid({ compact = false }: { compact?: boolean }) {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-card text-left">
      <div className="flex items-center gap-1.5 border-b border-border bg-primary px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-highlight" />
        <span className="text-[11px] font-semibold text-primary-foreground">
          Ficha técnica · Marmita de frango
        </span>
      </div>
      <table className="w-full text-[11px]">
        <thead className="bg-accent text-accent-foreground">
          <tr>
            <th className="px-3 py-1.5 font-semibold">Ingrediente</th>
            {!compact && <th className="px-3 py-1.5 font-semibold">Qtd. usada</th>}
            <th className="px-3 py-1.5 text-right font-semibold">Custo</th>
          </tr>
        </thead>
        <tbody>
          {ingredientRows.map(([name, qty, cost]) => (
            <tr key={name} className="border-t border-border">
              <td className="px-3 py-1.5">{name}</td>
              {!compact && <td className="px-3 py-1.5 text-muted-foreground">{qty}</td>}
              <td className="px-3 py-1.5 text-right tabular-nums">{cost}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="grid grid-cols-3 gap-px border-t border-border bg-border text-[10px]">
        {[
          ["Rendimento", "10 porções"],
          ["Custo/porção", "R$ 5,00"],
          ["Preço sugerido", "R$ 16,25"],
        ].map(([label, value]) => (
          <div key={label} className="bg-card px-2 py-2">
            <div className="text-muted-foreground">{label}</div>
            <div className="font-display text-sm font-bold text-primary">{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LaptopMockup({ screenshot, className }: { screenshot?: string | undefined; className?: string }) {
  return (
    <div className={cn("w-full", className)}>
      <div className="rounded-t-xl border-[6px] border-b-0 border-primary-deep bg-primary-deep">
        <div className={cn("overflow-hidden rounded-t-md bg-muted p-2", screenshot && "aspect-[16/10]")}>
          {screenshot ? (
            <img src={screenshot} alt="Planilha Preço Certo da Marmita no notebook" className="h-full w-full object-cover object-top" loading="lazy" decoding="async" fetchPriority="low" />
          ) : (
            <SheetGrid />
          )}
        </div>
      </div>
      <div className="mx-auto h-3 w-[108%] -translate-x-[3.7%] rounded-b-xl bg-primary" />
    </div>
  );
}

export function PhoneMockup({ screenshot, className }: { screenshot?: string | undefined; className?: string }) {
  return (
    <div className={cn("w-40 rounded-[1.75rem] border-[6px] border-primary-deep bg-primary-deep shadow-featured", className)}>
      <div className="aspect-[9/18] overflow-hidden rounded-[1.25rem] bg-muted">
        {screenshot ? (
          <img src={screenshot} alt="Planilha Preço Certo da Marmita no celular" className="h-full w-full object-cover object-top" loading="lazy" />
        ) : (
          <div className="flex h-full flex-col gap-2 p-2.5 pt-5">
            <div className="text-[10px] font-semibold text-muted-foreground">Calculadora de preço</div>
            {[
              ["Custo por marmita", "R$ 5,00"],
              ["Embalagem", "R$ 0,90"],
              ["Gás e energia", "R$ 0,60"],
              ["Margem desejada", "60%"],
            ].map(([l, v]) => (
              <div key={l} className="rounded-md bg-card px-2 py-1.5">
                <div className="text-[9px] text-muted-foreground">{l}</div>
                <div className="text-xs font-bold tabular-nums">{v}</div>
              </div>
            ))}
            <div className="mt-auto rounded-md bg-primary px-2 py-2 text-primary-foreground">
              <div className="text-[9px] opacity-80">Preço de venda</div>
              <div className="font-display text-base font-bold">R$ 16,25</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function SheetCardMockup({
  title,
  screenshot,
  variant,
}: {
  title: string;
  screenshot?: string | undefined;
  variant: "calculadora" | "ingredientes" | "resultados";
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
      <div className="aspect-[4/3] bg-muted p-3">
        {screenshot ? (
          <img src={screenshot} alt={title} className="h-full w-full rounded-md object-cover object-top" loading="lazy" />
        ) : variant === "ingredientes" ? (
          <SheetGrid compact />
        ) : variant === "calculadora" ? (
          <div className="grid h-full grid-cols-2 gap-2 text-[11px]">
            {[
              ["Custo da receita", "R$ 50,00"],
              ["Rendimento", "10 porções"],
              ["Embalagens", "R$ 9,00"],
              ["Custos extras", "R$ 6,00"],
            ].map(([l, v]) => (
              <div key={l} className="flex flex-col justify-between rounded-md bg-card p-2">
                <span className="text-muted-foreground">{l}</span>
                <span className="font-display text-base font-bold text-primary tabular-nums">{v}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex h-full flex-col gap-2 rounded-md bg-card p-3">
            <div className="text-[11px] font-semibold text-muted-foreground">Visão do mês</div>
            <div className="flex flex-1 items-end gap-1.5">
              {[45, 60, 52, 75, 68, 82].map((h, i) => (
                <div key={i} className="flex flex-1 flex-col justify-end gap-0.5" style={{ height: "100%" }}>
                  <div className="rounded-sm bg-highlight" style={{ height: `${h}%` }} />
                  <div className="rounded-sm bg-primary" style={{ height: `${h * 0.35}%` }} />
                </div>
              ))}
            </div>
            <div className="flex gap-3 text-[10px] text-muted-foreground">
              <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-sm bg-highlight" />Faturamento</span>
              <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-sm bg-primary" />Custos</span>
            </div>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <span className="font-semibold">{title}</span>
        {!screenshot && <IllustrativeTag />}
      </div>
    </div>
  );
}

/** Representação visual de cada bônus (sem valores reais). */
export function BonusMockup({ visual }: { visual: "guia" | "planilha" | "video" }) {
  return (
    <div className="relative grid aspect-[2.2/1] place-items-center overflow-hidden bg-muted p-4 md:aspect-[16/9] md:p-5" aria-hidden>
      {visual === "guia" && (
        <div className="relative h-full w-[58%]">
          <div className="absolute inset-0 translate-x-3 translate-y-2 rotate-3 rounded-lg bg-secondary" />
          <div className="relative flex h-full flex-col gap-2 rounded-lg border border-border bg-card p-3 shadow-card">
            <div className="rounded bg-primary px-2 py-1 text-[10px] font-bold text-primary-foreground">Guia de preenchimento</div>
            {[1, 2, 3].map((n) => (
              <div key={n} className="flex items-center gap-2">
                <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-cta text-[9px] font-bold text-cta-foreground">
                  {n}
                </span>
                <span className="h-1.5 flex-1 rounded-full bg-border" />
              </div>
            ))}
            <span className="mt-auto h-1.5 w-2/3 rounded-full bg-border" />
          </div>
        </div>
      )}
      {visual === "planilha" && (
        <div className="w-[78%] overflow-hidden rounded-lg border border-border bg-card shadow-card">
          <div className="bg-primary px-3 py-1.5 text-[10px] font-bold text-primary-foreground">Controle financeiro</div>
          <div className="grid grid-cols-3 bg-accent px-3 py-1 text-[9px] font-semibold text-accent-foreground">
            <span>Mês</span>
            <span>Entradas</span>
            <span>Saídas</span>
          </div>
          {[0, 1, 2, 3].map((r) => (
            <div key={r} className="grid grid-cols-3 gap-2 border-t border-border px-3 py-1.5">
              <span className="h-1.5 rounded-full bg-border" />
              <span className="h-1.5 rounded-full bg-highlight" />
              <span className="h-1.5 w-2/3 rounded-full bg-cta-soft" />
            </div>
          ))}
        </div>
      )}
      {visual === "video" && (
        <div className="relative grid aspect-video w-[78%] place-items-center rounded-lg bg-primary-deep shadow-card">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-cta shadow-cta">
            <span className="ml-1 h-0 w-0 border-y-[8px] border-l-[13px] border-y-transparent border-l-cta-foreground" />
          </span>
          <span className="absolute inset-x-3 bottom-2.5 h-1 rounded-full bg-primary">
            <span className="block h-full w-1/3 rounded-full bg-highlight" />
          </span>
        </div>
      )}
    </div>
  );
}
