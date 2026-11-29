"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { CategoryId, Project } from "@/lib/projects";
import { whatsappLink } from "@/lib/site";
import WebCover from "./WebCover";

type Props = {
  projects: Project[];
  index: number | null;
  onClose: () => void;
  onChange: (i: number) => void;
  labelOf: (id: CategoryId) => string;
};

export default function Lightbox({ projects, index, onClose, onChange, labelOf }: Props) {
  const project = index !== null ? projects[index] : null;
  const [img, setImg] = useState(0);
  const total = projects.length;

  // Volta para a primeira foto sempre que troca de projeto
  const [prevIndex, setPrevIndex] = useState(index);
  if (index !== prevIndex) {
    setPrevIndex(index);
    setImg(0);
  }

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      onChange((index + dir + total) % total);
    },
    [index, total, onChange],
  );

  // Teclado + trava o scroll da página
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose, go]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="lightbox"
          className="fixed inset-0 z-50 flex items-stretch justify-center bg-ink/95 backdrop-blur-sm md:items-center md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-6xl overflow-y-auto bg-card md:max-h-[88vh] md:grid-cols-[1.4fr_1fr] md:overflow-hidden md:rounded-sm"
          >
            {/* Mídia */}
            <div className="relative aspect-[4/5] bg-ink md:aspect-auto md:min-h-[60vh]">
              {project.images.length > 0 ? (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={project.images[img]}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={project.images[img]}
                      alt={`${project.title} — imagem ${img + 1}`}
                      fill
                      sizes="(min-width: 768px) 60vw, 100vw"
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
              ) : (
                <WebCover />
              )}

              {project.images.length > 1 && (
                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
                  {project.images.map((src, i) => (
                    <button
                      key={src}
                      onClick={() => setImg(i)}
                      aria-label={`Ver imagem ${i + 1}`}
                      className={`h-1.5 rounded-full transition-all ${i === img ? "w-6 bg-amber" : "w-1.5 bg-paper/40"}`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Ficha técnica */}
            <div className="flex flex-col p-6 md:overflow-y-auto md:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber">
                {project.categories.map(labelOf).join(" · ")}
              </p>
              <h3 className="mt-3 font-display text-2xl font-black leading-tight md:text-3xl">{project.title}</h3>

              <dl className="mt-6 space-y-3 border-y border-line py-5 text-sm">
                {project.client && <Row term="Cliente" value={project.client} />}
                {project.year && <Row term="Ano" value={project.year} />}
                <Row term="Função" value={project.role} />
              </dl>

              <p className="mt-5 leading-relaxed text-paper/85">{project.description}</p>

              {project.links && project.links.length > 0 && (
                <ul className="mt-6 space-y-2">
                  {project.links.map((l) => (
                    <li key={l.url}>
                      <a
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between border-b border-line py-2 text-sm transition-colors hover:text-amber"
                      >
                        {l.label}
                        <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}

              {total > 1 && (
                <div className="mt-6 grid grid-cols-2 gap-2 md:hidden">
                  <button onClick={() => go(-1)} className="inline-flex items-center justify-center gap-1 rounded-full border border-line py-2.5 text-sm">
                    <ChevronLeft className="size-4" /> Anterior
                  </button>
                  <button onClick={() => go(1)} className="inline-flex items-center justify-center gap-1 rounded-full border border-line py-2.5 text-sm">
                    Próximo <ChevronRight className="size-4" />
                  </button>
                </div>
              )}

              <a
                href={whatsappLink(`Olá, Cael! Vi o projeto "${project.title}" no seu site e quero algo parecido.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center rounded-full bg-amber px-5 py-3 text-sm font-semibold text-ink transition hover:brightness-110 md:mt-auto"
              >
                Quero algo parecido
              </a>
            </div>
          </motion.div>

          {/* Controles */}
          <button
            onClick={onClose}
            aria-label="Fechar"
            className="fixed right-4 top-4 z-10 grid size-11 place-items-center rounded-full bg-ink/80 text-paper ring-1 ring-line transition hover:text-amber"
          >
            <X className="size-5" />
          </button>
          {total > 1 && (
            <>
              <NavButton side="left" onClick={(e) => { e.stopPropagation(); go(-1); }} />
              <NavButton side="right" onClick={(e) => { e.stopPropagation(); go(1); }} />
            </>
          )}
          <p className="pointer-events-none fixed left-4 top-6 z-10 font-mono text-xs text-muted">
            {String((index ?? 0) + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Row({ term, value }: { term: string; value: string }) {
  return (
    <div className="grid grid-cols-[5.5rem_1fr] gap-3">
      <dt className="font-mono text-xs uppercase tracking-wider text-muted">{term}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function NavButton({ side, onClick }: { side: "left" | "right"; onClick: (e: React.MouseEvent) => void }) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      onClick={onClick}
      aria-label={side === "left" ? "Projeto anterior" : "Próximo projeto"}
      className={`fixed top-1/2 z-10 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-ink/80 text-paper ring-1 ring-line transition hover:text-amber md:grid ${
        side === "left" ? "left-4" : "right-4"
      }`}
    >
      <Icon className="size-5" />
    </button>
  );
}
