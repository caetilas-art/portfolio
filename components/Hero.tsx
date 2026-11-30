"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowDown, ArrowDownRight, ArrowUpRight } from "lucide-react";
import { whatsappLink } from "@/lib/site";
import { goToCategory } from "@/lib/events";
import type { CategoryId } from "@/lib/projects";
import { WhatsAppIcon } from "./ui";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Cada pílula leva para Trabalhos já filtrando a categoria. */
const SPECIALTIES: { label: string; category: CategoryId }[] = [
  { label: "Ensaios", category: "fotografia" },
  { label: "Videoclipes", category: "audiovisual" },
  { label: "Eventos e cultura", category: "eventos" },
  { label: "Direção de arte", category: "fotografia" },
  { label: "Design", category: "design" },
];

const lineVariants = (delay: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: 0.035, delayChildren: delay } },
});

const charVariants: Variants = {
  hidden: { y: "110%", rotate: 10, opacity: 0 },
  show: { y: "0%", rotate: 0, opacity: 1, transition: { duration: 0.85, ease: EASE } },
};

/** Linha da headline revelada letra a letra por baixo de uma máscara. */
function SplitLine({ text, delay, className = "" }: { text: string; delay: number; className?: string }) {
  return (
    <motion.span
      variants={lineVariants(delay)}
      initial="hidden"
      animate="show"
      className={`block overflow-hidden pb-[0.06em] ${className}`}
    >
      {text.split("").map((c, i) => (
        <motion.span key={i} variants={charVariants} className="inline-block origin-bottom-left">
          {c}
        </motion.span>
      ))}
    </motion.span>
  );
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.8, delay, ease: EASE },
});

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40]);

  // VISUAL cresce até ocupar a mesma largura de FOTOGRAFIA, sem sobrar espaço
  const topRef = useRef<HTMLSpanElement>(null);
  const visualRef = useRef<HTMLSpanElement>(null);
  const [visualSize, setVisualSize] = useState(0);
  useLayoutEffect(() => {
    const fit = () => {
      const top = topRef.current;
      const vis = visualRef.current;
      if (!top || !vis) return;
      const scale = (vis.parentElement && parseFloat(getComputedStyle(vis.parentElement).fontSize)) || 1;
      const base = parseFloat(getComputedStyle(top).fontSize) || 1;
      // largura do VISUAL em 1em = largura atual / (tamanho atual / tamanho base)
      const natural = vis.offsetWidth / (scale / base);
      if (natural > 0) setVisualSize(top.offsetWidth / natural);
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    if (topRef.current) ro.observe(topRef.current);
    return () => ro.disconnect();
  }, []);

  return (
    <section ref={ref} id="topo" className="relative overflow-clip pt-16">
      {/* brilho âmbar de fundo, bem discreto */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="pointer-events-none absolute -left-40 top-20 size-[36rem] rounded-full bg-amber/10 blur-[140px]"
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-10 md:px-8 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-12 lg:items-center lg:gap-6 lg:pb-20">
        <motion.div style={{ y: titleY }} className="min-w-0 lg:col-span-7">
          <motion.p {...fadeUp(0)} className="mb-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="h-px w-10 origin-left bg-amber"
            />
            Direção · Audiovisual · Design · Ribeirão Preto – SP
          </motion.p>

          {/* Headline em 3 linhas: FOTOGRAFIA / AUDIO —— / VISUAL (ajustada à largura de FOTOGRAFIA) */}
          <h1
            aria-label="Fotografia Audiovisual"
            className="font-display text-[clamp(2.7rem,12.5vw,4.8rem)] font-black uppercase leading-[0.84] tracking-[-0.045em] lg:text-[clamp(4.2rem,6.6vw,6.6rem)]"
          >
            <span aria-hidden className="inline-block max-w-full">
              <span ref={topRef} className="block w-fit">
                <SplitLine text="Fotografia" delay={0.1} />
              </span>

              <span className="flex items-center gap-[0.14em]">
                <SplitLine text="Audio" delay={0.4} className="w-fit" />
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1.1, delay: 0.75, ease: EASE }}
                  className="mb-[0.06em] h-[0.07em] flex-1 origin-left rounded-full bg-amber"
                />
              </span>

              <span className="block w-fit leading-[0.8]" style={{ fontSize: visualSize ? `${visualSize}em` : undefined }}>
                <span ref={visualRef} className="block w-fit">
                  <SplitLine text="Visual" delay={0.6} />
                </span>
              </span>
            </span>
          </h1>

          <motion.p {...fadeUp(0.9)} className="mt-9 max-w-xl text-lg leading-relaxed text-muted">
            Imagem com direção, estética de cinema e estratégia para marcas, artistas e eventos que
            querem ser lembrados. Do conceito à entrega final, cada foto e cada vídeo são pensados
            para prender o olhar, elevar o valor percebido e fazer o seu público confiar em você.
          </motion.p>

          {/* Pílulas interativas */}
          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 1.05 } } }}
            className="mt-6 flex flex-wrap gap-2"
            aria-label="Especialidades — clique para ver os trabalhos"
          >
            {SPECIALTIES.map((s) => (
              <motion.li
                key={s.label}
                variants={{
                  hidden: { opacity: 0, y: 12, scale: 0.9 },
                  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: EASE } },
                }}
              >
                <motion.button
                  type="button"
                  onClick={() => goToCategory(s.category)}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="group/pill inline-flex items-center gap-2 rounded-full border border-line bg-ink/60 px-4 py-2 text-sm text-muted backdrop-blur transition-[color,border-color,box-shadow,background-color] duration-300 hover:border-amber hover:bg-amber/10 hover:text-paper hover:shadow-[0_0_22px_-4px_rgba(245,158,11,0.6)] focus-visible:border-amber focus-visible:outline-none"
                >
                  <span className="size-1.5 rounded-full bg-line transition-colors duration-300 group-hover/pill:bg-amber" />
                  {s.label}
                  <ArrowDownRight className="-ml-0.5 size-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover/pill:translate-x-0 group-hover/pill:opacity-100" />
                </motion.button>
              </motion.li>
            ))}
          </motion.ul>

          <motion.div {...fadeUp(1.3)} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#trabalhos"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-paper px-6 py-3.5 font-semibold text-ink transition hover:bg-amber"
            >
              Ver resultados
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href={whatsappLink("Olá, Cael! Vi seu portfólio e quero elevar a imagem do meu projeto. Pode me passar um orçamento?")}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-line px-6 py-3.5 font-semibold transition hover:border-amber hover:text-amber"
            >
              <WhatsAppIcon className="size-4" />
              Quero um orçamento
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        </motion.div>

        {/* Foto: revela de baixo para cima, parallax leve e ganha cor no hover */}
        <motion.div style={{ y: photoY }} className="relative lg:col-span-5">
          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: 1.3, delay: 0.2, ease: EASE }}
            className="group relative aspect-[4/5] overflow-hidden rounded-sm bg-card"
          >
            <motion.div
              initial={{ scale: 1.25 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.8, delay: 0.2, ease: EASE }}
              className="absolute inset-0"
            >
              <Image
                src="/portfolio/06.JPG"
                alt="Cael sorrindo e segurando uma câmera, em fundo azul"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="lowkey object-cover object-[50%_25%]"
              />
            </motion.div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <p className="absolute bottom-4 left-4 right-4 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/80">
              Fotógrafo · Videomaker · Diretor de arte
            </p>
          </motion.div>
          <motion.span
            initial={{ opacity: 0, x: -12, y: -12 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2, ease: EASE }}
            className="absolute -left-3 -top-3 hidden h-16 w-16 border-l-2 border-t-2 border-amber lg:block"
          />
          <motion.span
            initial={{ opacity: 0, x: 12, y: 12 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3, ease: EASE }}
            className="absolute -bottom-3 -right-3 hidden h-16 w-16 border-b-2 border-r-2 border-line lg:block"
          />
        </motion.div>
      </div>
    </section>
  );
}
