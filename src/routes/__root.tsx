import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { lazy, Suspense, useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import bricolageFont from "@/assets/bricolage-grotesque-latin.woff2.asset.json";
import figtreeFont from "@/assets/figtree-latin.woff2.asset.json";
import { META_PIXEL_ID, PLANS } from "@/config/offer";
import { CLARITY_SCRIPT, META_PIXEL_SCRIPT, UTMIFY_SCRIPT } from "@/lib/tracking/scripts";
import { captureTrackingParams } from "@/lib/tracking/utm";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const Toaster = lazy(() =>
  import("@/components/ui/sonner").then((module) => ({ default: module.Toaster })),
);
const hasUnconfiguredCheckout = Object.values(PLANS).some((plan) => !plan.checkoutUrl);

export const Route = createRootRoute({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0b0e0c" },
      { title: "Método Amigurumi & Crochê Criativo" },
      { name: "description", content: "Aprenda a criar amigurumis, bolsas, flores e peças artesanais de crochê com conteúdo organizado." },
      { property: "og:title", content: "Método Amigurumi & Crochê Criativo" },
      { property: "og:description", content: "Aprenda a criar amigurumis, bolsas, flores e peças artesanais de crochê com conteúdo organizado." },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "preload",
        as: "font",
        href: bricolageFont.url,
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        as: "font",
        href: figtreeFont.url,
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "dns-prefetch", href: "//pay.cakto.com.br" },
      { rel: "preconnect", href: "https://pay.cakto.com.br", crossOrigin: "anonymous" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
        {/* Meta Pixel e UTMify iniciam no head; Clarity entra uma única vez após load/idle. */}
        <script dangerouslySetInnerHTML={{ __html: META_PIXEL_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: UTMIFY_SCRIPT }} />
      </head>
      <body>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          />
        </noscript>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  useEffect(() => {
    captureTrackingParams();
  }, []);

  // Clarity is useful for session analysis, but is not required to render the offer.
  // Load it after the initial page load/idle so it does not compete with the landing page.
  useEffect(() => {
    let cancelled = false;
    let idleId: number | undefined;
    let fallbackId: number | undefined;

    const runClarity = () => {
      if (cancelled || document.querySelector("[data-deferred-clarity]")) return;
      const script = document.createElement("script");
      script.dataset["deferredClarity"] = "true";
      script.textContent = CLARITY_SCRIPT;
      document.head.appendChild(script);
    };

    const scheduleClarity = () => {
      const idleWindow = window as Window & {
        requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
        cancelIdleCallback?: (handle: number) => void;
      };

      if (idleWindow.requestIdleCallback) {
        idleId = idleWindow.requestIdleCallback(runClarity, { timeout: 5000 });
      } else {
        fallbackId = window.setTimeout(runClarity, 1800);
      }
    };

    if (document.readyState === "complete") {
      scheduleClarity();
    } else {
      window.addEventListener("load", scheduleClarity, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", scheduleClarity);
      const idleWindow = window as Window & {
        cancelIdleCallback?: (handle: number) => void;
      };
      if (idleId !== undefined) idleWindow.cancelIdleCallback?.(idleId);
      if (fallbackId !== undefined) window.clearTimeout(fallbackId);
    };
  }, []);

  return (
    <>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      {hasUnconfiguredCheckout && (
        <Suspense fallback={null}>
          <Toaster position="top-center" />
        </Suspense>
      )}
    </>
  );
}
