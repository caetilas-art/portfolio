import { CATO_SITE, EMAIL, INSTAGRAM } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-8">
        <p>
          <span className="font-display font-black text-paper">satigrafia<span className="text-amber">.</span></span>{" "}
          Cael · Ribeirão Preto – SP
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li><a className="hover:text-paper" href={INSTAGRAM.cael} target="_blank" rel="noopener noreferrer">@satigrafia</a></li>
          <li><a className="hover:text-paper" href={INSTAGRAM.cato} target="_blank" rel="noopener noreferrer">@catomidias_</a></li>
          <li><a className="hover:text-paper" href={CATO_SITE} target="_blank" rel="noopener noreferrer">Cato Mídias</a></li>
          <li><a className="hover:text-paper" href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
        </ul>
      </div>
    </footer>
  );
}
