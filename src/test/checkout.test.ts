import { afterEach, describe, expect, it, vi } from "vitest";
const { toast } = vi.hoisted(() => ({ toast: vi.fn() }));
vi.mock("sonner", () => ({ toast }));
import { goToCheckout } from "@/lib/tracking/checkout";

afterEach(() => { vi.restoreAllMocks(); toast.mockClear(); delete window.fbq; });
describe("checkouts ainda não enviados", () => {
  it.each(["essencial", "completo"] as const)("%s avisa e não dispara InitiateCheckout nem navega", async id => {
    const pixel = vi.fn(); window.fbq = pixel;
    const timer = vi.spyOn(window, "setTimeout");
    const initial = window.location.href;
    goToCheckout(id, "https://pay.cakto.com.br/link-antigo");
    await vi.waitFor(() => expect(toast).toHaveBeenCalledWith("Checkout em configuração", expect.any(Object)));
    expect(pixel).not.toHaveBeenCalled();
    expect(timer).not.toHaveBeenCalled();
    expect(window.location.href).toBe(initial);
  });
});
