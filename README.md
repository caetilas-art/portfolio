# satigrafia — site pessoal do Cael

Next.js 16 (App Router) · Tailwind CSS 4 · Framer Motion · Lucide Icons

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
```

## Onde mexer

| O quê | Arquivo |
|---|---|
| Coleções, subpastas, fotos e vídeos do portfólio | `lib/projects.ts` |
| WhatsApp, e-mail, Instagram, site da Cato | `lib/site.ts` |
| Cores e fontes | `app/globals.css` (bloco `@theme`) e `app/layout.tsx` |
| Ordem das seções | `app/page.tsx` |

### Seções (`components/`)
1. `Hero.tsx` — headline assimétrica animada; pílulas que levam a Trabalhos já filtrando
2. `Marquee.tsx` — faixa dupla que corre em sentidos opostos e acelera com a rolagem
3. `Showreel.tsx` (vídeo de apresentação) + `Portfolio.tsx` → `CollectionDrawer.tsx` → `Lightbox.tsx` — portfólio em 3 níveis: card da coleção, painel com as subpastas (abas) e Lightbox com foto/vídeo + ficha técnica
4. `Backstage.tsx` — Sites, sistemas & IA (texto com efeito de escrita, cards vivos) e o case da Cato com `CatoEmblem.tsx` (emblema giratório)
5. `About.tsx` — trajetória, ferramentas com nota didática e "Com quem falar"
6. `Contact.tsx` — card glass, seletor de serviço e prévia em balão de chat → WhatsApp

Apoio: `Typewriter.tsx` (efeito de escrita ao entrar na tela) e `lib/events.ts` (pílulas do Hero → filtro do portfólio).

### Logo da Cato Mídias
`public/logo-cato.png` foi recortada do portfólio em PDF. Para usar o arquivo oficial, substitua
por um PNG com fundo transparente com o mesmo nome. Se o arquivo faltar, o site mostra um
emblema em SVG no lugar.

### Textos para revisar
As notas didáticas das ferramentas ("o que é" / "como eu uso") ficam no array `TOOLS` em
`components/About.tsx`. Ajuste o "como eu uso" com exemplos reais seus.

## Imagens e vídeos
- Fotos originais ficam em `public/portfolio/` e `public/portfolio/gerais/` (as que estavam soltas na raiz).
- Para adicionar uma foto a um projeto: coloque o arquivo na pasta e inclua `photo("nome.ext")`
  (ou `geral("nome.ext")` para `gerais/`) no array `media` do projeto em `lib/projects.ts`.
- Vídeos tocam direto do Google Drive (pasta "Vídeos") com `drive("ID", "Título")`, ou do YouTube
  com `youtube("ID", "Título")`. O arquivo do Drive precisa estar como "Qualquer pessoa com o link".
- O vídeo de apresentação em destaque no topo de Trabalhos é um MP4 local
  (`public/videos/apresentacao-cael.mp4`, H.264 720×1280) configurado em `SHOWREEL`, no fim de
  `lib/projects.ts`, e exibido por `components/Showreel.tsx`.
- Subpasta de videoclipe com `featured` (teaser MP4 leve em `public/videos/teasers/`) toca sozinha ao
  abrir; clicar abre o clipe completo do Drive no Lightbox.
- Coleção com `channel` mostra a vitrine do canal do YouTube (ex.: Bate-Papo com Cavaco).
- Faixas horizontais usam `components/ScrollRow.tsx`, com setas ‹ › quando há itens fora da tela.
- Coleção com um único projeto vira "série": abre direto na grade de fotos, sem abas
  (ex.: Encontro Nacional de Capoeira, Casamentos).
- Fotos otimizadas para web: lado maior até 2560 px, JPEG qualidade ~84, sem metadados.
- Projeto sem mídia mostra um estado vazio pronto para receber o material.

## Deploy (GitHub + Vercel + Hostinger)
1. Suba o repositório no GitHub e importe na Vercel (detecta Next.js sozinho).
2. Em Vercel → Settings → Environment Variables, crie `NEXT_PUBLIC_SITE_URL` com o domínio final
   (ex.: `https://satigrafia.com.br`) — usado nas prévias de link (Open Graph).
3. Em Vercel → Domains, adicione o domínio e copie os registros DNS indicados para o painel da Hostinger.
