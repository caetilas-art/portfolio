"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { CATEGORIES, PROJECTS, type CategoryId, type Project } from "@/lib/projects";
import Lightbox from "./Lightbox";
import WebCover from "./WebCover";
import { SectionLabel } from "./ui";
import { FILTER_EVENT } from "@/lib/events";

type Filter = "todos" | CategoryId;

const labelOf = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)?.label ?? id;

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>("todos");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Pílulas do Hero mandam filtrar uma categoria
  useEffect(() => {
    const onFilter = (e: Event) => {
      const id = (e as CustomEvent<CategoryId>).detail;
      if (CATEGORIES.some((c) => c.id === id)) {
        setFilter(id);
        setOpenIndex(null);
      }
    };
    window.addEventListener(FILTER_EVENT, onFilter);
    return () => window.removeEventListener(FILTER_EVENT, onFilter);
  }, []);

  const list = useMemo(
    () => (filter === "todos" ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter))),
    [filter],
  );

  const count = (id: Filter) =>
    id === "todos" ? PROJECTS.length : PROJECTS.filter((p) => p.categories.includes(id)).length;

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
          Projetos reais, separados por tipo. Clique em um card para ver fotos, ficha técnica e
          links do material publicado.
        </p>
      </div>

      {/* Filtros */}
      <div
        role="tablist"
        aria-label="Filtrar por categoria"
        className="no-scrollbar -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0"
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
      </div>

      {/* Grade */}
      <motion.ul layout className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard project={p} onOpen={() => setOpenIndex(i)} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <Lightbox
        projects={list}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onChange={setOpenIndex}
        labelOf={labelOf}
      />
    </section>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const cover = project.images[0];
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative block aspect-[4/5] w-full overflow-hidden rounded-sm bg-card text-left outline-none ring-amber focus-visible:ring-2"
      aria-label={`Abrir projeto: ${project.title}`}
    >
      {cover ? (
        <Image
          src={cover}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      ) : (
        <WebCover />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent opacity-90" />

      <span className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-ink/70 text-paper opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
        <Plus className="size-4" />
      </span>

      <div className="absolute inset-x-0 bottom-0 p-3 md:p-5">
        <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-amber md:text-[11px]">
          {labelOf(project.categories[0])}
          {project.year ? ` · ${project.year}` : ""}
        </p>
        <h3 className="font-display text-sm font-extrabold leading-tight md:text-xl">{project.title}</h3>
        {project.client && (
          <p className="mt-1 hidden truncate text-sm text-muted md:block">{project.client}</p>
        )}
      </div>
    </button>
  );
}
