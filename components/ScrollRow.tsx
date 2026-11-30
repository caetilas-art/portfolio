"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  children: ReactNode;
  /** Classes da faixa rolável (gap, padding, etc.). */
  className?: string;
  /** Classes do contêiner externo (margens, bordas). */
  wrapperClassName?: string;
  role?: string;
  "aria-label"?: string;
  /** Cor do fundo atrás das setas, para o degradê combinar com a seção. */
  fadeFrom?: string;
};

/**
 * Faixa horizontal com setas ‹ › que aparecem só quando há itens fora da tela.
 * Funciona com toque/arrasto no celular e com clique nas setas no desktop.
 */
export default function ScrollRow({
  children,
  className = "",
  wrapperClassName = "",
  role,
  "aria-label": ariaLabel,
  fadeFrom = "from-ink",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    for (const child of Array.from(el.children)) ro.observe(child);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [update, children]);

  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.7, 160), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className={`relative ${wrapperClassName}`}>
      <div ref={ref} role={role} aria-label={ariaLabel} className={`no-scrollbar flex overflow-x-auto scroll-smooth ${className}`}>
        {children}
      </div>

      <Arrow side="left" visible={canLeft} onClick={() => scroll(-1)} fadeFrom={fadeFrom} />
      <Arrow side="right" visible={canRight} onClick={() => scroll(1)} fadeFrom={fadeFrom} />
    </div>
  );
}

function Arrow({
  side,
  visible,
  onClick,
  fadeFrom,
}: {
  side: "left" | "right";
  visible: boolean;
  onClick: () => void;
  fadeFrom: string;
}) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <div
      aria-hidden={!visible}
      className={`pointer-events-none absolute inset-y-0 z-10 flex items-center transition-opacity duration-200 ${
        side === "left" ? `left-0 bg-gradient-to-r ${fadeFrom} to-transparent pr-8` : `right-0 bg-gradient-to-l ${fadeFrom} to-transparent pl-8`
      } ${visible ? "opacity-100" : "opacity-0"}`}
    >
      <button
        type="button"
        tabIndex={visible ? 0 : -1}
        onClick={onClick}
        aria-label={side === "left" ? "Rolar para a esquerda" : "Rolar para a direita"}
        className={`grid size-9 place-items-center rounded-full border border-line bg-card text-paper shadow-lg transition hover:border-amber hover:bg-amber hover:text-ink ${
          visible ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <Icon className="size-4" />
      </button>
    </div>
  );
}
