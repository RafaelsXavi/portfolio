"use client";
import { useEffect, useRef, type CSSProperties } from "react";

const steps = [
  { label: "Pedido recebido", time: "19:42" },
  { label: "Confirmado pela loja", time: "19:43" },
  { label: "Em preparo", time: "19:51" },
  { label: "Saiu para entrega", time: "20:04" },
  { label: "Entregue", time: "20:19" },
];

/**
 * Ilustra o fluxo real de status de pedido implementado no Adega Jhow.
 * As etapas acendem em sequência via CSS quando o ticket entra na tela
 * (respeita prefers-reduced-motion).
 */
export default function OrderTicket() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const play = () => {
      el.dataset.playing = "true";
    };
    if (typeof IntersectionObserver === "undefined") {
      play();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          play();
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={ref} className="ticket relative mx-auto w-full max-w-sm">
      <div className="rounded-t-md border border-b-0 border-line bg-surface px-6 pb-5 pt-6 shadow-[0_1px_0_#dce3e8,0_18px_40px_-24px_rgb(20_32_43/0.35)]">
        <div className="flex items-baseline justify-between border-b border-dashed border-line pb-4">
          <div>
            <p className="text-sm text-slate">Pedido</p>
            <p className="text-2xl font-semibold tabular-nums tracking-tight">#0427</p>
          </div>
          <p className="text-right text-sm text-slate">
            Delivery
            <br />
            <span className="tabular-nums text-ink">R$ 86,40</span>
          </p>
        </div>

        <ol className="mt-5" aria-label="Etapas do pedido">
          {steps.map((step, i) => {
            const last = i === steps.length - 1;
            return (
              <li
                key={step.label}
                className={`ticket-step relative flex items-start gap-4 pb-5 last:pb-0 ${last ? "is-last" : ""}`}
                style={{ "--i": i } as CSSProperties}
              >
                {!last && (
                  <span aria-hidden className="absolute left-[7px] top-4 h-full w-0.5 bg-line">
                    <span className="rail block h-full w-full bg-petrol" />
                  </span>
                )}
                <span aria-hidden className="dot relative z-10 mt-0.5 h-4 w-4 shrink-0 rounded-full border-2" />
                <span className="label flex-1 text-[15px] leading-tight">{step.label}</span>
                <span className="ticket-time text-sm tabular-nums text-slate">{step.time}</span>
              </li>
            );
          })}
        </ol>
      </div>
      {/* Borda serrilhada de comanda */}
      <svg aria-hidden viewBox="0 0 384 12" preserveAspectRatio="none" className="block h-3 w-full">
        <path
          d="M0 0 H384 V2 L376 10 L368 2 L360 10 L352 2 L344 10 L336 2 L328 10 L320 2 L312 10 L304 2 L296 10 L288 2 L280 10 L272 2 L264 10 L256 2 L248 10 L240 2 L232 10 L224 2 L216 10 L208 2 L200 10 L192 2 L184 10 L176 2 L168 10 L160 2 L152 10 L144 2 L136 10 L128 2 L120 10 L112 2 L104 10 L96 2 L88 10 L80 2 L72 10 L64 2 L56 10 L48 2 L40 10 L32 2 L24 10 L16 2 L8 10 L0 2 Z"
          fill="#ffffff"
          stroke="#dce3e8"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <figcaption className="mt-4 text-center text-sm text-slate">
        Fluxo de status do painel de pedidos do Adega Jhow
      </figcaption>
    </figure>
  );
}
