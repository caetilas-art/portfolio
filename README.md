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
| Projetos do portfólio (título, texto, links, fotos, categoria) | `lib/projects.ts` |
| WhatsApp, e-mail, Instagram, site da Cato | `lib/site.ts` |
| Cores e fontes | `app/globals.css` (bloco `@theme`) e `app/layout.tsx` |
| Ordem das seções | `app/page.tsx` |

### Seções (`components/`)
1. `Hero.tsx` — headline assimétrica animada; pílulas que levam a Trabalhos já filtrando
2. `Marquee.tsx` — faixa dupla que corre em sentidos opostos e acelera com a rolagem
3. `Portfolio.tsx` + `Lightbox.tsx` — filtros por categoria e modal com ficha técnica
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

## Imagens
As fotos em `public/portfolio/` foram recortadas dos PDFs de portfólio, então estão em
resolução média. Para trocar por originais em alta, salve com **o mesmo nome de arquivo**
(ex.: `moda-nacional.jpg`) — o código não muda.

Para adicionar fotos a um projeto, coloque o arquivo na pasta e inclua `img("nome")` no
array `images` dele em `lib/projects.ts`. A primeira imagem é a capa.

## Deploy (GitHub + Vercel + Hostinger)
1. Suba o repositório no GitHub e importe na Vercel (detecta Next.js sozinho).
2. Em Vercel → Settings → Environment Variables, crie `NEXT_PUBLIC_SITE_URL` com o domínio final
   (ex.: `https://satigrafia.com.br`) — usado nas prévias de link (Open Graph).
3. Em Vercel → Domains, adicione o domínio e copie os registros DNS indicados para o painel da Hostinger.
