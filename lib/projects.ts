// Portfólio organizado em 3 níveis:
//   Coleção (card grande da grade) → Projetos (subpastas/abas) → Mídia (foto ou vídeo no Lightbox).
//
// Fotos ficam em /public/portfolio (originais) e /public/portfolio/gerais (originais que estavam
// soltas na raiz do repositório). Vídeos tocam direto do Google Drive (pasta "Vídeos") ou do YouTube.
//
// Para adicionar uma foto: coloque o arquivo na pasta e inclua photo("nome-do-arquivo.ext")
// no array `media` do projeto. Para um vídeo do Drive: drive("ID_DO_ARQUIVO", "Título").
// O arquivo no Drive precisa estar compartilhado como "Qualquer pessoa com o link".

export type CategoryId = "fotografia" | "audiovisual" | "design" | "eventos" | "educacao";

export const CATEGORIES: { id: "todos" | CategoryId; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "fotografia", label: "Fotografia" },
  { id: "audiovisual", label: "Audiovisual" },
  { id: "design", label: "Design Gráfico" },
  { id: "eventos", label: "Eventos & Cultura" },
  { id: "educacao", label: "Oficinas" },
];

export type MediaItem =
  | { type: "image"; src: string }
  | { type: "drive"; id: string; title: string }
  | { type: "youtube"; id: string; title: string };

export type ProjectLink = { label: string; url: string };

/** Subpasta dentro de uma coleção. */
export type Project = {
  id: string;
  title: string;
  client?: string;
  year?: string;
  role: string;
  description: string;
  media: MediaItem[];
  links?: ProjectLink[];
  /**
   * Videoclipe em destaque: ao abrir a subpasta, um teaser leve (local, sem som) toca sozinho.
   * Clicar nele abre o Lightbox com o clipe completo (primeiro item de `media`).
   */
  featured?: { teaser: string; poster: string };
};

/** Vitrine de um canal do YouTube mostrada dentro de uma coleção. */
export type Channel = {
  name: string;
  handle: string;
  url: string;
  /** Vídeos em destaque na vitrine (ids do YouTube). */
  videos: { id: string; title: string }[];
};

/** Card principal da grade. */
export type Collection = {
  id: string;
  title: string;
  /** Área mostrada em destaque no Lightbox (ex.: "Fotografia", "Design Gráfico"). */
  area: string;
  categories: CategoryId[];
  summary: string;
  cover: string;
  projects: Project[];
  channel?: Channel;
};

// ───────────── helpers ─────────────

/** Caminho público de um arquivo em /public/portfolio (aceita espaço e acento). */
const src = (file: string) => `/portfolio/${encodeURI(file)}`;
const photo = (file: string): MediaItem => ({ type: "image", src: src(file) });
/** Foto em /public/portfolio/gerais. */
const geral = (file: string): MediaItem => photo(`gerais/${file}`);
const drive = (id: string, title: string): MediaItem => ({ type: "drive", id, title });
const youtube = (id: string, title: string): MediaItem => ({ type: "youtube", id, title });
/** Arquivo em /public/videos. */
const video = (file: string) => `/videos/${file}`;

const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => String(from + i).padStart(2, "0"));

export const driveEmbedUrl = (id: string) => `https://drive.google.com/file/d/${id}/preview`;
export const driveThumbUrl = (id: string) => `https://drive.google.com/thumbnail?id=${id}&sz=w640`;
export const youtubeEmbedUrl = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
export const youtubeWatchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const youtubeThumbUrl = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

// ───────────── coleções ─────────────

export const COLLECTIONS: Collection[] = [
  // 1 ─ Ensaios artísticos, direção de arte
  {
    id: "ensaios-artisticos",
    title: "Ensaios artísticos, direção de arte",
    area: "Fotografia",
    categories: ["fotografia"],
    summary: "Retratos com direção de arte que transformam presença em autoridade e fazem a sua imagem ser lembrada.",
    cover: src("IMG_4250_Original.JPG"),
    projects: [
      {
        id: "moda-nacional",
        title: "Ensaio para a Agência Moda Nacional",
        client: "Agência Moda Nacional",
        role: "Fotografia e direção de arte",
        description:
          "Um ensaio pensado para elevar autoestima e posicionar novas modelos no mercado. Direção de arte, cor e pose construídas para revelar confiança e potência em cada clique.",
        media: [
          ...range(13, 19).map((n) => photo(`moda nacional ${n}.JPG`)),
          photo("moda nacional 01.JPG"),
          photo("moda nacional 02.WEBP"),
          photo("moda nacional 03.WEBP"),
          photo("moda nacional 04.JPG"),
          ...range(5, 7).map((n) => photo(`moda nacional ${n}.JPG`)),
          photo("moda nacional 08.WEBP"),
          ...range(9, 12).map((n) => photo(`moda nacional ${n}.JPG`)),
        ],
        links: [
          {
            label: "Ver ensaio no Behance",
            url: "https://www.behance.net/gallery/187261903/Ensaio-fotografico",
          },
        ],
      },
      {
        id: "ensaios-tori",
        title: "Ensaios Tori",
        client: "Tori",
        role: "Fotografia, luz e direção de arte",
        description:
          "Retratos autorais em que figurino, luz e textura viram linguagem. O resultado é uma imagem com identidade forte, pronta para capa, perfil e campanha.",
        media: [
          photo("AirBrush_20250902183314_Original.JPG"),
          photo("AirBrush_20250902183128_Original.JPG"),
          photo("AirBrush_20221218182819_Original.JPG"),
          photo("IMG_4233~2_Original.JPG"),
          photo("IMG_4250_Original.JPG"),
          photo("83d4e6ad-7007-462f-9bd6-142eb6e30265.jpg"),
        ],
      },
    ],
  },

  // 2 ─ Produção Audiovisual
  {
    id: "producao-audiovisual",
    title: "Produção Audiovisual",
    area: "Produção Audiovisual",
    categories: ["audiovisual"],
    summary: "Videoclipes com estética de cinema que dão ao artista a imagem que a música merece.",
    cover: src("capas/videoclipe-alicerce.jpg"),
    projects: [
      {
        id: "alicerce-abstrato",
        title: "Videoclipe Alicerce Abstrato",
        client: "Alicerce Abstrato",
        year: "2023",
        role: "Direção de fotografia, direção de arte e captação",
        description:
          "Luz baixa, contraste alto e câmera colada nos rostos: um clipe que traduz a intensidade do grupo e entrega ao público uma estética de cinema, à altura da música.",
        featured: {
          teaser: video("teasers/alicerce-abstrato.mp4"),
          poster: src("capas/videoclipe-alicerce.jpg"),
        },
        media: [drive("1OWF1u6q7lr5z1RLXOnXBus_w9SC7iY_v", "Videoclipe Alicerce Abstrato")],
        links: [
          {
            label: "Ver série no Behance",
            url: "https://www.behance.net/gallery/186559613/fotografia-de-videoclipe",
          },
        ],
      },
      {
        id: "amanhecer",
        title: "Videoclipe Amanhecer",
        role: "Direção, captação e edição",
        description:
          "Silhuetas contra o céu da madrugada, sobreposições e movimento: um clipe poético que transforma a luz do amanhecer em narrativa e emoção.",
        featured: {
          teaser: video("teasers/amanhecer.mp4"),
          poster: src("capas/videoclipe-amanhecer.jpg"),
        },
        media: [
          drive("1X2o1CQxTddp1D11wO3wFAdjeGNM_wVWM", "Videoclipe Amanhecer — parte 1"),
          drive("1RYrFJFjA9VGU19UTOuYC72ocy3YP9gWv", "Videoclipe Amanhecer — parte 2"),
          drive("1ozbnvwveVoFAajKvyWRnOGryLpYXubhE", "Videoclipe Amanhecer — parte 3"),
        ],
      },
    ],
  },

  // 3 ─ Videomaker & Social Media
  {
    id: "videomaker-social-media",
    title: "Videomaker & Social Media",
    area: "Produção Audiovisual",
    categories: ["audiovisual"],
    summary: "Reels e conteúdo contínuo que fazem artistas crescerem, lotarem agenda e serem lembrados.",
    cover: src("capas/videomaker-social-media.jpg"),
    projects: [
      {
        id: "renatinho",
        title: "Renatinho",
        client: "Renatinho",
        role: "Produção, captação, edição e fotografia",
        description:
          "Reels, ensaios e registros de palco que posicionam o músico como referência do cavaquinho: conteúdo com cara de artista grande, publicado com constância.",
        media: [
          drive("1Ua1z0a2f0zU7mCCK9S9ynGzRzMsiqD8f", "Renatinho — destaque"),
          drive("1llUttr1VA6jNB8Y2nE9IFRUJsjC4HHuf", "Renatinho — vídeo 1"),
          drive("1mmzXN_MO4nNqPrT9lHMx-LKRb5dRWchD", "Renatinho — vídeo 2"),
          drive("1oEwnt3OtZ9mCj0korq92ZPymjrnV_PCq", "Renatinho — vídeo 3"),
          drive("13YH7UqP2-l2DSnsmtOGT4GQIoDd31n22", "Renatinho — vídeo 4"),
          drive("1qdZXJTTacPzERgcMCfo-oKo3PBw0iz2g", "Renatinho — vídeo 5"),
          drive("1BwZSRB95VSgoReMZPKjuKLmUeZ85riru", "Renatinho — vídeo 6"),
          drive("1EFug3re5BRewo5sxM9Lvi4DRffOZbEmd", "Renatinho — vídeo 7"),
          photo("renatinho/ensaio-artistico-1.jpg"),
          photo("renatinho/ensaio-artistico-2.jpg"),
          photo("renatinho/ensaio-artistico-3.jpg"),
          photo("renatinho/renatinho-foto-1.jpg"),
          photo("renatinho/renatinho-foto-2.jpg"),
          photo("renatinho/cobertura-eventos-foto.jpg"),
        ],
        links: [
          { label: "Reel 1", url: "https://www.instagram.com/reel/C4JYx83PzZ8/" },
          { label: "Reel 2", url: "https://www.instagram.com/reel/C-n4eVTSXyE/" },
          { label: "Reel 3", url: "https://www.instagram.com/reel/C8RspjXuYCT/" },
          { label: "Reel 4", url: "https://www.instagram.com/reel/DEDkVmgBLF9/" },
        ],
      },
      {
        id: "rafaela-vaz",
        title: "Rafaela Vaz",
        client: "Rafaela Vaz",
        role: "Videomaker e social media",
        description:
          "Reels com estética de clipe e roteiro que conversa com o público: conteúdo que divulga shows, fortalece a persona da artista e transforma seguidor em plateia.",
        media: [
          drive("1OtrbSAy9q07EjqI53MjKwJ9NISlRzwic", "Rafaela Vaz — vídeo 1"),
          drive("1tjiy9gFCDgUB8KizEHu574cCaUmh-k-v", "Rafaela Vaz — vídeo 2"),
          drive("1HsWR9MnSGt-EUxMOvzkTqE-ha6o69JEQ", "Rafaela Vaz — vídeo 3"),
          drive("1VaupS9ga_XQtd5CQ4_fO0I7TmcGBx77k", "Rafaela Vaz — vídeo 4"),
        ],
        links: [
          { label: "Reel 1", url: "https://www.instagram.com/reel/C9zzlAsJpJn/" },
          { label: "Reel 2", url: "https://www.instagram.com/reel/C8hbgD2uIRQ/" },
          { label: "Reel 3", url: "https://www.instagram.com/reel/C9LTYF5O26e/" },
          { label: "Reel 4", url: "https://www.instagram.com/reel/C-frw8Suu0q/" },
        ],
      },
      {
        id: "rafinha-do-coletivo",
        title: "Rafinha do Coletivo",
        client: "Rafinha do Coletivo",
        role: "Fotografia, vídeo, stop motion e social media",
        description:
          "Cobertura de rua, retratos e vídeos explicativos (“Você sabia?”) que aproximam a liderança do público e transformam pauta em conversa e engajamento.",
        media: [
          drive("10goiGC0KJFGCT5cJLRwRn4otfj991MFQ", "Você sabia? — 01"),
          drive("1o-t1beI_cmbj25zMLXL99ScB3HE13XVY", "Você sabia? — 02"),
          drive("1wo2F5bJl0meOsIGV3m7TEYaDB3dkVkQQ", "Stop motion — Rafinha do Coletivo"),
          ...[1, 2, 3, 4, 5, 6, 7].map((n) => photo(`rafinha-do-coletivo/rafa-do-coletivo-${n}.jpg`)),
        ],
      },
    ],
  },

  // 4 ─ Design Gráfico
  {
    id: "design-grafico",
    title: "Design Gráfico",
    area: "Design Gráfico",
    categories: ["design"],
    summary: "Identidades e peças que fazem marcas, artistas e eventos serem reconhecidos de longe.",
    cover: src("afro-embaixadores.jpg"),
    projects: [
      {
        id: "social-gastronomia",
        title: "Design e social media para gastronomia",
        client: "Nova Brasa, Ponto do Chopp, Empório Cervejeiro, Cascata",
        role: "Design, social media e foto (via Cato Mídias)",
        description:
          "Promoções, agenda semanal e cardápio com identidade consistente: o feed vira vitrine e cada post trabalha para levar cliente até a mesa.",
        media: [
          geral("foto-espaco-02.jpg"),
          geral("foto-espaco-01.jpg"),
          geral("foto-espaco-03.jpg"),
          geral("foto-espaco-04.jpg"),
          geral("foto-divulgacao-01.jpg"),
          geral("foto-divulgacao-02.jpg"),
          ...range(1, 3).map((n) => geral(`foto-${n}.jpg`)),
          geral("foto-04.jpg"),
          geral("foto-04.PNG"),
          ...range(5, 15).map((n) => geral(`foto-${n}.jpg`)),
          geral("foto-16.jpg"),
          geral("foto-16.PNG"),
          ...range(17, 25).map((n) => geral(`foto-${n}.jpg`)),
          geral("Criativos Bares e Restaurantes- para site cato - 25.jpg"),
          geral("Criativos Bares e Restaurantes- para site cato - 30.jpg"),
          geral("IMG_5088.PNG"),
          geral("EMPÓRIO CERVEJEIRO - DESIGNS.jpg"),
          geral("EMPÓRIO CERVEJEIRO - DESIGNS(1).jpg"),
          geral("EMPÓRIO CERVEJEIRO - DESIGNS(2).jpg"),
          geral("IMG_5087.PNG"),
        ],
        links: [
          { label: "Perfil do Empório Cervejeiro", url: "https://www.instagram.com/emporiocervejeirorp" },
        ],
      },
      {
        id: "agenda-rafaela-vaz",
        title: "Agenda de shows Rafaela Vaz",
        client: "Rafaela Vaz",
        role: "Design de agenda, flyers e banners",
        description:
          "Agendas mensais com a força visual da artista: tipografia, cor e retrato que valorizam cada data e ajudam a vender o próximo show.",
        media: [1, 2, 3, 4, 5, 6, 7].map((n) => photo(`agenda-rafaela-vaz/agenda-rafaela-vaz-${n}.jpg`)),
      },
      {
        id: "coletivo-art",
        title: "Cartazes do coletivo art",
        client: "Coletivo ART / Batalha da Art",
        role: "Design e colagem",
        description:
          "Cartazes e capas de colagem para a cena hip hop: peças que chamam o público para a rua e deram identidade própria às batalhas.",
        media: [
          photo("escola-mcs.jpg"),
          photo("all-white.jpg"),
          photo("dj-fosco.jpg"),
          photo("01.jpg"),
          photo("02.jpg"),
          photo("03.jpg"),
        ],
      },
      {
        id: "rastro-do-meu-passo",
        title: "O rastro do meu passo",
        year: "2024",
        role: "Identidade visual e materiais gráficos",
        description:
          "Identidade para um projeto sobre consumo e descarte. Sobreposição, textura e tipografia recortada comunicam uma ideia complexa de forma imediata: o lixo não some, ele se transforma.",
        media: [photo("o rastro do meu passo.jpg")],
        links: [
          { label: "Ver perfil do projeto", url: "https://www.instagram.com/orastrodomeupasso" },
        ],
      },
      {
        id: "bate-papo-identidade",
        title: "Identidade Visual - Bate Papo com Cavaco",
        client: "Renatinho",
        role: "Conceito, logotipo e identidade visual",
        description:
          "Partitura e mapa do Brasil num só símbolo: uma marca que comunica, de primeira, o propósito de guardar a história do samba e do cavaquinho.",
        media: [photo("bate papo com cavaco.jpg"), photo("bate-papo-logo.jpg")],
        links: [
          { label: "@batepapocomcavaco", url: "https://www.instagram.com/batepapocomcavaco" },
        ],
      },
      {
        id: "afro-embaixadores",
        title: "Festival da Cultura Afro-Brasileira",
        client: "Escola de Samba Embaixadores",
        role: "Conceito, identidade visual e peças de divulgação",
        description:
          "Cores, grafismos de inspiração africana e a bandeira brasileira numa identidade que fala de ancestralidade e pertencimento e chama a comunidade para o festival.",
        media: [photo("festival afroembaixadores.jpg"), photo("afro-embaixadores.jpg")],
      },
      {
        id: "interbatalhas-016",
        title: "Interbatalhas 016",
        year: "2023",
        role: "Idealização, produção, mestre de cerimônia e design",
        description:
          "Comunicação em formato de jornal para o evento que uniu todas as batalhas de rima de Ribeirão Preto. Três meses de preparação e uma identidade que virou assunto na cena.",
        media: [photo("interbatalhas-capa.jpg"), photo("jornal-art.jpg")],
      },
    ],
  },

  // 5 ─ Audiovisual: Trabalhos Comerciais
  {
    id: "trabalhos-comerciais",
    title: "Audiovisual: Trabalhos Comerciais",
    area: "Produção Audiovisual",
    categories: ["audiovisual"],
    summary: "Stop motion e Reels que dão água na boca e fazem o cliente sair de casa para comprar.",
    cover: src("fotos-bares.jpg"),
    projects: [
      {
        id: "bares-restaurantes",
        title: "Vídeos para bares e restaurantes",
        client: "Cascata Quintino II, Marmitaria Nova Brasa, Empório Cervejeiro, Ponto do Chopp",
        role: "Captação, stop motion e edição (via Cato Mídias)",
        description:
          "Cardápio, promoção e ambiente filmados para despertar desejo: conteúdo contínuo que mantém a casa lembrada e o movimento em alta.",
        media: [
          drive("1Th_GFxIin2OQSTiHh-O456w62OKEHpz4", "Stop motion gastronômico 01"),
          drive("1q3lxU1EFP1hq7gld1XGcHllhw3s2234Z", "Stop motion gastronômico 02"),
          drive("1Tq8CSFxurc6wr_TBDVNEBPhR-8oVHqE3", "Stop motion gastronômico 03"),
          drive("1RnnPB4iaT0-Gkhp7a6k1raK9-T5ssv-l", "Stop motion gastronômico 04"),
          drive("1wLNhp4QlXYX04W447bsEOY9JhjzSyNkk", "Stop motion gastronômico 05"),
          drive("1P1OJl7qzl4X2Z1v0ZBUjBYsIaBE7-Una", "Cascata Quintino II — divulgação 01"),
          drive("1XawbJV9Wa-1d1npK8HyLjefOZV340kZo", "Cascata Quintino II — divulgação 02"),
          drive("1AKTyOhYakpZCHnEA7AfgSaaNUuiTW6e5", "Cascata Quintino II — divulgação 03"),
          drive("1DEv0e1vdObQJq_dz7TsxQN4foauxDYVd", "Marmitaria Nova Brasa — vídeo 01"),
          drive("1SNS1BnjTZ1jH10Wnv39E8o6fDRoYpM7o", "Marmitaria Nova Brasa — vídeo 02"),
          drive("1u7etiJwesge-Yj5fPNpYnsvDq4eWz5iI", "Marmitaria Nova Brasa — vídeo 03"),
          drive("1ttlfRdIVegQnzw23EkNe_KHanrCWqBKr", "Marmitaria Nova Brasa — vídeo 04"),
          drive("11UK4lWq0n-f1zgOZthmMnMMAHq0dq7Yf", "Marmitaria Nova Brasa — vídeo 05"),
          drive("1SpfwPGCcjNpC3ONiJXv9qoRe0or2J1vO", "Marmitaria Nova Brasa — vídeo 06"),
          drive("1fva-4SrCJv_GQvyZ2UYBdhTViBvoixsG", "Empório Cervejeiro — vídeo"),
          drive("1963FgbLv7JVh0c8T3GqtLv2cb20ApcGt", "Empório Cervejeiro — stop motion"),
          drive("14KiOBE2r4VyF9dvM9gIOJtOuxSyITgzy", "Ponto do Chopp — apresentação 01"),
          drive("122B3v03jLz9FTJPF5LT3xsiPhxgGaXm0", "Ponto do Chopp — apresentação 02"),
          photo("fotos-bares.jpg"),
        ],
        links: [
          { label: "Rodízio", url: "https://www.instagram.com/reel/C4LPKFAr6vd/" },
          { label: "Cascata", url: "https://www.instagram.com/reel/DPABkI3kauN/" },
          { label: "Reel 3", url: "https://www.instagram.com/reel/DAl14cryoh6/" },
          { label: "Nova Brasa", url: "https://www.instagram.com/reel/DNyDLBDQLaP/" },
        ],
      },
      {
        id: "empreendedores-lojas",
        title: "Conteúdo para lojas e empreendedores",
        client: "Barbearia Wolf, Power Store, Trend Blend",
        role: "Foto, vídeo e stop motion",
        description:
          "Ambiente, produto e atendimento mostrados com padrão de marca grande, mais campanhas sazonais em vídeo vertical que fazem o negócio local vender mais nas datas fortes.",
        media: [
          photo("barbearia-wolf.jpg"),
          photo("power-store.jpg"),
          photo("trabalhos-comerciais.jpg"),
          photo("dia-namorados.jpg"),
        ],
        links: [
          { label: "Reel 1", url: "https://www.instagram.com/reel/DIwOPceMW-d/" },
          { label: "Reel 2", url: "https://www.instagram.com/reel/C2NyP--PsDe/" },
          { label: "Reel 3", url: "https://www.instagram.com/reel/C-qkkTny72P/" },
        ],
      },
    ],
  },

  // 6 ─ Oficinas
  {
    id: "oficinas",
    title: "Oficinas",
    area: "Educação",
    categories: ["educacao"],
    summary: "Oficinas práticas que dão autonomia para criar imagem de qualidade com o que já se tem na mão.",
    cover: src("descomplica foto (FIL 2025) CAPA.JPG"),
    projects: [
      {
        id: "canva-para-curiosos",
        title: "Canva para curiosos",
        client: "Sesc Ribeirão Preto",
        year: "2024",
        role: "Idealização e facilitação",
        description:
          "Quatro encontros no Sesc Ribeirão Preto, duas turmas lotadas com mais de 15 alunos cada: composição e criação de peças no Canva para quem quer comunicar melhor sem depender de ninguém.",
        media: [
          drive("13sZttU-q-dFfu1FKxGzYDmIQQMVvGeDA", "Canva para curiosos — vídeo"),
          photo("Canva para curiosos 01.jpg"),
          photo("Canva para curiosos 02.jpg"),
        ],
      },
      {
        id: "descomplicando-fotografia",
        title: "Descomplicando a fotografia com o celular",
        year: "2025",
        role: "Idealização e facilitação",
        description:
          "Luz, enquadramento e composição na prática: os participantes saem fotografando melhor com o celular que já está no bolso.",
        media: [
          photo("descomplica foto (FIL 2025) CAPA.JPG"),
          photo("descomplica foto (FIL 2025) 01.JPG"),
          photo("descomplica foto (FIL 2025) 02.JPG"),
          photo("descomplica foto (FIL 2025) 03.JPG"),
        ],
      },
    ],
  },

  // 7 ─ Cobertura de eventos
  {
    id: "cobertura-eventos",
    title: "Cobertura de eventos",
    area: "Fotografia e vídeo de evento",
    categories: ["eventos", "audiovisual"],
    summary: "Seu evento registrado com emoção e ritmo, pronto para render conteúdo e vender a próxima edição.",
    cover: src("capas/cobertura-eventos.jpg"),
    projects: [
      {
        id: "interbatalhas-cobertura",
        title: "Cobertura do Interbatalhas",
        client: "Batalha da Art",
        role: "Captação e edição",
        description:
          "A energia das batalhas, do público e da cena de rap de Ribeirão Preto condensada num vídeo que valoriza o evento e atrai mais gente para a próxima.",
        media: [photo("interbatalhas-cobertura.jpg")],
        links: [{ label: "Ver vídeo", url: "https://www.instagram.com/reel/CtZ56x9xbu5/" }],
      },
      {
        id: "sebastiao-aguiar",
        title: "Encerramento de oficinas — Escola Sebastião Aguiar II",
        role: "Captação e edição",
        description:
          "Batalha de rimas e sarau dos alunos registrados de perto: um vídeo que mostra o impacto do projeto e fortalece a prestação de contas com a comunidade.",
        media: [photo("sebastiao-aguiar.jpg")],
        links: [{ label: "Ver vídeo", url: "https://www.instagram.com/reel/CiyXTKCA-zp/" }],
      },
      {
        id: "roda-de-samba",
        title: "Roda de samba do presidente",
        client: "Tardezinha com os Neguinhos da Vila",
        role: "Fotografia e vídeo de evento",
        description:
          "Músicos, público e os momentos mais fortes da tarde em fotos e vídeo que fazem quem não foi querer estar na próxima roda.",
        media: [photo("roda-samba.jpg"), photo("samba-presidente-video.jpg")],
        links: [
          {
            label: "Shows, festas e casamentos no Behance",
            url: "https://www.behance.net/gallery/204376597/shows-festas-casamentos",
          },
        ],
      },
    ],
  },

  // 8 ─ Documentários e vídeos para YouTube
  {
    id: "documentarios-youtube",
    title: "Documentários e vídeos para YouTube",
    area: "Produção Audiovisual",
    categories: ["audiovisual", "eventos"],
    summary: "Formatos longos que contam histórias reais com profundidade e constroem audiência fiel.",
    cover: src("mini-doc.jpg"),
    projects: [
      {
        id: "mini-doc",
        title: "Mini doc Dança, África e Comunidade",
        role: "Captação e edição",
        description:
          "Um minidocumentário que dá voz à dança de matriz africana e à vida em comunidade, com narrativa sensível e imagem de cinema.",
        media: [
          drive("12cHodgAYjSTwJDAcNzvPANBQfcPD7jdC", "Dança, África e Comunidade"),
          photo("mini-doc.jpg"),
          photo("edicao-montagem.jpg"),
        ],
      },
      {
        id: "bate-papo-com-cavaco",
        title: "Bate Papo com Cavaco",
        client: "Renatinho",
        role: "Produção audiovisual: planejamento, execução e edição",
        description:
          "Série de entrevistas sobre samba e cavaquinho no YouTube, do planejamento à edição, com padrão visual que valoriza cada convidado.",
        media: [
          youtube("I9XB_LvmpVs", "Episódio — Rafaela Vaz"),
          youtube("zbU8pqLUqDg", "Episódio — Rafinha"),
          youtube("ChvNHQOYoqI", "Episódio — Alessandro"),
          youtube("btyANoZMvV0", "Episódio — Fuminho"),
          youtube("5CA1rkP6gIw", "Episódio — Seu Luizinho"),
          photo("bate-papo-cavaco.jpg"),
        ],
        links: [{ label: "@batepapocomcavaco", url: "https://www.instagram.com/batepapocomcavaco" }],
      },
    ],
  },

  // 9 ─ Bate-Papo com Cavaco (com vitrine do canal no YouTube)
  {
    id: "bate-papo-com-cavaco",
    title: "Bate-Papo com Cavaco",
    area: "Produção Audiovisual",
    categories: ["audiovisual"],
    summary: "Um canal de entrevistas sobre samba e cavaquinho com padrão de TV, do roteiro ao stop motion.",
    cover: src("bate-papo/bate-papo-com-cavaco-rafinha.jpg"),
    channel: {
      name: "Bate-Papo com Cavaco",
      handle: "@BatePapocomCavaco",
      url: "https://www.youtube.com/@BatePapocomCavaco",
      videos: [
        { id: "I9XB_LvmpVs", title: "Episódio — Rafaela Vaz" },
        { id: "zbU8pqLUqDg", title: "Episódio — Rafinha" },
        { id: "ChvNHQOYoqI", title: "Episódio — Alessandro" },
        { id: "btyANoZMvV0", title: "Episódio — Fuminho" },
        { id: "5CA1rkP6gIw", title: "Episódio — Seu Luizinho" },
      ],
    },
    projects: [
      {
        id: "bate-papo-episodios",
        title: "Episódios e Vídeos — Bate-Papo com Cavaco",
        client: "Renatinho",
        role: "Planejamento, captação, edição e fotografia",
        description:
          "Entrevistas com nomes do samba gravadas com luz, som e enquadramento de programa de TV. Cada episódio vira vitrine para o convidado e audiência fiel para o canal.",
        media: [
          drive("1OTrZ3KN5UJt-F-ouEETFoKAk8TN4U2FL", "Bate-Papo com Cavaco — Seu Luizinho"),
          drive("1vxvG62w9cgDJIIvc7ZjZytGVoVtIzss-", "Bate-Papo com Cavaco — Rafinha"),
          youtube("I9XB_LvmpVs", "Episódio — Rafaela Vaz"),
          youtube("zbU8pqLUqDg", "Episódio — Rafinha"),
          youtube("ChvNHQOYoqI", "Episódio — Alessandro"),
          youtube("btyANoZMvV0", "Episódio — Fuminho"),
          youtube("5CA1rkP6gIw", "Episódio — Seu Luizinho"),
          photo("bate-papo/bate-papo-com-cavaco-rafinha.jpg"),
          photo("bate-papo/foto-bate-papo-com-cavaco-fulo-santos.jpg"),
          photo("bate-papo/foto-bate-papo-com-cavaco-fulo-2.jpg"),
        ],
        links: [
          { label: "Canal no YouTube", url: "https://www.youtube.com/@BatePapocomCavaco" },
          { label: "@batepapocomcavaco", url: "https://www.instagram.com/batepapocomcavaco" },
        ],
      },
      {
        id: "bate-papo-stop-motion",
        title: "Stop Motion — Bate-Papo com Cavaco",
        client: "Renatinho",
        role: "Direção, animação e edição",
        description:
          "Vinheta em stop motion que dá personalidade ao canal e transforma a abertura em assinatura visual, feita quadro a quadro.",
        media: [drive("1uaEZxbJ6cyEepcHTdmH_NimKgVHPzipU", "Stop motion — Bate-Papo com Cavaco")],
      },
    ],
  },

  // ───────────── séries únicas (abrem direto na grade, sem subpastas) ─────────────

  // 10 ─ Encontro Nacional de Capoeira
  {
    id: "encontro-nacional-capoeira",
    title: "Encontro Nacional de Capoeira",
    area: "Fotografia de evento",
    categories: ["fotografia", "eventos"],
    summary: "Movimento, ancestralidade e emoção numa cobertura completa que honra a roda e a tradição.",
    cover: src("1746372826094.jpg"),
    projects: [
      {
        id: "encontro-capoeira",
        title: "Encontro Nacional de Capoeira",
        role: "Fotografia, vídeo e stop motion de evento",
        description:
          "Rodas, maculelê, dança afro e a troca entre mestres e alunos registradas no tempo exato do movimento, mais um stop motion que resume a energia do encontro.",
        media: [
          drive("12UUkC6hIL22URTl8F6zqgJ9yAYXdzpH4", "Stop motion — Encontro Nacional de Capoeira"),
          ...[
            "1746372826094.jpg",
            "1746370201078.jpg", "1746370111478.jpg", "1746370283825.jpg", "1746370442945 (1).jpg",
            "1746370509447.jpg", "1746370689366.jpg", "1746370834772.jpg", "1746369295307.jpg",
            "1746369511331.jpg", "1746368356482.jpg", "1746368831990.jpg", "1746368886221.jpg",
            "1746371730347.jpg", "1746371843216.jpg", "1746371986873.jpg", "1746372262525.jpg",
            "1746372341360.jpg", "1746372386890.jpg", "1746372435414.jpg", "1746372490540.jpg",
            "1746372688074.jpg", "1746372732255.jpg", "1746372811076.jpg",
            "1746372918244.jpg", "1746373092932.jpg", "1746373290359.jpg", "1746373744144.jpg",
            "1746373799237.jpg", "1746373831308.jpg", "1746373902135.jpg", "1746373996784.jpg",
            "1746374233238.jpg", "1746374271379.jpg", "1746374489973.jpg", "1746374697699.jpg",
            "1746374797145.jpg", "1746374817132.jpg", "1746374875154.jpg", "1746374999666.jpg",
            "1746375108501.jpg", "1746375141097.jpg", "1746375420755.jpg", "1746375441401.jpg",
            "1746375464582.jpg", "1746375621754.jpg", "1746375648995.jpg", "1746375702258.jpg",
            "1746249939942.jpg", "1746249968944.jpg", "1746250076309-01.jpeg",
            "1746250161845-01.jpeg", "1746250318723-01.jpeg", "1746250537509-01.jpeg",
            "Encontro Nacional de Capoeira 01.JPG", "Encontro Nacional de Capoeira 03.JPG",
          ].map((f) => photo(f)),
          ...[
            "1746136452790 (1).jpg", "1746136973477.jpg", "1746137032771.jpg", "1746137074507.jpg",
            "1746137282876.jpg", "1746137479116.jpg", "1746137722899.jpg", "1746137827464.jpg",
            "1746137927799-01.jpeg", "1746214052075.jpg", "1746214675493.jpg", "1746215094567.jpg",
            "1746246009858-01.jpeg", "1746246282507 (1).jpg", "1746246693929.jpg",
            "1746247022180 (1).jpg", "1746247448924-01.jpeg", "1746247907232-01.jpeg",
            "1746248215010.jpg", "1746248445233.jpg", "1746248879057.jpg", "1746248932547.jpg",
            "1746249256413.jpg", "1746249519527.jpg", "1746249613766.jpg", "1746249705468.jpg",
            "1746249874616.jpg", "1746249901719.jpg", "1746250974866.jpg", "1746251069798.jpg",
            "AirBrush_20250502153849.jpg",
          ].map((f) => geral(f)),
        ],
      },
    ],
  },

  // 11 ─ Casamentos e cerimônias
  {
    id: "casamentos",
    title: "Casamentos e cerimônias",
    area: "Fotografia de evento",
    categories: ["fotografia", "eventos"],
    summary: "Fotos que guardam o dia mais importante com sensibilidade, para emocionar de novo a cada olhar.",
    cover: src("gerais/leonardo e lara 01.jpg"),
    projects: [
      {
        id: "casamentos",
        title: "Casamentos e cerimônias",
        role: "Fotografia de evento",
        description:
          "Presença discreta e olhar atento para os detalhes, a família e os momentos que passam rápido. Um álbum que conta a história do dia com verdade e beleza.",
        media: [
          ...range(1, 5).map((n) => geral(`leonardo e lara ${n}.jpg`)),
          ...range(1, 5).map((n) => geral(`rosilene ${n}.jpg`)),
          ...range(1, 4).map((n) => geral(`dejair ${n}.jpg`)),
          geral("Lucas e Daniele 01.jpg"),
          geral("Lucas e Daniele 02.jpg"),
        ],
      },
    ],
  },
];

/** Total de fotos e vídeos de uma coleção (mostrado no card). */
export function collectionCounts(c: Collection) {
  let photos = 0;
  let videos = 0;
  for (const p of c.projects)
    for (const m of p.media) {
      if (m.type === "image") photos++;
      else videos++;
    }
  return { photos, videos };
}

/**
 * Vídeo de apresentação (vertical 9:16) em destaque no topo de Trabalhos.
 * Arquivo otimizado a partir de "Apresentação Cael Videomaker.mov" (pasta "Vídeos" do Drive).
 */
export const SHOWREEL = {
  src: "/videos/apresentacao-cael.mp4",
  poster: "/videos/apresentacao-cael-poster.jpg",
  title: "Apresentação Cael Videomaker",
};
