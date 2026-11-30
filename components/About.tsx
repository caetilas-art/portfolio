"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Lightbulb, Wrench } from "lucide-react";
import { CATO_SITE, INSTAGRAM, whatsappLink } from "@/lib/site";
import { InstagramIcon, SectionLabel } from "./ui";

const TIMELINE = [
  {
    tag: "Começo",
    title: "Hip hop e o coletivo ART",
    text: "Comecei criando cartazes e capas para batalhas de rima em Ribeirão Preto. Ali aprendi a fazer uma imagem chamar o público, e daí vieram a fotografia, o vídeo e a direção de arte.",
  },
  {
    tag: "2021",
    title: "Trabalho criativo profissional",
    text: "Identidade visual, fotos e vídeos que deram cara nova a marcas, artistas e projetos culturais.",
  },
  {
    tag: "2023",
    title: "Interbatalhas 016",
    text: "Idealizei e produzi, com a Tori, a edição que uniu todas as batalhas da cidade. Da comunicação ao palco: designer e mestre de cerimônia do evento.",
  },
  {
    tag: "2024",
    title: "Oficina no Sesc Ribeirão Preto",
    text: "Criei e conduzi a oficina “Canva para Curiosos”: quatro encontros, duas turmas lotadas com mais de 15 alunos cada.",
  },
  {
    tag: "Hoje",
    title: "Publicidade e Propaganda",
    text: "Publicidade e Propaganda na formação, direção criativa na prática e tecnologia no dia a dia: tudo a serviço da imagem dos meus clientes.",
  },
];

/** Notas didáticas: (a) o que é, (b) como eu uso na prática. Linguagem simples. */
const TOOLS = [
  {
    name: "Photoshop",
    what: "Programa de edição de imagem. Trabalha em camadas, como folhas transparentes empilhadas: dá pra recortar, juntar e retocar cada parte sem estragar o resto.",
    how: "Monto cartazes e capas em colagem — como os do coletivo ART —, retoco fotos de ensaio e preparo peças para redes sociais.",
  },
  {
    name: "Lightroom",
    what: "Programa para organizar e tratar muitas fotos de uma vez: luz, cor e contraste, com o mesmo padrão em todas.",
    how: "Depois de um ensaio ou evento, separo as melhores fotos e aplico a mesma “receita” de cor. Assim a entrega sai consistente do começo ao fim.",
  },
  {
    name: "Premiere",
    what: "Editor de vídeo. É onde as cenas gravadas viram uma história: corte, ordem, som e legenda numa linha do tempo.",
    how: "Edito videoclipes, minidocs e vídeos de evento. Defino o ritmo dos cortes para o vídeo prender a atenção até o final.",
  },
  {
    name: "After Effects",
    what: "Programa de animação e efeitos visuais. Faz textos, logos e elementos gráficos se moverem.",
    how: "Animo títulos, logos e vinhetas que entram nos vídeos e Reels. É o acabamento que deixa a peça com cara profissional.",
  },
  {
    name: "DaVinci Resolve",
    what: "Editor de vídeo conhecido pela correção de cor — o ajuste fino das cores de cada cena.",
    how: "Uso para dar o “look” final dos clipes: igualo a cor entre cenas e crio o clima, como o preto e branco de alto contraste.",
  },
  {
    name: "CapCut",
    what: "Editor de vídeo rápido, feito para celular e redes sociais, com legenda automática e formatos verticais prontos.",
    how: "Entra quando o prazo é curto: Reels e vídeos curtos com legenda, cortes rápidos e formato certo para Instagram e TikTok.",
  },
  {
    name: "Canva",
    what: "Ferramenta de design online, com modelos prontos e fácil de usar até para quem nunca fez design.",
    how: "Uso para peças rápidas do dia a dia. Foi a base da oficina “Canva para Curiosos” no Sesc, onde ensinei composição para iniciantes.",
  },
  {
    name: "Engenharia de prompt",
    what: "Saber escrever instruções claras para uma inteligência artificial entregar exatamente o que você precisa.",
    how: "Gero referências e rascunhos de ideias, acelero roteiros e textos e monto as automações com IA que entrego para clientes.",
  },
];

const ROUTES = {
  cael: [
    "Ensaios e retratos",
    "Videoclipes e projetos autorais",
    "Cobertura de shows e eventos culturais",
    "Identidade visual e direção de arte",
    "Sites, sistemas e automações com IA",
  ],
  cato: [
    "Conteúdo mensal para bares e restaurantes",
    "Fotos de cardápio e Reels de promoção",
    "Gestão de redes sociais contínua",
    "Comércio e negócios locais",
  ],
};

export default function About() {
  return (
    <section id="sobre" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Retrato */}
        <div className="lg:col-span-5">
          <div className="group relative aspect-[4/5] overflow-hidden rounded-sm bg-card lg:sticky lg:top-24">
            <Image
              src="/portfolio/09.JPG"
              alt="Retrato de Cael de camiseta amarela segurando uma jaqueta jeans, em fundo escuro"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="lowkey object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <SectionLabel index="03">Sobre mim</SectionLabel>
          <h2 className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tight md:text-6xl">
            Meu nome é <span className="text-amber">Cael</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Fotógrafo, videomaker, diretor de arte e designer. Uno sensibilidade de artista e visão
            de negócio para entregar imagem que posiciona: de artistas da cena do samba e do hip hop a
            marcas e negócios locais que querem ser vistos com outro valor.
          </p>

          <ol className="mt-10 border-l border-line">
            {TIMELINE.map((t, i) => (
              <motion.li
                key={t.title}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="relative pb-8 pl-6 last:pb-0"
              >
                <span className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-amber" />
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber">{t.tag}</p>
                <h3 className="mt-1 font-display text-xl font-extrabold">{t.title}</h3>
                <p className="mt-1 leading-relaxed text-muted">{t.text}</p>
              </motion.li>
            ))}
          </ol>

          <Tools />
        </div>
      </div>

      <WhoToTalk />
    </section>
  );
}

/* ───────────── Ferramentas interativas ───────────── */

function Tools() {
  const [selected, setSelected] = useState<string | null>(null);
  const tool = TOOLS.find((t) => t.name === selected);

  return (
    <div className="mt-10">
      <p className="mb-1 font-mono text-xs uppercase tracking-[0.16em] text-muted">Ferramentas</p>
      <p className="mb-4 text-sm text-muted/70">Clique numa ferramenta para ver o que ela faz e como eu uso.</p>

      <ul className="flex flex-wrap gap-2">
        {TOOLS.map((t) => {
          const active = selected === t.name;
          return (
            <li key={t.name}>
              <motion.button
                type="button"
                aria-pressed={active}
                aria-controls="tool-note"
                onClick={() => setSelected(active ? null : t.name)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`relative rounded-full border px-3.5 py-1.5 text-sm transition-[color,border-color,box-shadow] duration-300 ${
                  active
                    ? "border-amber text-ink"
                    : "border-line text-paper hover:border-amber hover:text-amber hover:shadow-[0_0_18px_-4px_rgba(245,158,11,0.6)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="tool-active"
                    className="absolute inset-0 rounded-full bg-amber shadow-[0_0_24px_-4px_rgba(245,158,11,0.8)]"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10 font-medium">{t.name}</span>
              </motion.button>
            </li>
          );
        })}
      </ul>

      <div id="tool-note" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {tool && (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, height: 0, y: -8 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="relative mt-4 overflow-hidden rounded-2xl border border-amber/40 bg-card p-5 md:p-6">
                <span aria-hidden className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-amber/15 blur-3xl" />
                <p className="relative font-display text-xl font-extrabold">{tool.name}</p>
                <div className="relative mt-4 grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="mb-1.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-amber">
                      <Lightbulb className="size-3.5" /> O que é
                    </p>
                    <p className="text-sm leading-relaxed text-paper/85">{tool.what}</p>
                  </div>
                  <div>
                    <p className="mb-1.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-amber">
                      <Wrench className="size-3.5" /> Como eu uso
                    </p>
                    <p className="text-sm leading-relaxed text-paper/85">{tool.how}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ───────────── Com quem falar ───────────── */

const boxClass =
  "group relative flex h-full flex-col rounded-2xl border border-line bg-card p-6 transition-[border-color,box-shadow,background-color] duration-300 hover:border-amber hover:bg-[#171512] hover:shadow-[0_0_0_1px_rgba(245,158,11,0.35),0_28px_60px_-28px_rgba(245,158,11,0.45)] focus-within:border-amber md:p-8";

function WhoToTalk() {
  return (
    <div className="mt-20">
      <h3 className="mb-6 font-display text-2xl font-black uppercase md:text-3xl">Com quem falar</h3>
      <div className="grid gap-4 md:grid-cols-2">
        {/* Caixa 1 — Cael */}
        <motion.div whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 260, damping: 22 }} className={boxClass}>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber">Comigo · @satigrafia</p>
          <p className="mt-2 text-muted">Projetos com direção do começo ao fim, para quem quer uma entrega marcante.</p>
          <RouteList items={ROUTES.cael} />
          <div className="mt-auto pt-6">
            {/* o ::after deste link cobre a caixa inteira = caixa toda clicável */}
            <a
              href="#contato"
              className="inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-sm font-semibold text-ink transition-colors after:absolute after:inset-0 after:rounded-2xl after:content-[''] group-hover:bg-amber"
            >
              Quero meu orçamento
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>

        {/* Caixa 2 — Cato Mídias (mesmo peso visual da primeira) */}
        <motion.div whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 260, damping: 22 }} className={boxClass}>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber">Cato Mídias · @catomidias_</p>
          <p className="mt-2 text-muted">
            Precisa de conteúdo todo mês para vender mais no bar, no restaurante ou na loja? A Cato
            Mídias, agência que fundei com a Tori, já faz isso para Empório Cervejeiro, Cascata
            Quintino II, Ponto do Chopp e Nova Brasa.
          </p>
          <RouteList items={ROUTES.cato} />
          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            <a
              href={whatsappLink("Olá! Vim pelo site do Cael e quero falar com a Cato Mídias sobre conteúdo para o meu negócio.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-sm font-semibold text-ink transition-colors after:absolute after:inset-0 after:rounded-2xl after:content-[''] group-hover:bg-amber"
            >
              Falar com a Cato
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={CATO_SITE}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-3 text-sm transition hover:border-amber hover:text-amber"
            >
              Site <ArrowUpRight className="size-4" />
            </a>
            <a
              href={INSTAGRAM.cato}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-3 text-sm transition hover:border-amber hover:text-amber"
            >
              <InstagramIcon className="size-4" /> Instagram
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function RouteList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-2.5">
      {items.map((it) => (
        <li key={it} className="flex items-start gap-2.5">
          <Check className="mt-0.5 size-4 shrink-0 text-amber" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}
