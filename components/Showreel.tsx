"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clapperboard, Play, Scissors, Waves } from "lucide-react";
import { SHOWREEL, driveEmbedUrl } from "@/lib/projects";

const SKILLS = [
  { icon: Clapperboard, title: "Direção", text: "Cena, enquadramento e arte pensados antes de ligar a câmera." },
  { icon: Scissors, title: "Edição", text: "Montagem que conta a história sem sobrar nem faltar." },
  { icon: Waves, title: "Ritmo", text: "Corte no tempo da música e da fala para prender até o fim." },
];

/** Vídeo de apresentação em destaque no topo de Trabalhos. O player do Drive só carrega no clique. */
export default function Showreel() {
  const [playing, setPlaying] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mb-14 grid overflow-hidden rounded-sm border border-line bg-card md:mb-20 lg:grid-cols-[1.5fr_1fr]"
    >
      <div className="relative aspect-video bg-ink">
        {playing ? (
          <iframe
            src={driveEmbedUrl(SHOWREEL.driveId)}
            title={SHOWREEL.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 outline-none ring-amber focus-visible:ring-2"
            aria-label={`Assistir: ${SHOWREEL.title}`}
          >
            <Image
              src={SHOWREEL.poster}
              alt=""
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover object-[50%_30%] transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/10" />
            <span className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-amber text-ink shadow-xl transition-transform group-hover:scale-110 md:size-24">
              <Play className="ml-1 size-8 fill-current md:size-9" />
            </span>
            <span className="absolute bottom-4 left-4 rounded-full bg-ink/75 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-paper backdrop-blur">
              ▶ Showreel
            </span>
          </button>
        )}
      </div>

      <div className="flex flex-col p-6 md:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber">Vídeo de apresentação</p>
        <h3 className="mt-3 font-display text-2xl font-black uppercase leading-none tracking-tight md:text-3xl">
          {SHOWREEL.title}
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Em poucos minutos, o meu jeito de filmar: da ideia ao corte final. É o resumo do que eu levo
          para cada clipe, Reel e documentário.
        </p>
        <ul className="mt-6 space-y-4">
          {SKILLS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-amber/15 text-amber">
                <Icon className="size-4" />
              </span>
              <div>
                <p className="font-display font-bold">{title}</p>
                <p className="text-sm text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
