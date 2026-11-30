"use client";

import { useCallback, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  driveEmbedUrl,
  youtubeEmbedUrl,
  type Collection,
  type MediaItem,
} from "@/lib/projects";
import { whatsappLink } from "@/lib/site";
import type { Selection } from "./Portfolio";
import { mediaKey } from "./CollectionDrawer";

type Props = {
  collection: Collection | null;
  selection: Selection | null;
  onClose: () => void;
  onChange: (s: Selection) => void;
};

export default function Lightbox({ collection, selection, onClose, onChange }: Props) {
  const project = collection && selection ? collection.projects[selection.projectIndex] : null;
  const item = project && selection ? project.media[selection.mediaIndex] : null;
  const total = project?.media.length ?? 0;

  const go = useCallback(
    (dir: 1 | -1) => {
      if (!selection || total < 2) return;
      onChange({ ...selection, mediaIndex: (selection.mediaIndex + dir + total) % total });
    },
    [selection, total, onChange],
  );

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose, go]);

  return (
    <AnimatePresence>
      {collection && project && item && selection && (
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-6xl overflow-y-auto bg-card md:max-h-[88vh] md:grid-cols-[1.4fr_1fr] md:overflow-hidden md:rounded-sm"
          >
            {/* Mídia */}
            <div className="relative aspect-[4/5] bg-ink md:aspect-auto md:min-h-[60vh]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={mediaKey(item, selection.mediaIndex)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0"
                >
                  <MediaView item={item} alt={`${project.title} — ${selection.mediaIndex + 1}`} />
                </motion.div>
              </AnimatePresence>

              {total > 1 && (
                <p className="pointer-events-none absolute left-3 top-3 rounded-full bg-ink/70 px-2.5 py-1 font-mono text-[11px] text-paper/80 backdrop-blur">
                  {String(selection.mediaIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </p>
              )}
            </div>

            {/* Ficha técnica */}
            <div className="flex flex-col p-6 md:overflow-y-auto md:p-8">
              <button
                onClick={onClose}
                className="mb-5 inline-flex w-fit items-center gap-1.5 text-xs text-muted transition-colors hover:text-amber"
              >
                <ArrowLeft className="size-3.5" /> Voltar para {collection.title}
              </button>

              <span className="w-fit rounded-full bg-amber px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                {collection.area}
              </span>
              <h3 className="mt-4 font-display text-2xl font-black leading-tight md:text-3xl">{project.title}</h3>
              {item.type !== "image" && <p className="mt-1 text-sm text-amber">{item.title}</p>}

              <dl className="mt-6 space-y-3 border-y border-line py-5 text-sm">
                <Row term="Área" value={collection.area} />
                <Row term="Coleção" value={collection.title} />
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
                href={whatsappLink(
                  `Olá, Cael! Vi o projeto "${project.title}" (${collection.area}) no seu site e quero esse padrão no meu projeto.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center rounded-full bg-amber px-5 py-3 text-sm font-semibold text-ink transition hover:brightness-110 md:mt-auto"
              >
                Quero esse resultado no meu projeto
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
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MediaView({ item, alt }: { item: MediaItem; alt: string }) {
  if (item.type === "image") {
    return <Image src={item.src} alt={alt} fill sizes="(min-width: 768px) 60vw, 100vw" className="object-contain" />;
  }
  const src = item.type === "drive" ? driveEmbedUrl(item.id) : youtubeEmbedUrl(item.id);
  return (
    <iframe
      src={src}
      title={item.title}
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
      className="absolute inset-0 size-full border-0"
    />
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
      aria-label={side === "left" ? "Item anterior" : "Próximo item"}
      className={`fixed top-1/2 z-10 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-ink/80 text-paper ring-1 ring-line transition hover:text-amber md:grid ${
        side === "left" ? "left-4" : "right-4"
      }`}
    >
      <Icon className="size-5" />
    </button>
  );
}
