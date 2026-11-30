"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Expand, Folder, FolderOpen, ImageOff, Play, X } from "lucide-react";
import {
  driveThumbUrl,
  youtubeEmbedUrl,
  youtubeThumbUrl,
  type Channel,
  type Collection,
  type MediaItem,
  type Project,
} from "@/lib/projects";
import ScrollRow from "./ScrollRow";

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
            <ScrollRow
              role="tablist"
              aria-label="Projetos desta coleção"
              wrapperClassName="shrink-0 border-b border-line"
              className="gap-2 px-5 py-4 md:px-10"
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
            </ScrollRow>
            )}

            {/* Conteúdo da pasta */}
            <div className="flex-1 overflow-y-auto px-5 py-6 md:px-10 md:py-8">
              {collection.channel && <ChannelShowcase channel={collection.channel} />}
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

                  {project.featured && (
                    <FeaturedClip project={project} onOpen={() => onOpenMedia(tab, 0)} />
                  )}

                  {project.featured && project.media.length < 2 ? null : project.media.length === 0 ? (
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

/**
 * Videoclipe em destaque: o teaser (MP4 leve, sem som) começa sozinho ao abrir a subpasta.
 * Clicar abre o Lightbox com o clipe completo e a ficha do projeto.
 */
function FeaturedClip({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const featured = project.featured!;

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => {});
  }, [featured.teaser]);

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative mb-6 block aspect-video w-full overflow-hidden rounded-xl bg-card outline-none ring-amber focus-visible:ring-2"
      aria-label={`Assistir ${project.title} completo e ver a ficha do projeto`}
    >
      <video
        ref={ref}
        src={featured.teaser}
        poster={featured.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ink/70 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-paper backdrop-blur">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber/60" />
          <span className="relative inline-flex size-2 rounded-full bg-amber" />
        </span>
        Prévia
      </span>
      <span className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-4 md:p-6">
        <span className="text-left">
          <span className="block font-display text-xl font-extrabold leading-tight md:text-3xl">{project.title}</span>
          <span className="mt-1 block text-sm text-paper/75">Clique para assistir completo com som e ver a ficha</span>
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-amber px-4 py-2.5 text-sm font-semibold text-ink transition group-hover:brightness-110">
          <Play className="size-4 fill-current" /> Assistir clipe
          <Expand className="size-4" />
        </span>
      </span>
    </button>
  );
}

/** Vitrine do canal do YouTube: player embutido + lista de episódios + botão para o canal. */
function ChannelShowcase({ channel }: { channel: Channel }) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const video = channel.videos[current];

  return (
    <section
      aria-label={`Canal ${channel.name} no YouTube`}
      className="mb-10 max-w-4xl overflow-hidden rounded-xl border border-line bg-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 md:px-5">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-full bg-[#ff0033] text-white">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-4">
              <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
            </svg>
          </span>
          <div>
            <p className="font-display font-bold leading-tight">{channel.name}</p>
            <p className="font-mono text-[11px] text-muted">{channel.handle} · canal oficial</p>
          </div>
        </div>
        <a
          href={channel.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-amber px-4 py-2 text-sm font-semibold text-ink transition hover:brightness-110"
        >
          Assistir no canal <ArrowUpRight className="size-4" />
        </a>
      </div>

      <div className="relative aspect-video bg-ink">
        {playing ? (
          <iframe
            key={video.id}
            src={`${youtubeEmbedUrl(video.id)}&autoplay=1`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0"
            aria-label={`Assistir ${video.title}`}
          >
            <VideoPoster src={youtubeThumbUrl(video.id)} />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
            <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-amber text-ink shadow-xl transition-transform group-hover:scale-110">
              <Play className="ml-1 size-7 fill-current" />
            </span>
            <span className="absolute bottom-3 left-4 right-4 truncate text-left text-sm font-medium">{video.title}</span>
          </button>
        )}
      </div>

      <ScrollRow aria-label="Episódios do canal" className="gap-2 p-3" fadeFrom="from-card">
        {channel.videos.map((v, i) => (
          <button
            key={v.id}
            type="button"
            onClick={() => {
              setCurrent(i);
              setPlaying(true);
            }}
            aria-current={i === current}
            className={`group relative aspect-video w-40 shrink-0 overflow-hidden rounded-md ring-2 transition md:w-48 ${
              i === current ? "ring-amber" : "ring-transparent hover:ring-paper/30"
            }`}
          >
            <VideoPoster src={youtubeThumbUrl(v.id)} />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/90 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 truncate p-2 text-left text-xs font-medium">{v.title}</span>
          </button>
        ))}
      </ScrollRow>
    </section>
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
