"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CATO_SITE } from "@/lib/site";

const RING_TEXT = "CATO MÍDIAS · FOTO · VÍDEO · DESIGN · SOCIAL MEDIA · ";

/**
 * Emblema giratório da Cato Mídias.
 * - Anel de texto gira devagar o tempo todo; a logo gira em 3D (como moeda) no mesmo ritmo.
 * - No hover acelera e inclina seguindo o mouse. Clique abre o site.
 * - Logo oficial: /public/logo-cato.png. Se o arquivo faltar, entra o fallback em SVG.
 */
type Props = {
  /** "link" (padrão): emblema clicável que abre o site. "cover": só a animação, para usar dentro de cards/botões. */
  variant?: "link" | "cover";
  /** Classes de tamanho do disco. */
  sizeClassName?: string;
};

export default function CatoEmblem({ variant = "link", sizeClassName = "size-64 md:size-72" }: Props) {
  const reduce = useReducedMotion();
  const ringId = `cato-ring-${useId().replace(/:/g, "")}`;
  const [logoOk, setLogoOk] = useState(true);
  const hover = useRef(false);
  const speed = useRef(14); // graus por segundo
  const angle = useMotionValue(0);
  // a logo "respira" em Y: volta de frente a cada meia volta do anel
  const coin = useTransform(angle, (a) => Math.sin((a * Math.PI) / 180) * 35);

  const tiltX = useSpring(0, { stiffness: 150, damping: 15 });
  const tiltY = useSpring(0, { stiffness: 150, damping: 15 });

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const target = hover.current ? 90 : 14;
    speed.current += (target - speed.current) * 0.06;
    angle.set(angle.get() + (speed.current * delta) / 1000);
  });

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    tiltY.set(px * 24);
    tiltX.set(-py * 24);
  };

  const pointer = {
    onPointerEnter: () => (hover.current = true),
    onPointerLeave: () => {
      hover.current = false;
      tiltX.set(0);
      tiltY.set(0);
    },
    onPointerMove: onMove,
  };

  const disc = (
      <motion.div
        style={{ rotateX: tiltX, rotateY: tiltY }}
        whileTap={variant === "link" ? { scale: 0.95 } : undefined}
        className={`relative grid place-items-center [transform-style:preserve-3d] ${sizeClassName}`}
      >
        {/* halo */}
        <div className="absolute inset-6 rounded-full bg-amber/0 blur-2xl transition-colors duration-500 group-hover:bg-amber/25" />

        {/* anel de texto */}
        <motion.svg style={{ rotate: angle }} viewBox="0 0 200 200" className="absolute inset-0 size-full" aria-hidden>
          <defs>
            <path id={ringId} d="M100,100 m-84,0 a84,84 0 1,1 168,0 a84,84 0 1,1 -168,0" />
          </defs>
          <circle cx="100" cy="100" r="97" fill="none" stroke="rgba(245,158,11,0.25)" strokeWidth="0.6" />
          <circle cx="100" cy="100" r="72" fill="none" stroke="rgba(245,158,11,0.18)" strokeWidth="0.6" strokeDasharray="2 4" />
          <text className="fill-amber/80 font-mono text-[9.2px] uppercase tracking-[0.32em] transition-colors group-hover:fill-amber">
            <textPath href={`#${ringId}`} textLength="524" lengthAdjust="spacing">{RING_TEXT}</textPath>
          </text>
        </motion.svg>

        {/* brilho atrás da logo — fica fora da camada 3D, senão o Chrome corta o blur num retângulo */}
        <span aria-hidden className="absolute h-[22%] w-[50%] rounded-full bg-amber/30 blur-2xl transition-colors duration-500 group-hover:bg-amber/55" />

        {/* logo */}
        <motion.div style={{ rotateY: coin }} className="relative z-10 w-[58%]">
          {logoOk ? (
            <Image
              src="/logo-cato.png"
              alt="Logo Cato Mídias"
              width={723}
              height={312}
              unoptimized
              onError={() => setLogoOk(false)}
              className="relative h-auto w-full"
            />
          ) : (
            <CatoFallback />
          )}
        </motion.div>
      </motion.div>
  );

  if (variant === "cover") {
    // sem "group" próprio: herda o hover do card que envolve o emblema
    return (
      <div aria-hidden {...pointer} className="relative grid place-items-center [perspective:900px]">
        {disc}
      </div>
    );
  }

  return (
    <a
      href={CATO_SITE}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Abrir o site da Cato Mídias (realliving.website) em nova aba"
      {...pointer}
      className="group relative grid place-items-center rounded-full outline-none [perspective:900px] focus-visible:ring-2 focus-visible:ring-amber"
    >
      {disc}

      <span className="absolute -bottom-2 inline-flex translate-y-full items-center gap-1 rounded-full border border-line bg-ink px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors group-hover:border-amber group-hover:text-amber">
        realliving.website <ArrowUpRight className="size-3" />
      </span>
    </a>
  );
}

/** Fallback limpo caso /logo-cato.png não exista. */
function CatoFallback() {
  return (
    <svg viewBox="0 0 240 104" className="h-auto w-full" role="img" aria-label="Cato Mídias">
      <rect x="2" y="2" width="236" height="100" rx="50" fill="#FCA001" />
      <text x="120" y="62" textAnchor="middle" fontSize="46" fontWeight="900" fill="#0A0A0A" fontFamily="var(--nf-display), sans-serif" letterSpacing="-1">
        Cato
      </text>
      <text x="120" y="84" textAnchor="middle" fontSize="10" fill="#0A0A0A" fontFamily="var(--nf-code), monospace" letterSpacing="3">
        MÍDIAS
      </text>
    </svg>
  );
}
