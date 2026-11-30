"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Clapperboard, Pause, Play, Scissors, Volume2, VolumeX, Waves } from "lucide-react";
import { SHOWREEL } from "@/lib/projects";

const PILLARS = [
  {
    icon: Clapperboard,
    title: "Direção Criativa Estratégica",
    text: "Conceito, luz e enquadramento planejados antes do primeiro clique para traduzir a identidade do seu projeto com autoridade.",
  },
  {
    icon: Scissors,
    title: "Edição Orientada à Retenção",
    text: "Montagem intencional com domínio avançado de pós-produção e cor para prender o espectador do primeiro ao último segundo.",
  },
  {
    icon: Waves,
    title: "Ritmo, Trilha & Impacto",
    text: "Cortes cirúrgicos sincronizados com a música e a fala para gerar emoção, dinamismo e desejo imediato pela sua entrega.",
  },
];

/**
 * Vídeo de apresentação vertical (9:16) em destaque no topo de Trabalhos.
 * Começa sozinho, sem som, quando a seção aparece na tela e pausa quando sai.
 */
export default function Showreel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  // Autoplay ao entrar na tela; pausa ao sair
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.5 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) v.play().catch(() => {});
  };

  const goToContact = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("contato")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mb-14 grid items-center gap-8 rounded-sm border border-line bg-card p-4 sm:p-6 md:mb-20 md:grid-cols-[minmax(0,340px)_1fr] md:gap-10 md:p-8 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-14"
    >
      {/* Player vertical 9:16 */}
      <div className="relative mx-auto aspect-[9/16] w-full max-w-[420px] overflow-hidden rounded-xl bg-ink md:max-w-none">
        <video
          ref={videoRef}
          src={SHOWREEL.src}
          poster={SHOWREEL.poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={SHOWREEL.title}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.duration) setProgress(v.currentTime / v.duration);
          }}
          onClick={togglePlay}
          className="absolute inset-0 size-full cursor-pointer object-cover"
        />

        {/* Controles discretos */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-3 pt-10">
          <div className="pointer-events-auto flex items-center justify-between">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pausar vídeo" : "Reproduzir vídeo"}
              className="grid size-10 place-items-center rounded-full bg-ink/60 text-paper backdrop-blur transition hover:bg-amber hover:text-ink"
            >
              {playing ? <Pause className="size-4 fill-current" /> : <Play className="ml-0.5 size-4 fill-current" />}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Ativar som" : "Desativar som"}
              aria-pressed={!muted}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-ink/60 px-3.5 text-xs font-medium text-paper backdrop-blur transition hover:bg-amber hover:text-ink"
            >
              {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
              {muted ? "Ativar som" : "Som ligado"}
            </button>
          </div>
          <div className="mt-3 h-0.5 w-full overflow-hidden rounded-full bg-paper/20">
            <div className="h-full bg-amber" style={{ width: `${progress * 100}%` }} />
          </div>
        </div>
      </div>

      {/* Copy */}
      <div className="flex flex-col">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber">Audiovisual que posiciona e vende</p>
        <h3 className="mt-3 font-display text-2xl font-black uppercase leading-[1.02] tracking-tight md:text-3xl lg:text-4xl">
          Imagem que prende a atenção e transforma visualização em valor
        </h3>
        <p className="mt-5 leading-relaxed text-muted">
          Não basta ligar a câmera e apertar o rec. Cada projeto é pensado para elevar a percepção da sua marca,
          artista ou evento — unindo estética cinematográfica, narrativa envolvente e domínio técnico para fazer o
          seu público parar o scroll e confiar no seu trabalho.
        </p>

        <ul className="mt-7 space-y-5">
          {PILLARS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-3.5">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-amber/15 text-amber">
                <Icon className="size-4" />
              </span>
              <div>
                <p className="font-display font-bold leading-snug">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={goToContact}
          className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber px-6 py-3.5 text-sm font-semibold text-ink transition hover:brightness-110 sm:w-fit"
        >
          Quero esse padrão no meu projeto
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </motion.div>
  );
}
