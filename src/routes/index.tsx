import { createFileRoute } from "@tanstack/react-router";

import { AmigurumiLanding } from "@/components/landing/AmigurumiLanding";

const title = "Método Amigurumi & Crochê Criativo — Aprenda a criar suas peças";
const description =
  "Aprenda pontos, técnicas, amigurumis, bolsas e flores com o Método Amigurumi & Crochê Criativo. Planos a partir de R$19,90 e garantia de 7 dias.";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://moldesparaonatal.lovable.app" }],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "product" },
      { property: "og:url", content: "https://moldesparaonatal.lovable.app" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
  }),
  component: AmigurumiLanding,
});
