/** Fonte única da oferta ativa. Adicione apenas os links de pagamento deste produto. */
import demonstrationAsset from "@/assets/demonstracao.mp4.asset.json";
import demonstrationPoster from "@/assets/demonstracao-poster.webp.asset.json";

// Compatibilidade com componentes antigos não utilizados pela rota ativa.
export const PRODUCT_DEMONSTRATION = { src: demonstrationAsset.url, poster: demonstrationPoster.url, width: 720, height: 1280 };
export const PRODUCT_SCREENSHOTS: { notebook?: string; celular?: string; calculadora?: string; ingredientes?: string; resultados?: string } = {};
export const PRODUCT_NAME = "Método Amigurumi & Crochê Criativo";
export const META_PIXEL_ID = "1696434565234298";
export const CHECKOUT_ESSENCIAL = "";
export const CHECKOUT_COMPLETO = "";
// O identificador interno essencial é preservado para manter os controles de rastreamento.
export type PlanId = "essencial" | "completo";
export interface Plan {
  id: PlanId; name: string; value: number; priceLabel: string; checkoutUrl: string;
  cta: string; summary: string; features: string[]; accessMonths: number | null; updates: boolean;
}
export const PLANS: Record<PlanId, Plan> = {
  essencial: {
    id: "essencial", name: "Plano Básico", value: 19.9, priceLabel: "19,90", checkoutUrl: CHECKOUT_ESSENCIAL,
    cta: "QUERO O PLANO BÁSICO", summary: "Para começar no universo do Amigurumi e Crochê.",
    features: ["Conteúdo principal do curso", "Técnicas básicas de crochê", "Introdução aos amigurumis", "Orientações de produção", "Catálogo básico de modelos", "6 meses de acesso", "Garantia de 7 dias"],
    accessMonths: 6, updates: false,
  },
  completo: {
    id: "completo", name: "Plano Completo", value: 37.9, priceLabel: "37,90", checkoutUrl: CHECKOUT_COMPLETO,
    cta: "SIM! QUERO O PLANO COMPLETO", summary: "Tudo o que você precisa para desenvolver suas habilidades no crochê!",
    features: ["Curso completo de Amigurumi e Crochê", "Catálogo de modelos de amigurumis", "Catálogo de bolsas, flores e acessórios", "Guia de precificação para Crochê", "Guia de fornecedores e materiais", "4 bônus exclusivos", "Acesso vitalício ao conteúdo", "Atualizações do material", "Garantia de 7 dias"],
    accessMonths: null, updates: true,
  },
};
export interface OfferTerms { pagamentoUnico: boolean | null; garantiaDias: number | null; suporte: string; }
export const OFFER_TERMS: OfferTerms = { pagamentoUnico: true, garantiaDias: 7, suporte: "" };
export type PlanScope = "todos" | "completo";
export const BONUSES: { visual: "guia" | "planilha" | "video"; title: string; text: string; planos: PlanScope }[] = [
  { visual: "guia", title: "Catálogo Especial de Amigurumis", text: "Uma seleção de modelos para ampliar suas ideias e ter novas peças para produzir.", planos: "completo" },
  { visual: "guia", title: "Catálogo de Bolsas, Flores e Acessórios", text: "Explore outras possibilidades de criação e diversifique seus produtos.", planos: "completo" },
  { visual: "planilha", title: "Guia de Precificação para Crochê", text: "Aprenda a considerar materiais, tempo de produção e outros custos na hora de definir seus preços.", planos: "completo" },
  { visual: "guia", title: "Guia de Fornecedores e Materiais", text: "Tenha referências para encontrar fios, agulhas e acessórios utilizados na produção artesanal.", planos: "completo" },
];
export const DELIVERABLES: { icon: "moldes" | "personagens" | "lembrancinhas" | "recorte" | "tags" | "cartoes" | "guia"; title: string; text: string; planos: PlanScope }[] = [
  { icon: "guia", title: "Curso de Amigurumi e Crochê Criativo", text: "Conteúdo organizado conforme o plano escolhido.", planos: "todos" },
  { icon: "guia", title: "Aulas de pontos básicos e técnicas de produção", text: "Fundamentos para desenvolver suas habilidades e criar suas peças.", planos: "todos" },
  { icon: "personagens", title: "Receitas e modelos de amigurumis", text: "Orientações para produzir bichinhos, bonecos e diferentes modelos.", planos: "todos" },
  { icon: "recorte", title: "Orientações de montagem e acabamento", text: "Aprenda a unir partes, preencher e finalizar suas criações.", planos: "todos" },
  { icon: "lembrancinhas", title: "Técnicas para criar bolsas, flores e acessórios", text: "Conteúdo extra para diversificar suas peças artesanais.", planos: "completo" },
  { icon: "cartoes", title: "Catálogo de modelos", text: "Catálogo básico no plano Básico e catálogo ampliado no Completo.", planos: "todos" },
  { icon: "tags", title: "Guia de precificação para Crochê", text: "Considere materiais, tempo de produção e outros custos ao definir seus preços.", planos: "completo" },
  { icon: "guia", title: "Guia de materiais e fornecedores", text: "Referências para encontrar fios, agulhas e acessórios utilizados na produção artesanal.", planos: "completo" },
  { icon: "guia", title: "Acesso ao conteúdo conforme o plano escolhido", text: "6 meses no Básico e acesso vitalício no Completo.", planos: "todos" },
  { icon: "guia", title: "Garantia de 7 dias", text: "Prazo de garantia informado para os dois planos.", planos: "todos" },
];

export const BENEFITS = [
  { title: "Peças artesanais valorizadas", text: "Crie bichinhos, bonecos, bolsas, flores e presentes personalizados que podem ser comercializados." },
  { title: "Possibilidade de renda extra", text: "Transforme seu conhecimento em produtos artesanais e comece a oferecer suas peças para outras pessoas." },
  { title: "Comece mesmo sem experiência", text: "Aprenda os pontos essenciais e evolua gradualmente, sem precisar dominar todas as técnicas desde o início." },
  { title: "Diversidade de produtos", text: "Tenha diferentes modelos para produzir, personalizar e oferecer aos seus clientes." },
  { title: "Produção em casa", text: "Utilize materiais de crochê e organize seu próprio espaço de produção, sem precisar de uma estrutura profissional." },
];
export const MODULES = [
  { title: "Conhecendo os materiais", text: "Aprenda quais materiais utilizar e como escolher agulhas, fios e acessórios." },
  { title: "Pontos básicos do crochê", text: "Conheça os principais pontos utilizados na produção das peças." },
  { title: "Primeiros passos no Amigurumi", text: "Aprenda técnicas importantes para começar a produzir seus primeiros bichinhos." },
  { title: "Leitura de receitas", text: "Entenda como acompanhar instruções e reproduzir diferentes modelos." },
  { title: "Montagem e acabamento", text: "Aprenda a unir partes, preencher e finalizar suas criações." },
  { title: "Bolsas e acessórios", text: "Explore outras possibilidades de peças para produzir com crochê." },
  { title: "Flores e peças personalizadas", text: "Aprenda a criar produtos diferentes para diversificar seu catálogo." },
  { title: "Precificação e vendas", text: "Entenda como calcular seus custos e definir preços para comercializar suas peças." },
];
export const SUPPORT_MATERIALS: { title: string; text: string; planos: PlanScope }[] = [
  { title: "Catálogo de modelos", text: "Tenha diferentes inspirações de amigurumis, bichinhos e peças artesanais para reproduzir.", planos: "todos" },
  { title: "Guia de materiais", text: "Conheça os principais materiais utilizados na produção e saiba o que procurar na hora de comprar.", planos: "completo" },
  { title: "Orientações de produção", text: "Consulte dicas para organizar seu trabalho e melhorar o acabamento das suas peças.", planos: "todos" },
];
export const COMPARISON = {
  without: ["Dificuldade para entender receitas e gráficos de crochê.", "Pontos irregulares e peças com formatos diferentes do esperado.", "Dúvidas na montagem e no acabamento dos amigurumis.", "Falta de ideias sobre quais modelos produzir."],
  with: ["Aprenda os principais pontos e técnicas do crochê.", "Acompanhe receitas organizadas para produzir diferentes modelos.", "Entenda como montar e finalizar suas peças.", "Tenha um catálogo de ideias para ampliar suas possibilidades de criação."],
};
export const LANDING_COPY = {
  hero: {
    badge: "OFERTA ESPECIAL DE LANÇAMENTO",
    title: "Transforme fios de crochê em peças encantadoras e aprenda a ganhar dinheiro com suas próprias criações!",
    text: "Aprenda a produzir amigurumis, bichinhos, bolsas, flores e peças personalizadas com um passo a passo fácil de acompanhar — mesmo que você esteja começando do zero.",
    complement: "Com o Método Amigurumi & Crochê Criativo, você terá acesso a modelos práticos, orientações e técnicas para criar peças artesanais que podem ser vendidas ou presenteadas.",
    cta: "QUERO APRENDER AMIGURUMI E CROCHÊ",
  },
  intro: { title: "Aprenda a transformar crochê em peças que encantam!", text: "Você não precisa ficar procurando receitas espalhadas pela internet ou tentando descobrir sozinha como montar cada peça. Com um conteúdo organizado, você aprende desde os pontos básicos até a criação de diferentes modelos de amigurumis e outras peças de crochê. O objetivo é ajudar você a desenvolver suas habilidades e ter mais segurança para produzir suas próprias criações." },
  benefits: { title: "Por que aprender Amigurumi e Crochê?" },
  comparison: { title: "De peças improvisadas a criações com acabamento bonito e profissional", text: "O segredo não está apenas em saber segurar uma agulha. É importante conhecer os pontos, acompanhar as receitas e entender como montar e finalizar cada peça.", cta: "QUERO APRENDER O PASSO A PASSO" },
  gallery: { title: "Veja algumas possibilidades do que você poderá criar", text: "Imagine ter diversos modelos para produzir, personalizar e transformar em presentes ou produtos para vender.", caption: "Imagens ilustrativas de peças artesanais. Os modelos disponíveis no material podem variar." },
  modules: { title: "O que você vai aprender?", text: "Um conteúdo organizado para ajudar você a evoluir desde os primeiros pontos até a criação de peças completas." },
  support: { title: "Nunca mais fique sem ideias do que produzir!", text: "Além das aulas, você terá acesso a materiais de apoio para facilitar sua produção e ajudar a colocar o aprendizado em prática." },
  bonuses: { title: "E tem mais: você também receberá materiais especiais!", text: "Além do conteúdo principal, o plano completo inclui materiais extras para facilitar sua jornada no artesanato." },
  inspiration: { title: "Inspire-se em novas criações de crochê", text: "Conheça referências de peças artesanais e imagine novas possibilidades para desenvolver suas próprias criações.", note: "Ainda não há depoimentos reais cadastrados. As imagens desta seção são referências ilustrativas e não representam trabalhos ou avaliações de alunas." },
  received: { title: "Tudo o que você recebe ao entrar" },
  guarantee: { title: "Sua compra é protegida por 7 dias!", subtitle: "Garantia incondicional de 7 dias", text: "Você poderá acessar o conteúdo e conhecer o material. Caso perceba que ele não atende às suas expectativas, poderá solicitar o reembolso dentro do prazo de 7 dias, conforme as condições da garantia.", highlight: "Você não precisa assumir riscos para conhecer o método." },
  closing: { title: "Comece hoje a criar suas próprias peças!", text: "Aprenda novas técnicas, desenvolva sua criatividade e descubra as possibilidades do universo do Amigurumi e do Crochê.", cta: "QUERO ACESSAR O MÉTODO AGORA" },
};
export function buildFaq(terms: OfferTerms): { q: string; a: string }[] {
  return [
    { q: "Preciso saber fazer crochê para começar?", a: "Não! O conteúdo foi organizado para ajudar também quem está começando do zero." },
    { q: "Como receberei o material?", a: "O acesso será enviado digitalmente após a confirmação do pagamento." },
    { q: "O curso ensina a fazer amigurumis?", a: "Sim. Você terá acesso a orientações e modelos para produzir diferentes tipos de amigurumis." },
    { q: "Também aprenderei a fazer bolsas e flores?", a: "Sim. O conteúdo inclui outras possibilidades de peças artesanais em crochê." },
    { q: "Preciso comprar materiais para começar?", a: "Sim. A produção exige fios, agulhas e outros materiais. O guia de materiais ajudará você a entender o que utilizar." },
    { q: "Posso vender as peças que produzir?", a: "O aprendizado pode ser utilizado para desenvolver peças destinadas à comercialização. Os resultados dependem da qualidade, dos custos, da divulgação e das vendas realizadas." },
    { q: "Por quanto tempo terei acesso?", a: "O prazo depende do plano escolhido: 6 meses no Básico e acesso vitalício no Completo." },
    { q: "E se eu não gostar do conteúdo?", a: terms.garantiaDias ? `Você conta com garantia de ${terms.garantiaDias} dias e poderá solicitar o reembolso dentro desse período.` : "Consulte as condições de reembolso no checkout." },
  ];
}
export const FAQ = buildFaq(OFFER_TERMS);
export interface Review { id: string; nome: string; texto: string; nota: number; data?: string; foto?: string; imagem?: string; compraVerificada: boolean; autorizada: boolean; oculta?: boolean; }
export const REVIEWS: Review[] = [];
