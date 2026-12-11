import { BonusMockup } from "./Mockups";
import { BONUSES } from "@/config/offer";

export function BonusSection() {
  const bonuses = BONUSES.filter((b) => b.text.trim() !== "");
  if (bonuses.length === 0) return null;

  return (
    <section className="section-pad bg-[#fff7ed]" aria-labelledby="bonus-titulo">
      <div className="mx-auto max-w-5xl px-5">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex rounded-full bg-orange-600 px-5 py-2 text-sm font-extrabold uppercase text-white">📦 Materiais que acompanham a ferramenta</span>
          <h2 id="bonus-titulo" className="reference-title mt-5 text-3xl md:text-5xl">
            VOCÊ TAMBÉM RECEBE:
            <span className="reference-orange block">MATERIAIS EXTRAS PARA SE ORGANIZAR</span>
          </h2>
          <p className="mt-4 text-lg text-stone-700">Confira o que está incluído em cada plano antes de escolher.</p>
        </div>
        <ul className="mt-9 grid gap-5">
          {bonuses.map((bonus, index) => (
            <li key={bonus.title} className="reference-bonus-card">
              <div className="grid min-h-[130px] place-items-center bg-orange-50 p-3">
                <BonusMockup visual={bonus.visual} />
              </div>
              <div className="flex flex-col justify-center p-4 md:p-6">
                <span className="text-xs font-extrabold uppercase tracking-wide text-orange-600">Material {index + 1}</span>
                <h3 className="mt-1 text-xl font-extrabold text-[#286b59] md:text-2xl">{bonus.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600 md:text-base">{bonus.text}</p>
                <p className="mt-2 text-xs font-bold uppercase text-green-700">Incluído no plano indicado</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
