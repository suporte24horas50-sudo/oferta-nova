import { PRODUCT_NAME, type Plan } from "@/config/offer";

type Fbq = (...args: unknown[]) => void;

declare global {
  interface Window {
    fbq?: Fbq;
  }
}

function fbq(...args: unknown[]) {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq(...args);
  }
}

let viewContentSent = false;

/** ViewContent — uma única vez por visita à página, quando a oferta aparece na tela. */
export function trackViewContent() {
  if (viewContentSent) return;
  viewContentSent = true;
  fbq("track", "ViewContent", { content_name: PRODUCT_NAME, content_type: "product" });
}

export function initiateCheckoutPayload(plan: Plan) {
  return { value: plan.value, currency: "BRL", content_name: PRODUCT_NAME };
}

/** InitiateCheckout com o valor do plano clicado. Purchase NUNCA é disparado nesta página. */
export function trackInitiateCheckout(plan: Plan) {
  const eventID = `ic-${plan.id}-${Date.now()}`;
  fbq("track", "InitiateCheckout", initiateCheckoutPayload(plan), { eventID });
}
