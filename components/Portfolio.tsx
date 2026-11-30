"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { FolderOpen } from "lucide-react";
import {
  CATEGORIES,
  COLLECTIONS,
  collectionCounts,
  type CategoryId,
  type Collection,
} from "@/lib/projects";
import CollectionDrawer from "./CollectionDrawer";
import Showreel from "./Showreel";
import ScrollRow from "./ScrollRow";
import Lightbox from "./Lightbox";
import { SectionLabel } from "./ui";
import { FILTER_EVENT } from "@/lib/events";

type Filter = "todos" | CategoryId;

/** Item aberto no Lightbox: projeto (subpasta) + mídia dentro dele. */
export type Selection = { projectIndex: number; mediaIndex: number };

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>("todos");
  const [openCollection, setOpenCollection] = useState<Collection | null>(null);
  const [selection, setSelection] = useState<Selection | null>(null);

  // Pílulas do Hero mandam filtrar uma categoria
  useEffect(() => {
    const onFilter = (e: Event) => {
      const id = (e as CustomEvent<CategoryId>).detail;
      if (CATEGORIES.some((c) => c.id === id)) {
        setFilter(id);
        setOpenCollection(null);
        setSelection(null);
      }
    };
    window.addEventListener(FILTER_EVENT, onFilter);
    return () => window.removeEventListener(FILTER_EVENT, onFilter);
  }, []);

  const list = useMemo(
    () => (filter === "todos" ? COLLECTIONS : COLLECTIONS.filter((c) => c.categories.includes(filter))),
    [filter],
  );

  const count = (id: Filter) =>
    id === "todos" ? COLLECTIONS.length : COLLECTIONS.filter((c) => c.categories.includes(id)).length;

  return (
    <section id="trabalhos" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <SectionLabel index="01">Portfólio</SectionLabel>
          <h2 className="font-display text-4xl font-black uppercase leading-none tracking-tight md:text-6xl">
            Trabalhos
          </h2>
        </div>
        <p className="max-w-md text-muted">
          Projetos reais, entregues para marcas, artistas e eventos. Abra cada área, navegue pelas
          pastas e veja de perto o padrão de imagem que o seu projeto pode ter.
        </p>
      </div>

      {/* Vídeo de apresentação em destaque */}
      <Showreel />

      {/* Filtros */}
      <ScrollRow
        role="tablist"
        aria-label="Filtrar por categoria"
        wrapperClassName="-mx-5 mb-10 md:mx-0"
        className="gap-2 px-5 md:px-0"
      >
        {CATEGORIES.map((c) => {
          const active = filter === c.id;
          return (
            <button
              key={c.id}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(c.id)}
              className={`relative shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${
                active ? "border-amber text-ink" : "border-line text-muted hover:border-paper/40 hover:text-paper"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-amber"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              <span className="relative z-10 font-medium">
                {c.label}
                <span className={`ml-1.5 font-mono text-xs ${active ? "text-ink/70" : "text-muted/60"}`}>
                  {count(c.id)}
                </span>
              </span>
            </button>
          );
        })}
      </ScrollRow>

      {/* Nível 1 — coleções */}
      <motion.ul layout className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((c) => (
            <motion.li
              key={c.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <CollectionCard
                collection={c}
                index={COLLECTIONS.indexOf(c) + 1}
                onOpen={() => {
                  setSelection(null);
                  setOpenCollection(c);
                }}
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {/* Nível 2 — subpastas */}
      <CollectionDrawer
        collection={openCollection}
        lightboxOpen={selection !== null}
        onClose={() => setOpenCollection(null)}
        onOpenMedia={(projectIndex, mediaIndex) => setSelection({ projectIndex, mediaIndex })}
      />

      {/* Nível 3 — item individual */}
      <Lightbox
        collection={openCollection}
        selection={selection}
        onClose={() => setSelection(null)}
        onChange={setSelection}
      />
    </section>
  );
}

function CollectionCard({
  collection,
  index,
  onOpen,
}: {
  collection: Collection;
  index: number;
  onOpen: () => void;
}) {
  const { photos, videos } = collectionCounts(collection);
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative block aspect-[4/5] w-full overflow-hidden rounded-sm bg-card text-left outline-none ring-amber focus-visible:ring-2"
      aria-label={`Abrir coleção: ${collection.title}`}
    >
      <Image
        src={collection.cover}
        alt=""
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent opacity-95" />

      <span className="absolute left-4 top-4 font-mono text-xs text-paper/80">
        {String(index).padStart(2, "0")}
      </span>
      <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ink/70 px-3 py-1.5 text-xs text-paper backdrop-blur transition-colors group-hover:bg-amber group-hover:text-ink">
        <FolderOpen className="size-3.5" />
        {collection.projects.length === 1 ? "série" : `${collection.projects.length} pastas`}
      </span>

      <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-amber">{collection.area}</p>
        <h3 className="font-display text-xl font-extrabold leading-tight md:text-2xl">{collection.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{collection.summary}</p>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-paper/60">
          {photos > 0 && `${photos} ${photos === 1 ? "foto" : "fotos"}`}
          {photos > 0 && videos > 0 && " · "}
          {videos > 0 && `${videos} ${videos === 1 ? "vídeo" : "vídeos"}`}
        </p>
      </div>
    </button>
  );
}
