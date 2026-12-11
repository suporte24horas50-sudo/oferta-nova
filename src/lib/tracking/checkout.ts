import { PLANS, type PlanId } from "@/config/offer";
import { trackInitiateCheckout } from "./pixel";
import { buildCheckoutUrl, getTrackingParams } from "./utm";

let navigating = false;

/**
 * Clique em um botão de plano: dispara InitiateCheckout com o valor do plano,
 * monta o link com as UTMs preservadas e segue para o checkout correspondente.
 * `currentHref` é o href atual do botão (a UTMify pode já ter adicionado parâmetros).
 */
export function goToCheckout(planId: PlanId, currentHref?: string) {
  const plan = PLANS[planId];
  if (!plan.checkoutUrl) {
    // Só baixa o sistema de avisos se algum checkout estiver sem configurar.
    void import("sonner").then(({ toast }) => {
      toast("Checkout em configuração", {
        description: `O link de pagamento do ${plan.name} ainda não foi adicionado.`,
      });
    });
    return;
  }
  if (navigating) return; // evita evento duplicado em clique duplo
  navigating = true;

  const url = buildCheckoutUrl(plan.checkoutUrl, currentHref, getTrackingParams());
  trackInitiateCheckout(plan);

  // pequena espera para o evento ser enviado antes de sair da página
  window.setTimeout(() => {
    window.location.assign(url);
    window.setTimeout(() => (navigating = false), 2000);
  }, 250);
}
