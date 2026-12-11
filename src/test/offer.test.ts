import { describe, expect, it } from "vitest";
import { BONUSES, buildFaq, META_PIXEL_ID, OFFER_TERMS, PLANS, PRODUCT_NAME, REVIEWS } from "@/config/offer";
describe("oferta Amigurumi", () => {
  it("usa o produto confirmado", () => { expect(PRODUCT_NAME).toBe("Método Amigurumi & Crochê Criativo"); });
  it("Básico custa R$19,90", () => { expect(PLANS.essencial.value).toBe(19.9); });
  it("Completo custa R$37,90", () => { expect(PLANS.completo.value).toBe(37.9); });
  it("Básico tem seis meses de acesso", () => { expect(PLANS.essencial.accessMonths).toBe(6); });
  it("Completo tem acesso vitalício", () => { expect(PLANS.completo.accessMonths).toBeNull(); });
  it("Completo inclui atualizações", () => { expect(PLANS.completo.updates).toBe(true); });
  it("ambos têm pagamento único", () => { expect(OFFER_TERMS.pagamentoUnico).toBe(true); });
  it("garantia é de sete dias", () => { expect(OFFER_TERMS.garantiaDias).toBe(7); expect(buildFaq(OFFER_TERMS).at(-1)?.a).toContain("7 dias"); });
  it("Básico não reutiliza checkout antigo", () => { expect(PLANS.essencial.checkoutUrl).toBe(""); });
  it("Completo não reutiliza checkout antigo", () => { expect(PLANS.completo.checkoutUrl).toBe(""); });
  it("quatro bônus exclusivos do Completo", () => { expect(BONUSES).toHaveLength(4); expect(BONUSES.every(bonus => bonus.planos === "completo")).toBe(true); expect(BONUSES.map(bonus => bonus.title)).toEqual(["Catálogo Especial de Amigurumis", "Catálogo de Bolsas, Flores e Acessórios", "Guia de Precificação para Crochê", "Guia de Fornecedores e Materiais"]); });
  it("não publica avaliações fictícias", () => { expect(REVIEWS).toEqual([]); });
  it("preserva o Pixel informado", () => { expect(META_PIXEL_ID).toBe("1696434565234298"); });
});
