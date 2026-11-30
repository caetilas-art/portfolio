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
};

// ───────────── helpers ─────────────

/** Caminho público de um arquivo em /public/portfolio (aceita espaço e acento). */
const src = (file: string) => `/portfolio/${encodeURI(file)}`;
const photo = (file: string): MediaItem => ({ type: "image", src: src(file) });
/** Foto em /public/portfolio/gerais. */
const geral = (file: string): MediaItem => photo(`gerais/${file}`);
const drive = (id: string, title: string): MediaItem => ({ type: "drive", id, title });
const youtube = (id: string, title: string): MediaItem => ({ type: "youtube", id, title });

const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => String(from + i).padStart(2, "0"));

export const driveEmbedUrl = (id: string) => `https://drive.google.com/file/d/${id}/preview`;
export const driveThumbUrl = (id: string) => `https://drive.google.com/thumbnail?id=${id}&sz=w640`;
export const youtubeEmbedUrl = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
export const youtubeThumbUrl = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

// ───────────── coleções ─────────────

export const COLLECTIONS: Collection[] = [
  // 1 ─ Ensaios artísticos, direção de arte
  {
    id: "ensaios-artisticos",
    title: "Ensaios artísticos, direção de arte",
    area: "Fotografia",
    categories: ["fotografia"],
    summary: "Séries autorais e ensaios com direção de arte, luz e composição pensadas do zero.",
    cover: src("IMG_4250_Original.JPG"),
    projects: [
      {
        id: "olhos-da-minha-mae",
        title: "“Os olhos da minha mãe”",
        role: "Fotografia autoral",
        description:
          "Série autoral em preto e branco. Teste de composições, perspectivas e detalhes do cotidiano.",
        media: [photo("olhos-mae.jpg"), photo("14.jpg")],
      },
      {
        id: "moda-nacional",
        title: "Ensaio para a Agência Moda Nacional",
        client: "Agência Moda Nacional",
        role: "Fotografia e direção de arte",
        description:
          "Ensaio fotográfico produzido para a Agência Moda Nacional. A fotografia como ferramenta de autoestima e empoderamento para meninas negras.",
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
          "Série de ensaios com a Tori: cor, figurino e luz trabalhados como linguagem. Turbante, contraluz, preto e branco e muita textura.",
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
    summary: "Videoclipes independentes: direção de cena, direção de arte, captação e montagem.",
    cover: src("creative-portfolio.jpg"),
    projects: [
      {
        id: "alicerce-abstrato",
        title: "Videoclipe Alicerce Abstrato",
        client: "Alicerce Abstrato",
        year: "2023",
        role: "Fotografia, direção de arte e captação",
        description:
          "Videoclipe e fotos de still do grupo Alicerce Abstrato, feitos em janeiro de 2023. Luz baixa, contraste alto e foco nos rostos.",
        media: [
          drive("1OWF1u6q7lr5z1RLXOnXBus_w9SC7iY_v", "Videoclipe Alicerce Abstrato"),
          photo("creative-portfolio.jpg"),
          photo("direcao-arte.jpg"),
          photo("Portfólio fotografico 01.jpg"),
          photo("portfolio fotografico 02.jpg"),
        ],
        links: [
          {
            label: "Ver série no Behance",
            url: "https://www.behance.net/gallery/186559613/fotografia-de-videoclipe",
          },
        ],
      },
      {
        id: "futuro-melhor",
        title: "Videoclipe Futuro Melhor",
        client: "Alicerce Abstrato",
        role: "Direção de cena, direção de arte, captação e edição",
        description:
          "Videoclipe independente para o grupo Alicerce Abstrato. Cuidei da direção de cena, da arte, da gravação e da montagem.",
        media: [photo("futuro-melhor.jpg")],
      },
      {
        id: "criart",
        title: "Videoclipe - grupo Criart",
        client: "Grupo CRIART",
        role: "Direção de cena, captação e edição",
        description: "Videoclipe em formato de sessão experimental para o grupo CRIART.",
        media: [photo("criart.jpg")],
      },
      {
        id: "videoclipe-experimental",
        title: "Videoclipe experimental",
        role: "Captação e edição",
        description: "Videoclipe com silhueta, contraluz e paisagem como linguagem principal.",
        media: [photo("videoclipe-experimental.jpg")],
      },
    ],
  },

  // 3 ─ Videomaker & Social Media
  {
    id: "videomaker-social-media",
    title: "Videomaker & Social Media",
    area: "Produção Audiovisual",
    categories: ["audiovisual"],
    summary: "Reels e conteúdo contínuo para artistas da cena do samba.",
    cover: src("rafaela-vaz-video.jpg"),
    projects: [
      {
        id: "rafaela-vaz",
        title: "Vídeos para Rafaela Vaz",
        client: "Rafaela Vaz",
        role: "Videomaker e social media",
        description: "Reels para o perfil da artista, com foco na divulgação de shows.",
        media: [photo("rafaela-vaz-video.jpg")],
        links: [
          { label: "Reel 1", url: "https://www.instagram.com/reel/C9zzlAsJpJn/" },
          { label: "Reel 2", url: "https://www.instagram.com/reel/C8hbgD2uIRQ/" },
          { label: "Reel 3", url: "https://www.instagram.com/reel/C9LTYF5O26e/" },
          { label: "Reel 4", url: "https://www.instagram.com/reel/C-frw8Suu0q/" },
        ],
      },
      {
        id: "renatinho",
        title: "Vídeos para Renatinho",
        client: "Renatinho",
        role: "Produtor e videomaker",
        description: "Produção, gravação e edição de Reels para o perfil do músico.",
        media: [photo("renatinho.jpg")],
        links: [
          { label: "Reel 1", url: "https://www.instagram.com/reel/C4JYx83PzZ8/" },
          { label: "Reel 2", url: "https://www.instagram.com/reel/C-n4eVTSXyE/" },
          { label: "Reel 3", url: "https://www.instagram.com/reel/C8RspjXuYCT/" },
          { label: "Reel 4", url: "https://www.instagram.com/reel/DEDkVmgBLF9/" },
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
    summary: "Identidades visuais, cartazes e social media para cultura e gastronomia.",
    cover: src("afro-embaixadores.jpg"),
    projects: [
      {
        id: "social-gastronomia",
        title: "Design e social media para gastronomia",
        client: "Nova Brasa, Ponto do Chopp, Empório Cervejeiro, Cascata",
        role: "Design, social media e foto (via Cato Mídias)",
        description:
          "Peças de promoção, agenda semanal e cardápio para bares e restaurantes atendidos pela Cato Mídias.",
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
        role: "Flyers e banners",
        description: "Peças mensais de agenda de shows para as redes da artista.",
        media: [photo("rafaela-vaz-agenda.jpg")],
      },
      {
        id: "coletivo-art",
        title: "Cartazes do coletivo art",
        client: "Coletivo ART / Batalha da Art",
        role: "Design e colagem",
        description:
          "Onde comecei no design: cartazes e capas para eventos de hip hop, feitos com colagem e muita pesquisa de referência.",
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
          "Projeto sobre descarte de lixo e hábitos de consumo. A identidade usa sobreposição, texturas e tipografia recortada para mostrar que o lixo não some: ele se transforma.",
        media: [photo("o rastro do meu passo.jpg"), photo("rastro-passo.jpg")],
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
          "Símbolo que junta uma folha de partitura com o contorno do mapa do Brasil: música como forma de guardar a história do samba e do cavaquinho.",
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
          "Identidade do Festival Afro Embaixadores. Cores, grafismos de inspiração africana e a bandeira brasileira para falar de ancestralidade e pertencimento.",
        media: [photo("festival afroembaixadores.jpg"), photo("afro-embaixadores.jpg")],
      },
      {
        id: "interbatalhas-016",
        title: "Interbatalhas 016",
        year: "2023",
        role: "Idealização, produção, mestre de cerimônia e design",
        description:
          "Evento que reuniu as organizações de batalha de rima de Ribeirão Preto em uma única edição. Curadoria e organização minha e da Tori, em 3 meses de preparação. A comunicação foi feita em formato de jornal, com todas as informações do circuito.",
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
    summary: "Stop motion, Reels e fotos para bares, restaurantes, lojas e empreendedores locais.",
    cover: src("fotos-bares.jpg"),
    projects: [
      {
        id: "bares-restaurantes",
        title: "Vídeos para bares e restaurantes",
        client: "Cascata Quintino II, Marmitaria Nova Brasa, Empório Cervejeiro, Ponto do Chopp",
        role: "Captação, stop motion e edição (via Cato Mídias)",
        description:
          "Reels de cardápio, promoções e ambiente para negócios de gastronomia em Ribeirão Preto. Trabalho contínuo feito pela Cato Mídias.",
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
          "Fotos e vídeos de ambiente, produto e atendimento para negócios locais, além de campanhas sazonais em stop motion e vídeo vertical.",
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
    summary: "Oficinas de design e fotografia para quem está começando.",
    cover: src("descomplica foto (FIL 2025) CAPA.JPG"),
    projects: [
      {
        id: "canva-para-curiosos",
        title: "Canva para curiosos",
        client: "Sesc Ribeirão Preto",
        year: "2024",
        role: "Idealização e facilitação",
        description:
          "Oficina de design no Sesc Ribeirão Preto, em novembro de 2024: quatro encontros sobre composição e criação de peças gráficas no Canva. Duas turmas, cada uma com mais de 15 alunos.",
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
          "Oficina prática de fotografia com o celular: luz, enquadramento e composição usando só o que já está no bolso.",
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
    summary: "Batalhas de rima, encerramento de oficinas e rodas de samba registrados de perto.",
    cover: src("roda-samba.jpg"),
    projects: [
      {
        id: "interbatalhas-cobertura",
        title: "Cobertura do Interbatalhas",
        client: "Batalha da Art",
        role: "Captação e edição",
        description:
          "Registro de uma edição do Interbatalhas, projeto da Batalha da Art: as batalhas, o público e a cena de rap de Ribeirão Preto.",
        media: [photo("interbatalhas-cobertura.jpg")],
        links: [{ label: "Ver vídeo", url: "https://www.instagram.com/reel/CtZ56x9xbu5/" }],
      },
      {
        id: "sebastiao-aguiar",
        title: "Encerramento de oficinas — Escola Sebastião Aguiar II",
        role: "Captação e edição",
        description:
          "Registro do encontro que fechou um ciclo de oficinas culturais na escola, com batalha de rimas e sarau dos alunos.",
        media: [photo("sebastiao-aguiar.jpg")],
        links: [{ label: "Ver vídeo", url: "https://www.instagram.com/reel/CiyXTKCA-zp/" }],
      },
      {
        id: "roda-de-samba",
        title: "Roda de samba do presidente",
        client: "Tardezinha com os Neguinhos da Vila",
        role: "Fotografia e vídeo de evento",
        description: "Cobertura da roda de samba: músicos, público e os momentos fortes da tarde.",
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
    summary: "Formatos longos sobre cultura negra, samba e comunidade.",
    cover: src("mini-doc.jpg"),
    projects: [
      {
        id: "mini-doc",
        title: "Mini doc Dança, África e Comunidade",
        role: "Captação e edição",
        description: "Minidocumentário sobre dança, matriz africana e vida em comunidade.",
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
          "Série de entrevistas em vídeo sobre samba e cavaquinho, publicada no YouTube. Cuidei do planejamento, da gravação e da edição dos episódios.",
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

  // ───────────── séries únicas (abrem direto na grade, sem subpastas) ─────────────

  // 9 ─ Encontro Nacional de Capoeira
  {
    id: "encontro-nacional-capoeira",
    title: "Encontro Nacional de Capoeira",
    area: "Fotografia de evento",
    categories: ["fotografia", "eventos"],
    summary: "Série completa do encontro: rodas, maculelê, dança afro e a troca entre mestres e alunos.",
    cover: src("1746370201078.jpg"),
    projects: [
      {
        id: "encontro-capoeira",
        title: "Encontro Nacional de Capoeira",
        role: "Fotografia de evento",
        description:
          "Cobertura completa do encontro: rodas, maculelê, dança afro, falas e a troca entre mestres e alunos.",
        media: [
          ...[
            "1746370201078.jpg", "1746370111478.jpg", "1746370283825.jpg", "1746370442945 (1).jpg",
            "1746370509447.jpg", "1746370689366.jpg", "1746370834772.jpg", "1746369295307.jpg",
            "1746369511331.jpg", "1746368356482.jpg", "1746368831990.jpg", "1746368886221.jpg",
            "1746371730347.jpg", "1746371843216.jpg", "1746371986873.jpg", "1746372262525.jpg",
            "1746372341360.jpg", "1746372386890.jpg", "1746372435414.jpg", "1746372490540.jpg",
            "1746372688074.jpg", "1746372732255.jpg", "1746372811076.jpg", "1746372826094.jpg",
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

  // 10 ─ Casamentos e cerimônias
  {
    id: "casamentos",
    title: "Casamentos e cerimônias",
    area: "Fotografia de evento",
    categories: ["fotografia", "eventos"],
    summary: "Casamentos registrados com calma e proximidade: detalhes, família e os momentos que passam rápido.",
    cover: src("gerais/leonardo e lara 01.jpg"),
    projects: [
      {
        id: "casamentos",
        title: "Casamentos e cerimônias",
        role: "Fotografia de evento",
        description:
          "Casamentos registrados com calma e proximidade: os detalhes, a família e os momentos que passam rápido.",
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
 * Vídeo de apresentação em destaque no topo de Trabalhos (pasta "Vídeos" do Drive).
 * Para trocar, coloque o id do novo arquivo do Drive (compartilhado como "Qualquer pessoa com o link").
 */
export const SHOWREEL = {
  driveId: "1uQPha3SuIUf6oJOkuebhdXcQL_4GiZ7H",
  title: "Apresentação Cael Videomaker",
  poster: src("01.JPG"),
};
