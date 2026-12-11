import React from "react";

import { PRODUCT_DEMONSTRATION } from "@/config/offer";
import { cn } from "@/lib/utils";

/** Vídeo sob demanda: exibe miniatura com botão de reprodução e carrega o vídeo só ao clicar. */
export function VideoDemo({ className }: { className?: string }) {
  const [playing, setPlaying] = React.useState(false);
  const [videoError, setVideoError] = React.useState(false);

  return (
    <div
      className={cn("relative overflow-hidden rounded-xl border border-border bg-muted aspect-[9/16] w-full max-w-md mx-auto md:max-w-lg", className)}
    >
      {!playing && (
        <>
          <img
            src={PRODUCT_DEMONSTRATION.poster}
            alt="Miniatura da demonstração da calculadora"
            className="h-full w-full object-cover"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <button
            onClick={() => { setVideoError(false); setPlaying(true); }}
            aria-label="Assistir à demonstração da calculadora"
            className="absolute inset-0 flex items-center justify-center bg-black/40 hover:bg-black/50 transition-colors"
          >
            <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white/95 shadow-lg">
              <span
                className="ml-1 h-0 w-0 border-y-[12px] border-l-[20px] border-y-transparent border-l-cta"
                aria-hidden
              />
            </span>
            <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-xs font-semibold text-white/90">
              Assistir demonstração
            </span>
          </button>
        </>
      )}
      {playing && !videoError && (
        <video
          aria-label="Demonstração do Preço Certo da Marmita — calculadora em funcionamento"
          className="h-full w-full object-cover"
          width={PRODUCT_DEMONSTRATION.width}
          height={PRODUCT_DEMONSTRATION.height}
          poster={PRODUCT_DEMONSTRATION.poster}
          controls
          playsInline
          preload="none"
          autoPlay
          onError={() => setVideoError(true)}
        >
          <source src={PRODUCT_DEMONSTRATION.src} type="video/mp4" />
        </video>
      )}
      {playing && videoError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-card p-5 text-center">
          <img
            src={PRODUCT_DEMONSTRATION.poster}
            alt="Prévia da demonstração da calculadora"
            className="absolute inset-0 h-full w-full object-cover opacity-20"
            loading="lazy"
            decoding="async"
          />
          <p className="relative text-sm font-semibold text-primary-deep">
            Não foi possível reproduzir o vídeo aqui.
          </p>
          <a
            href={PRODUCT_DEMONSTRATION.src}
            target="_blank"
            rel="noreferrer"
            className="relative rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
          >
            Abrir demonstração
          </a>
          <button
            type="button"
            onClick={() => { setVideoError(false); setPlaying(false); }}
            className="relative text-xs font-semibold text-muted-foreground underline"
          >
            Voltar à prévia
          </button>
        </div>
      )}
    </div>
  );
}
