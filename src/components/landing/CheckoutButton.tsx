import type { MouseEvent, ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { PLANS, type PlanId } from "@/config/offer";
import { goToCheckout } from "@/lib/tracking/checkout";
import { cn } from "@/lib/utils";

interface Props {
  planId: PlanId;
  variant: "cta" | "plan";
  className?: string;
  children: ReactNode;
}

/** Botão que leva ao checkout do plano informado (cada plano tem seu link). */
export function CheckoutButton({ planId, variant, className, children }: Props) {
  const plan = PLANS[planId];
  const href = plan.checkoutUrl || "#planos";

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    goToCheckout(planId, event.currentTarget.href);
  }

  return (
    <Button asChild variant={variant} size="xl" className={cn("w-full", className)}>
      {/* A UTMify acrescenta parâmetros a este link antes do React carregar. */}
      <a href={href} onClick={handleClick} data-plan={planId} suppressHydrationWarning>
        {children}
      </a>
    </Button>
  );
}
