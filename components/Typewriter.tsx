"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

type Paragraph = { text: string; className?: string };

type Props = {
  paragraphs: Paragraph[];
  /** caracteres por segundo */
  speed?: number;
  /** pausa antes de começar (ms) */
  delay?: number;
  className?: string;
};

/**
 * Escreve os parágrafos letra a letra quando entram na tela.
 * - O texto completo fica invisível por baixo, então o layout não "pula".
 * - Leitores de tela recebem o texto inteiro de uma vez (sr-only).
 * - Com "reduzir movimento" ativado, o texto aparece pronto.
 */
export default function Typewriter({ paragraphs, speed = 75, delay = 150, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const total = paragraphs.reduce((n, p) => n + p.text.length, 0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) return;
    let raf = 0;
    let start = 0;
    const tick = (t: number) => {
      if (!start) start = t + delay;
      const n = Math.max(0, Math.floor(((t - start) / 1000) * speed));
      setCount(Math.min(n, total));
      if (n < total) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, total, speed, delay]);

  const shown = reduce && inView ? total : count;
  const done = shown >= total;
  // posição inicial de cada parágrafo dentro do texto total
  const offsets = paragraphs.map((_, i) =>
    paragraphs.slice(0, i).reduce((n, p) => n + p.text.length, 0),
  );

  return (
    <div ref={ref} className={className}>
      {paragraphs.map((p, i) => {
        const offset = offsets[i];
        const visible = Math.max(0, Math.min(p.text.length, shown - offset));
        const typing = !done && visible > 0 && visible < p.text.length;
        const waitingHere = !done && visible === 0 && shown === offset && inView;
        return (
          <p key={i} className={`relative ${p.className ?? ""}`}>
            <span className="sr-only">{p.text}</span>
            {/* reserva o espaço do texto final */}
            <span aria-hidden className="invisible">{p.text}</span>
            <span aria-hidden className="absolute inset-0">
              {p.text.slice(0, visible)}
              {(typing || waitingHere) && (
                <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] animate-pulse bg-amber" />
              )}
            </span>
          </p>
        );
      })}
    </div>
  );
}
