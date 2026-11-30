"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Bot, Globe, Workflow } from "lucide-react";
import { CATO_SITE, whatsappLink } from "@/lib/site";
import { SectionLabel } from "./ui";
import Typewriter from "./Typewriter";
import CatoEmblem from "./CatoEmblem";

const SERVICES = [
  {
    icon: Globe,
    title: "Sites completos",
    text: "Site institucional, portfólio ou página de vendas com visual de marca grande, rápido no celular e pensado para transformar visita em contato.",
    message: "Olá, Cael! Vim pelo site e quero orçar um site completo.",
  },
  {
    icon: Workflow,
    title: "Sistemas sob medida",
    text: "Pedidos, agenda, clientes ou estoque organizados num sistema feito para o seu negócio. Menos planilha, menos erro, mais tempo para vender.",
    message: "Olá, Cael! Vim pelo site e quero orçar um sistema sob medida.",
  },
  {
    icon: Bot,
    title: "Automações com IA",
    text: "A inteligência artificial trabalhando por você: atendimento, triagem de mensagens e conteúdo no automático, com as suas ferramentas conectadas.",
    message: "Olá, Cael! Vim pelo site e quero orçar uma automação com IA.",
  },
];

export default function Backstage() {
  return (
    <section id="bastidores" className="relative border-y border-line bg-card/40">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel index="02">Tecnologia que vende</SectionLabel>
            <h2 className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tight md:text-6xl">
              Sites, sistemas <span className="text-amber">&amp;</span> IA
            </h2>
            <Typewriter
              className="mt-6 max-w-md space-y-4"
              paragraphs={[
                {
                  text: "A mesma visão que dirige uma imagem forte agora constrói a sua presença digital. Como desenvolvedor full-stack, planejo, desenho e codifico o projeto inteiro, do visual ao servidor.",
                  className: "text-lg leading-relaxed text-muted",
                },
                {
                  text: "O resultado: imagem, texto e código falando a mesma língua. Um só responsável, entrega mais rápida e uma marca coerente do primeiro clique ao fechamento.",
                  className: "leading-relaxed text-muted",
                },
              ]}
            />
          </div>

          {/* Cards vivos: acendem no hover e abrem o WhatsApp com o serviço */}
          <ul className="grid gap-3 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1">
            {SERVICES.map(({ icon: Icon, title, text, message }, i) => (
              <motion.li
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <motion.a
                  href={whatsappLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-2xl border border-line bg-ink p-5 outline-none transition-[border-color,box-shadow] duration-300 hover:border-amber hover:shadow-[0_0_0_1px_rgba(245,158,11,0.35),0_22px_50px_-22px_rgba(245,158,11,0.5)] focus-visible:border-amber lg:flex-row lg:items-start lg:gap-6 lg:p-6"
                >
                  {/* brilho radial que acende no hover */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-amber/0 blur-3xl transition-colors duration-500 group-hover:bg-amber/20"
                  />
                  <span className="relative grid size-11 shrink-0 place-items-center rounded-xl border border-line text-amber transition-all duration-300 group-hover:scale-110 group-hover:border-amber group-hover:bg-amber group-hover:text-ink group-hover:shadow-[0_0_24px_-2px_rgba(245,158,11,0.7)]">
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <div className="relative flex-1">
                    <h3 className="flex items-center justify-between gap-2 font-display text-lg font-extrabold">
                      {title}
                      <ArrowUpRight className="size-4 -translate-x-1 translate-y-1 text-amber opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted transition-colors group-hover:text-paper/80">{text}</p>
                  </div>
                </motion.a>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Case: site da Cato Mídias */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-16 grid overflow-hidden rounded-2xl border border-line bg-ink lg:grid-cols-2"
        >
          {/* Fundo escuro com brilho radial âmbar + emblema giratório */}
          <div className="relative grid min-h-[26rem] place-items-center overflow-clip border-b border-line bg-[#0F0F0F] px-6 pb-16 pt-10 lg:border-b-0 lg:border-r">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(245,158,11,0.16),transparent_60%)]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#f5f5f5_1px,transparent_1px),linear-gradient(to_bottom,#f5f5f5_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]"
            />
            <CatoEmblem />
          </div>

          <div className="flex flex-col p-6 md:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber">Case · Web</p>
            <h3 className="mt-3 font-display text-3xl font-black">Site da Cato Mídias</h3>
            <p className="mt-4 leading-relaxed text-muted">
              Site da agência que fundei com a Tori. Design e código feitos do zero para apresentar os
              serviços com clareza e levar o visitante direto ao contato, sem atrito.
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-6 text-sm">
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">Função</dt>
                <dd className="mt-1">Design e desenvolvimento</dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">Este site</dt>
                <dd className="mt-1">Next.js, Tailwind CSS e Framer Motion</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-auto">
              <a
                href={CATO_SITE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold transition hover:border-amber hover:text-amber"
              >
                Ver o case ao vivo <ArrowUpRight className="size-4" />
              </a>
              <a
                href={whatsappLink("Olá, Cael! Vim pelo site e quero orçar um site, sistema ou automação com IA.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-amber px-5 py-3 text-sm font-semibold text-ink transition hover:brightness-110"
              >
                Quero um site que vende
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
