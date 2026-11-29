"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

const ROW_1 = [
  "Desde 2021 na área criativa",
  "Atuação no setor cultural",
  "Sesc Ribeirão Preto",
  "Biblioteca Sinhá Junqueira",
  "Feira Internacional do Livro de Ribeirão Preto",
  "CUFA",
  "Agência Cato Mídias",
];

const ROW_2 = [
  "Fotografia",
  "Videomaker",
  "Direção de Arte",
  "Social Media",
  "Motion & Design",
  "Sites & Sistemas",
  "Inteligência Artificial",
];

const COPIES = 4;

/** Mantém v dentro de [min, max) — é o que deixa o loop sem emenda. */
const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

/**
 * Fileira em loop infinito: corre sempre, mesmo com a página parada.
 * A direção é fixa (negativo = esquerda, positivo = direita); a rolagem só acelera, nunca inverte.
 * baseVelocity em % da largura de uma cópia por segundo.
 */
function Row({
  items,
  baseVelocity,
  variant,
}: {
  items: string[];
  baseVelocity: number;
  variant: "display" | "mono";
}) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  // rolar para qualquer lado dá um empurrão extra de velocidade (até 3x)
  const boost = useTransform(smoothVelocity, (v) => Math.min(Math.abs(v) / 1000, 1) * 3);

  const copyPct = 100 / COPIES;
  const x = useTransform(baseX, (v) => `${wrap(-copyPct, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    // limita o passo para não dar "pulo" ao voltar de outra aba
    const dt = Math.min(delta, 64) / 1000;
    const move = baseVelocity * (1 + boost.get()) * dt;
    baseX.set(baseX.get() + move * (copyPct / 100));
  });

  return (
    <div className="mask-fade-x overflow-hidden">
      <motion.div style={{ x }} className="flex w-max">
        {Array.from({ length: COPIES }).map((_, copy) => (
          <ul key={copy} aria-hidden={copy > 0} className="flex shrink-0 items-center">
            {items.map((item) => (
              <li key={item} className="flex items-center">
                {variant === "display" ? (
                  <span className="cursor-default whitespace-nowrap px-6 font-display text-3xl font-extrabold uppercase tracking-tight text-paper/30 transition-[color,text-shadow] duration-300 hover:text-paper hover:[text-shadow:0_0_24px_rgba(245,158,11,0.55)] md:px-8 md:text-5xl">
                    {item}
                  </span>
                ) : (
                  <span className="cursor-default whitespace-nowrap rounded-full border border-transparent px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-muted transition-[color,border-color,box-shadow] duration-300 hover:border-amber hover:text-amber hover:shadow-[0_0_18px_-4px_rgba(245,158,11,0.6)] md:text-sm">
                    {item}
                  </span>
                )}
                <span
                  aria-hidden
                  className={variant === "display" ? "size-2 rotate-45 bg-amber" : "size-1 rounded-full bg-amber/70"}
                />
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section aria-label="Atuação e especialidades" className="relative border-y border-line bg-ink py-6 md:py-8">
      {/* Texto completo para leitores de tela (as fileiras animadas são decorativas) */}
      <p className="sr-only">
        {ROW_1.join(", ")}. Especialidades: {ROW_2.join(", ")}.
      </p>
      <div aria-hidden className="space-y-3 md:space-y-4">
        <Row items={ROW_1} baseVelocity={-2} variant="display" />
        <div className="mx-auto h-px max-w-7xl bg-line" />
        <Row items={ROW_2} baseVelocity={5} variant="mono" />
      </div>
    </section>
  );
}
