import { describe, expect, it } from "vitest";

import { PLANS, META_PIXEL_ID } from "@/config/offer";
import { initiateCheckoutPayload } from "@/lib/tracking/pixel";
import { CLARITY_SCRIPT, META_PIXEL_SCRIPT, UTMIFY_SCRIPT } from "@/lib/tracking/scripts";
import { appendTrackingParams, buildCheckoutUrl, pickTrackingParams } from "@/lib/tracking/utm";

describe("planos", () => {
  it("Plano Básico custa R$ 19,90", () => {
    expect(PLANS.essencial.value).toBe(19.9);
    expect(PLANS.essencial.priceLabel).toBe("19,90");
  });

  it("Plano Completo custa R$ 37,90", () => {
    expect(PLANS.completo.value).toBe(37.9);
    expect(PLANS.completo.priceLabel).toBe("37,90");
  });

  it("os dois checkouts ficam vazios até o envio dos novos links", () => {
    expect(PLANS.essencial.checkoutUrl).toBe("");
    expect(PLANS.completo.checkoutUrl).toBe("");
  });

  it("os dois planos não usam o mesmo checkout quando configurados", () => {
    const a = PLANS.essencial.checkoutUrl;
    const b = PLANS.completo.checkoutUrl;
    if (a && b) expect(a).not.toBe(b);
  });
});

describe("Meta Pixel", () => {
  it("usa somente o Pixel 1696434565234298", () => {
    expect(META_PIXEL_ID).toBe("1696434565234298");
    expect(META_PIXEL_SCRIPT.match(/fbq\('init'/g)).toHaveLength(1);
    expect(META_PIXEL_SCRIPT).toContain(`fbq('init','1696434565234298')`);
  });

  it("InitiateCheckout envia o valor de cada plano em BRL", () => {
    expect(initiateCheckoutPayload(PLANS.essencial)).toEqual({
      value: 19.9,
      currency: "BRL",
      content_name: "Método Amigurumi & Crochê Criativo",
    });
    expect(initiateCheckoutPayload(PLANS.completo)).toEqual({
      value: 37.9,
      currency: "BRL",
      content_name: "Método Amigurumi & Crochê Criativo",
    });
  });

  it("o código-base não dispara Purchase", () => {
    expect(META_PIXEL_SCRIPT).not.toContain("Purchase");
  });
});

describe("UTMify", () => {
  it("carrega o script da UTMify", () => {
    expect(UTMIFY_SCRIPT).toContain('atob("DJTYNL0NJN21cPa27e');
  });
});

describe("UTMs no checkout", () => {
  it("captura só os parâmetros de rastreamento da URL", () => {
    expect(pickTrackingParams("?utm_source=fb&utm_campaign=amigurumi-croche&foo=1")).toEqual({
      utm_source: "fb",
      utm_campaign: "amigurumi-croche",
    });
  });

  it("anexa as UTMs ao link de checkout", () => {
    const url = appendTrackingParams("https://pay.cakto.com.br/abc", {
      utm_source: "facebook",
      utm_medium: "cpc",
      utm_campaign: "c1",
      utm_content: "ad1",
      utm_term: "t1",
    });
    const params = new URL(url).searchParams;
    expect(params.get("utm_source")).toBe("facebook");
    expect(params.get("utm_medium")).toBe("cpc");
    expect(params.get("utm_campaign")).toBe("c1");
    expect(params.get("utm_content")).toBe("ad1");
    expect(params.get("utm_term")).toBe("t1");
  });

  it("não sobrescreve nem duplica parâmetros já existentes no checkout", () => {
    const url = appendTrackingParams("https://pay.cakto.com.br/abc?utm_source=original&x=1", {
      utm_source: "novo",
      utm_medium: "cpc",
    });
    const params = new URL(url).searchParams;
    expect(params.getAll("utm_source")).toEqual(["original"]);
    expect(params.get("utm_medium")).toBe("cpc");
    expect(params.get("x")).toBe("1");
  });

  it("mantém parâmetros do link da Cakto e os adicionados pela UTMify, sem duplicar", () => {
    const url = buildCheckoutUrl(
      "https://pay.cakto.com.br/abc?ref=cakto",
      "https://pay.cakto.com.br/abc?ref=outro&utm_content=ad1::x::",
      { utm_source: "facebook", utm_content: "ad1" },
    );
    const params = new URL(url).searchParams;
    expect(params.getAll("ref")).toEqual(["cakto"]);
    expect(params.getAll("utm_content")).toEqual(["ad1::x::"]);
    expect(params.get("utm_source")).toBe("facebook");
  });
});

describe("Microsoft Clarity", () => {
  it("usa o projeto zhekjkjs1w", () => {
    expect(CLARITY_SCRIPT).toContain('"clarity", "script", "zhekjkjs1w"');
  });
});
