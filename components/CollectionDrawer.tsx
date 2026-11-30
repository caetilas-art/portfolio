"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Folder, FolderOpen, ImageOff, Play, X } from "lucide-react";
import {
  driveThumbUrl,
  youtubeThumbUrl,
  type Collection,
  type MediaItem,
} from "@/lib/projects";

type Props = {
  collection: Collection | null;
  /** Com o Lightbox aberto, o Esc fecha só o Lightbox. */
  lightboxOpen: boolean;
  onClose: () => void;
  onOpenMedia: (projectIndex: number, mediaIndex: number) => void;
};

export default function CollectionDrawer({ collection, lightboxOpen, onClose, onOpenMedia }: Props) {
  const [tab, setTab] = useState(0);

  // Volta para a primeira pasta sempre que troca de coleção
  const [prevId, setPrevId] = useState(collection?.id);
  if (collection?.id !== prevId) {
    setPrevId(collection?.id);
    setTab(0);
  }

  useEffect(() => {
    if (!collection) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !lightboxOpen) onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [collection, lightboxOpen, onClose]);

  const project = collection?.projects[tab];
  /** Série única (ex.: Casamentos, Capoeira): sem abas, as fotos abrem direto na grade. */
  const isSeries = (collection?.projects.length ?? 0) === 1;

  return (
    <AnimatePresence>
      {collection && project && (
        <motion.div
          key="drawer"
          className="fixed inset-0 z-40 flex justify-end bg-ink/80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={collection.title}
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-6xl flex-col border-l border-line bg-ink"
          >
            {/* Cabeçalho da coleção */}
            <header className="flex items-start justify-between gap-4 border-b border-line px-5 pb-5 pt-6 md:px-10 md:pt-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber">{collection.area}</p>
                <h3 className="mt-2 font-display text-2xl font-black uppercase leading-none tracking-tight md:text-4xl">
                  {collection.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm text-muted">{collection.summary}</p>
              </div>
              <button
                onClick={onClose}
                aria-label="Fechar coleção"
                className="grid size-11 shrink-0 place-items-center rounded-full bg-card text-paper ring-1 ring-line transition hover:text-amber"
              >
                <X className="size-5" />
              </button>
            </header>

            {/* Abas = subpastas (só quando a coleção tem mais de um projeto) */}
            {!isSeries && (
            <nav
              role="tablist"
              aria-label="Projetos desta coleção"
              className="no-scrollbar flex shrink-0 gap-2 overflow-x-auto border-b border-line px-5 py-4 md:px-10"
            >
              {collection.projects.map((p, i) => {
                const active = i === tab;
                const Icon = active ? FolderOpen : Folder;
                return (
                  <button
                    key={p.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTab(i)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-sm border px-3.5 py-2 text-left text-sm transition-colors ${
                      active
                        ? "border-amber bg-amber text-ink"
                        : "border-line text-muted hover:border-paper/40 hover:text-paper"
                    }`}
                  >
                    <Icon className="size-4 shrink-0" />
                    <span className="max-w-[16rem] truncate font-medium">{p.title}</span>
                    <span className={`font-mono text-xs ${active ? "text-ink/70" : "text-muted/60"}`}>
                      {p.media.length}
                    </span>
                  </button>
                );
              })}
            </nav>
            )}

            {/* Conteúdo da pasta */}
            <div className="flex-1 overflow-y-auto px-5 py-6 md:px-10 md:py-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                    <div>
                      {!isSeries && (
                        <h4 className="font-display text-xl font-extrabold leading-tight md:text-2xl">
                          {project.title}
                        </h4>
                      )}
                      <p className="mt-1 text-sm text-muted">
                        {[project.client, project.year, project.role].filter(Boolean).join(" · ")}
                      </p>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-paper/80">{project.description}</p>
                    </div>
                  </div>

                  {project.media.length === 0 ? (
                    <EmptyFolder />
                  ) : (
                    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:gap-3 lg:grid-cols-4">
                      {project.media.map((m, i) => (
                        <li key={mediaKey(m, i)}>
                          <button
                            type="button"
                            onClick={() => onOpenMedia(tab, i)}
                            className="group relative block aspect-square w-full overflow-hidden rounded-sm bg-card outline-none ring-amber focus-visible:ring-2"
                            aria-label={`Abrir ${m.type === "image" ? "foto" : "vídeo"} ${i + 1} de ${project.title}`}
                          >
                            <MediaThumb item={m} sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 50vw" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export const mediaKey = (m: MediaItem, i: number) =>
  `${m.type}:${m.type === "image" ? m.src : m.id}:${i}`;

/** Miniatura de foto ou vídeo (Drive/YouTube) com selo de play. */
export function MediaThumb({ item, sizes }: { item: MediaItem; sizes: string }) {
  if (item.type === "image") {
    return (
      <Image
        src={item.src}
        alt=""
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
      />
    );
  }
  const thumb = item.type === "drive" ? driveThumbUrl(item.id) : youtubeThumbUrl(item.id);
  return (
    <>
      <VideoPoster src={thumb} />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
      <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-amber text-ink shadow-lg transition-transform group-hover:scale-110">
        <Play className="ml-0.5 size-5 fill-current" />
      </span>
      <span className="absolute inset-x-0 bottom-0 truncate p-2.5 text-left text-xs font-medium text-paper">
        {item.title}
      </span>
    </>
  );
}

/** Capa externa do vídeo; se não carregar, fica um fundo neutro. */
function VideoPoster({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="absolute inset-0 bg-gradient-to-br from-card to-line" />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
    />
  );
}

function EmptyFolder() {
  return (
    <div className="grid place-items-center rounded-sm border border-dashed border-line px-6 py-20 text-center">
      <ImageOff className="mb-4 size-8 text-muted" />
      <p className="font-display text-lg font-bold">Pasta pronta, material chegando</p>
      <p className="mt-2 max-w-sm text-sm text-muted">
        As fotos e vídeos deste projeto estão sendo organizados e entram aqui em breve.
      </p>
    </div>
  );
}
