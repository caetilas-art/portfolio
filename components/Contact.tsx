"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Camera,
  CheckCheck,
  Clapperboard,
  Code2,
  Mail,
  PenTool,
  Ticket,
  UtensilsCrossed,
} from "lucide-react";
import { EMAIL, INSTAGRAM, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";
import { InstagramIcon, SectionLabel, WhatsAppIcon } from "./ui";
import Typewriter from "./Typewriter";

const OPTIONS = [
  { id: "ensaio", label: "Ensaio fotográfico", icon: Camera, ask: "um ensaio fotográfico" },
  { id: "video", label: "Videoclipe / vídeo", icon: Clapperboard, ask: "um videoclipe ou vídeo" },
  { id: "evento", label: "Cobertura de evento", icon: Ticket, ask: "a cobertura de um evento" },
  { id: "design", label: "Design / identidade visual", icon: PenTool, ask: "um projeto de design ou identidade visual" },
  { id: "web", label: "Site, sistema ou IA", icon: Code2, ask: "um site, sistema ou automação com IA" },
  { id: "cato", label: "Conteúdo mensal (bar/restaurante)", icon: UtensilsCrossed, ask: "conteúdo mensal para o meu negócio (Cato Mídias)" },
] as const;

type OptionId = (typeof OPTIONS)[number]["id"];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Contact() {
  const [service, setService] = useState<OptionId>("ensaio");
  const [name, setName] = useState("");
  const [when, setWhen] = useState("");
  const [details, setDetails] = useState("");

  // Cada linha tem uma chave fixa: quando um campo é preenchido, a linha entra animada.
  const lines = useMemo(() => {
    const opt = OPTIONS.find((o) => o.id === service)!;
    return [
      { key: "intro", text: "Olá, Cael! Vim pelo seu site." },
      name.trim() && { key: "name", text: `Meu nome é ${name.trim()}.` },
      { key: `ask-${service}`, text: `Quero orçar ${opt.ask}.` },
      when.trim() && { key: "when", text: `Data / prazo: ${when.trim()}.` },
      details.trim() && { key: "details", text: `Detalhes: ${details.trim()}` },
    ].filter(Boolean) as { key: string; text: string }[];
  }, [service, name, when, details]);

  const message = lines.map((l) => l.text).join("\n");

  const input =
    "w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3.5 text-paper placeholder:text-muted/60 outline-none transition-[border-color,box-shadow,background-color] duration-300 hover:border-white/20 focus:border-amber focus:bg-white/[0.05] focus:shadow-[0_0_0_4px_rgba(245,158,11,0.15),0_0_28px_-6px_rgba(245,158,11,0.5)]";

  return (
    <section id="contato" className="relative overflow-clip border-t border-line bg-card/40">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-10 size-[34rem] rounded-full bg-amber/10 blur-[140px]" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel index="04">Contato</SectionLabel>
          <h2 className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tight md:text-6xl">
            Vamos elevar a imagem do seu projeto
          </h2>
          <Typewriter
            className="mt-6 max-w-md"
            paragraphs={[
              {
                text: "Leva menos de um minuto: escolha o serviço, conte a ideia e o WhatsApp abre com a mensagem pronta. Você recebe proposta com valores e prazos, sem compromisso.",
                className: "text-lg leading-relaxed text-muted",
              },
            ]}
          />

          <ul className="mt-10 space-y-4 text-sm">
            <li>
              <a href={whatsappLink("Olá, Cael! Vim pelo seu site.")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition hover:text-amber">
                <WhatsAppIcon className="size-5 text-amber" /> {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 transition hover:text-amber">
                <Mail className="size-5 text-amber" /> {EMAIL}
              </a>
            </li>
            <li>
              <a href={INSTAGRAM.cael} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition hover:text-amber">
                <InstagramIcon className="size-5 text-amber" /> @satigrafia
              </a>
            </li>
          </ul>
        </div>

        {/* Card glass */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative overflow-clip rounded-3xl border border-white/10 bg-white/[0.035] p-5 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl md:p-8 lg:col-span-7"
          onSubmit={(e) => {
            e.preventDefault();
            window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
          }}
        >
          <span aria-hidden className="pointer-events-none absolute -left-24 -top-24 size-64 rounded-full bg-amber/10 blur-3xl" />
          <span aria-hidden className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

          <fieldset className="relative">
            <legend className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-muted">
              1. O que o seu projeto precisa?
            </legend>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {OPTIONS.map((o) => {
                const active = service === o.id;
                const Icon = o.icon;
                return (
                  <motion.label
                    key={o.id}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className={`relative flex cursor-pointer items-center gap-3 rounded-2xl border px-3 py-2.5 text-sm transition-[color,border-color] duration-300 has-[:focus-visible]:border-amber ${
                      active ? "border-amber text-paper" : "border-white/10 text-muted hover:border-white/25 hover:text-paper"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="service-active"
                        className="absolute inset-0 rounded-2xl bg-amber/12 shadow-[0_0_0_1px_rgba(245,158,11,0.5),0_0_30px_-6px_rgba(245,158,11,0.55)]"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <input
                      type="radio"
                      name="service"
                      value={o.id}
                      checked={active}
                      onChange={() => setService(o.id)}
                      className="sr-only"
                    />
                    <span
                      className={`relative grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                        active ? "bg-amber text-ink" : "bg-white/5 text-amber"
                      }`}
                    >
                      <Icon className="size-4" strokeWidth={1.9} />
                    </span>
                    <span className="relative font-medium">{o.label}</span>
                  </motion.label>
                );
              })}
            </div>
          </fieldset>

          <p className="relative mb-4 mt-8 font-mono text-xs uppercase tracking-[0.16em] text-muted">
            2. Conte a ideia (opcional)
          </p>
          <div className="relative grid gap-3 sm:grid-cols-2">
            <input className={input} placeholder="Seu nome" value={name} onChange={(e) => setName(e.target.value)} aria-label="Seu nome" />
            <input className={input} placeholder="Data ou prazo" value={when} onChange={(e) => setWhen(e.target.value)} aria-label="Data ou prazo" />
            <textarea
              className={`${input} min-h-28 resize-y sm:col-span-2`}
              placeholder="Conte rapidamente a ideia: local, quantidade de fotos/vídeos, referências…"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              aria-label="Detalhes do projeto"
            />
          </div>

          {/* Prévia em formato de balão de chat */}
          <div className="relative mt-8 rounded-3xl bg-ink/60 p-4 md:p-5">
            <p className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber/60" />
                <span className="relative inline-flex size-2 rounded-full bg-amber" />
              </span>
              Mensagem que vai ser enviada
            </p>
            <div className="flex justify-end">
              <motion.div
                layout
                transition={{ layout: { duration: 0.3, ease: EASE } }}
                className="relative max-w-[92%] rounded-3xl rounded-br-md border border-amber/25 bg-gradient-to-br from-amber/20 to-amber/[0.07] px-4 pb-2 pt-3 text-sm text-paper shadow-[0_10px_30px_-12px_rgba(245,158,11,0.45)]"
                aria-live="polite"
              >
                <AnimatePresence initial={false} mode="popLayout">
                  {lines.map((l) => (
                    <motion.p
                      key={l.key}
                      layout
                      initial={{ opacity: 0, y: 6, filter: "blur(4px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -4, filter: "blur(4px)" }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className="whitespace-pre-line break-words leading-relaxed"
                    >
                      {l.text}
                    </motion.p>
                  ))}
                </AnimatePresence>
                <motion.p layout className="mt-1 flex items-center justify-end gap-1 text-[10px] text-paper/50">
                  agora <CheckCheck className="size-3.5 text-amber" />
                </motion.p>
                {/* rabinho do balão */}
                <span aria-hidden className="absolute -right-1.5 bottom-0 size-3 [clip-path:polygon(0_0,100%_100%,0_100%)] bg-amber/[0.12]" />
              </motion.div>
            </div>
          </div>

          <motion.button
            type="submit"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group relative mt-6 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-amber px-6 py-4 font-semibold text-ink shadow-[0_12px_40px_-12px_rgba(245,158,11,0.8)] transition hover:brightness-110"
          >
            <span aria-hidden className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-white/30 blur-md transition-transform duration-700 group-hover:translate-x-[420%]" />
            <WhatsAppIcon className="relative size-5" />
            <span className="relative">Receber minha proposta no WhatsApp</span>
            <ArrowUpRight className="relative size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
