import { useEffect, useState } from "react";

const STORAGE_KEY = "preco-certo-promo-expira-em";
const DURATION_MS = 15 * 60 * 1000;

export function CountdownBanner() {
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);

  useEffect(() => {
    let expiresAt: number;

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? Number(saved) : NaN;
      expiresAt = Number.isFinite(parsed) && parsed > 0 ? parsed : Date.now() + DURATION_MS;
      if (!Number.isFinite(parsed) || parsed <= 0) {
        window.localStorage.setItem(STORAGE_KEY, String(expiresAt));
      }
    } catch {
      expiresAt = Date.now() + DURATION_MS;
    }

    const update = () => {
      setSecondsLeft(Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000)));
    };

    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div
      className="w-full bg-[#236b5a] px-4 py-3 text-center text-sm font-extrabold text-white sm:text-base"
      role="timer"
      aria-live="off"
      aria-label={`Tempo restante da oferta: ${minutes} minutos e ${seconds} segundos`}
    >
      <span aria-hidden="true">⏰ </span>
      {secondsLeft > 0
        ? <>Sua condição especial termina em <span className="tabular-nums">{minutes}:{seconds}</span></>
        : <>O período desta condição especial terminou</>}
    </div>
  );
}
