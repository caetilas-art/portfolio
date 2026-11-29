// Projetos reais retirados dos portfólios (Videomaker, Designer e Social Media).
// As imagens em /public/portfolio são recortes dos PDFs — troque pelos arquivos
// originais em alta quando puder (mesmo nome de arquivo = nada muda no código).

export type CategoryId =
  | "fotografia"
  | "audiovisual"
  | "cultura"
  | "design"
  | "web";

export const CATEGORIES: { id: "todos" | CategoryId; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "fotografia", label: "Fotografia & Retratos" },
  { id: "audiovisual", label: "Audiovisual & Clipes" },
  { id: "cultura", label: "Cultura & Eventos" },
  { id: "design", label: "Design & Identidade" },
  { id: "web", label: "Web & Sistemas" },
];

export type ProjectLink = { label: string; url: string };

export type Project = {
  id: string;
  title: string;
  client?: string;
  year?: string;
  categories: CategoryId[];
  role: string;
  description: string;
  /** Primeira imagem = capa do card. Vazio = card gráfico (usado em Web). */
  images: string[];
  links?: ProjectLink[];
};

const img = (name: string) => `/portfolio/${name}.jpg`;

export const PROJECTS: Project[] = [
  // ───────────── FOTOGRAFIA & RETRATOS ─────────────
  {
    id: "moda-nacional",
    title: "Ensaio para a Agência Moda Nacional",
    client: "Agência Moda Nacional",
    categories: ["fotografia"],
    role: "Fotografia",
    description:
      "Ensaio fotográfico produzido para a Agência Moda Nacional. A fotografia como ferramenta de autoestima e empoderamento para meninas negras.",
    images: [img("moda-nacional")],
    links: [
      {
        label: "Ver ensaio no Behance",
        url: "https://www.behance.net/gallery/187261903/Ensaio-fotografico",
      },
    ],
  },
  {
    id: "olhos-da-minha-mae",
    title: "“Os olhos da minha mãe”",
    categories: ["fotografia"],
    role: "Fotografia autoral",
    description:
      "Série autoral em preto e branco. Teste de composições, perspectivas e detalhes do cotidiano.",
    images: [img("olhos-mae")],
  },
  {
    id: "alicerce-abstrato-foto",
    title: "Fotografia de videoclipe — Alicerce Abstrato",
    client: "Alicerce Abstrato",
    year: "2023",
    categories: ["fotografia", "cultura"],
    role: "Fotografia e direção de arte",
    description:
      "Fotos de bastidor e still do videoclipe do grupo Alicerce Abstrato, feitas em janeiro de 2023. Luz baixa, contraste alto e foco nos rostos.",
    images: [
      img("alicerce-abstrato"),
      img("creative-portfolio"),
      img("direcao-arte"),
    ],
    links: [
      {
        label: "Ver série no Behance",
        url: "https://www.behance.net/gallery/186559613/fotografia-de-videoclipe",
      },
    ],
  },
  {
    id: "fotos-bares",
    title: "Fotos de produto para bares e restaurantes",
    client: "Clientes Cato Mídias",
    categories: ["fotografia"],
    role: "Fotografia de produto",
    description:
      "Fotos de pratos, drinks e cardápio para uso em redes sociais, cardápio e divulgação. Trabalho feito pela Cato Mídias.",
    images: [img("fotos-bares")],
  },

  // ───────────── AUDIOVISUAL & CLIPES ─────────────
  {
    id: "futuro-melhor",
    title: "Videoclipe “Futuro Melhor”",
    client: "Alicerce Abstrato",
    categories: ["audiovisual"],
    role: "Direção de cena, direção de arte, captação e edição",
    description:
      "Videoclipe independente para o grupo Alicerce Abstrato. Cuidei da direção de cena, da arte, da gravação e da montagem.",
    images: [img("futuro-melhor"), img("direcao-arte")],
  },
  {
    id: "criart",
    title: "Videoclipe — Grupo CRIART",
    client: "Grupo CRIART",
    categories: ["audiovisual"],
    role: "Direção de cena, captação e edição",
    description: "Videoclipe em formato de sessão experimental para o grupo CRIART.",
    images: [img("criart")],
  },
  {
    id: "videoclipe-experimental",
    title: "Videoclipe experimental",
    categories: ["audiovisual"],
    role: "Captação e edição",
    description:
      "Videoclipe com silhueta, contraluz e paisagem como linguagem principal.",
    images: [img("videoclipe-experimental")],
  },
  {
    id: "mini-doc",
    title: "Mini doc “Dança, África e Comunidade”",
    categories: ["audiovisual", "cultura"],
    role: "Captação e edição",
    description:
      "Minidocumentário sobre dança, matriz africana e vida em comunidade.",
    images: [img("mini-doc"), img("edicao-montagem")],
  },
  {
    id: "bate-papo-com-cavaco",
    title: "Bate-Papo com Cavaco",
    client: "Renatinho",
    categories: ["audiovisual", "cultura"],
    role: "Produção audiovisual: planejamento, execução e edição",
    description:
      "Série de entrevistas em vídeo sobre samba e cavaquinho, publicada no YouTube. Cuidei do planejamento, da gravação e da edição dos episódios.",
    images: [img("bate-papo-cavaco"), img("bate-papo-logo")],
    links: [
      { label: "Episódio — Rafaela Vaz", url: "https://youtu.be/I9XB_LvmpVs" },
      { label: "Episódio — Rafinha", url: "https://youtu.be/zbU8pqLUqDg" },
      { label: "Episódio — Alessandro", url: "https://youtu.be/ChvNHQOYoqI" },
      { label: "Episódio — Fuminho", url: "https://youtu.be/btyANoZMvV0" },
      { label: "Episódio — Seu Luizinho", url: "https://youtu.be/5CA1rkP6gIw" },
    ],
  },
  {
    id: "rafaela-vaz",
    title: "Vídeos para Rafaela Vaz",
    client: "Rafaela Vaz",
    categories: ["audiovisual"],
    role: "Videomaker e social media",
    description:
      "Reels para o perfil da artista, com foco na divulgação de shows.",
    images: [img("rafaela-vaz-video")],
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
    categories: ["audiovisual"],
    role: "Produtor e videomaker",
    description: "Produção, gravação e edição de Reels para o perfil do músico.",
    images: [img("renatinho")],
    links: [
      { label: "Reel 1", url: "https://www.instagram.com/reel/C4JYx83PzZ8/" },
      { label: "Reel 2", url: "https://www.instagram.com/reel/C-n4eVTSXyE/" },
      { label: "Reel 3", url: "https://www.instagram.com/reel/C8RspjXuYCT/" },
      { label: "Reel 4", url: "https://www.instagram.com/reel/DEDkVmgBLF9/" },
    ],
  },
  {
    id: "trabalhos-comerciais",
    title: "Trabalhos comerciais: stop motion, foto e vídeo",
    categories: ["audiovisual"],
    role: "Captação, stop motion e edição",
    description:
      "Peças curtas para marcas e projetos, em formatos diferentes: stop motion, foto e vídeo vertical.",
    images: [img("trabalhos-comerciais")],
    links: [
      { label: "Reel 1", url: "https://www.instagram.com/reel/DIwOPceMW-d/" },
      { label: "Reel 2", url: "https://www.instagram.com/reel/C2NyP--PsDe/" },
      { label: "Reel 3", url: "https://www.instagram.com/reel/C-qkkTny72P/" },
    ],
  },
  {
    id: "bares-restaurantes",
    title: "Vídeos para bares e restaurantes",
    client: "Cascata Quintino II, Ponto do Chopp, Nova Brasa e outros",
    categories: ["audiovisual"],
    role: "Captação e edição (via Cato Mídias)",
    description:
      "Reels de cardápio, promoções e ambiente para negócios de gastronomia em Ribeirão Preto. Trabalho contínuo feito pela Cato Mídias.",
    images: [img("rodizio"), img("cascata"), img("nova-brasa-video")],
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
    categories: ["audiovisual", "fotografia"],
    role: "Foto e vídeo",
    description:
      "Fotos e vídeos de ambiente, produto e atendimento para negócios locais.",
    images: [img("barbearia-wolf"), img("power-store")],
  },
  {
    id: "dia-dos-namorados",
    title: "Campanha de Dia dos Namorados",
    categories: ["audiovisual"],
    role: "Direção de cena, captação e edição",
    description: "Vídeo de campanha sazonal em produção independente.",
    images: [img("dia-namorados")],
  },

  // ───────────── CULTURA & EVENTOS ─────────────
  {
    id: "roda-de-samba",
    title: "Roda de Samba do Presidente",
    client: "Tardezinha com os Neguinhos da Vila",
    categories: ["cultura", "fotografia"],
    role: "Fotografia e vídeo de evento",
    description:
      "Cobertura da roda de samba: músicos, público e os momentos fortes da tarde.",
    images: [img("roda-samba"), img("samba-presidente-video")],
    links: [
      {
        label: "Shows, festas e casamentos no Behance",
        url: "https://www.behance.net/gallery/204376597/shows-festas-casamentos",
      },
    ],
  },
  {
    id: "interbatalhas-cobertura",
    title: "Cobertura do Interbatalhas",
    client: "Batalha da Art",
    categories: ["cultura", "audiovisual"],
    role: "Captação e edição",
    description:
      "Registro de uma edição do Interbatalhas, projeto da Batalha da Art: as batalhas, o público e a cena de rap de Ribeirão Preto.",
    images: [img("interbatalhas-cobertura")],
    links: [
      { label: "Ver vídeo", url: "https://www.instagram.com/reel/CtZ56x9xbu5/" },
    ],
  },
  {
    id: "sebastiao-aguiar",
    title: "Encerramento de oficinas — Escola Sebastião Aguiar II",
    categories: ["cultura", "audiovisual"],
    role: "Captação e edição",
    description:
      "Registro do encontro que fechou um ciclo de oficinas culturais na escola, com batalha de rimas e sarau dos alunos.",
    images: [img("sebastiao-aguiar")],
    links: [
      { label: "Ver vídeo", url: "https://www.instagram.com/reel/CiyXTKCA-zp/" },
    ],
  },
  {
    id: "interbatalhas-016",
    title: "Interbatalhas 016",
    year: "2023",
    categories: ["cultura", "design"],
    role: "Idealização, produção, mestre de cerimônia e design",
    description:
      "Evento que reuniu as organizações de batalha de rima de Ribeirão Preto em uma única edição. Curadoria e organização minha e da Tori, em 3 meses de preparação. A comunicação foi feita em formato de jornal, com todas as informações do circuito.",
    images: [img("interbatalhas-capa"), img("jornal-art")],
  },
  {
    id: "canva-para-curiosos",
    title: "Oficina “Canva para Curiosos”",
    client: "Sesc Ribeirão Preto",
    year: "2024",
    categories: ["cultura", "design"],
    role: "Idealização e facilitação",
    description:
      "Oficina de design no Sesc Ribeirão Preto, em novembro de 2024: quatro encontros sobre composição e criação de peças gráficas no Canva. Duas turmas, cada uma com mais de 15 alunos.",
    images: [img("canva-curiosos")],
  },

  // ───────────── DESIGN & IDENTIDADE ─────────────
  {
    id: "afro-embaixadores",
    title: "Festival da Cultura Afro-Brasileira",
    client: "Escola de Samba Embaixadores",
    categories: ["design", "cultura"],
    role: "Conceito, identidade visual e peças de divulgação",
    description:
      "Identidade do Festival Afro Embaixadores. Cores, grafismos de inspiração africana e a bandeira brasileira para falar de ancestralidade e pertencimento.",
    images: [img("afro-embaixadores")],
  },
  {
    id: "bate-papo-identidade",
    title: "Identidade visual — Bate-Papo com Cavaco",
    client: "Renatinho",
    categories: ["design"],
    role: "Conceito, logotipo e identidade visual",
    description:
      "Símbolo que junta uma folha de partitura com o contorno do mapa do Brasil: música como forma de guardar a história do samba e do cavaquinho.",
    images: [img("bate-papo-logo")],
    links: [
      { label: "@batepapocomcavaco", url: "https://www.instagram.com/batepapocomcavaco" },
    ],
  },
  {
    id: "rastro-do-meu-passo",
    title: "O Rastro do Meu Passo — Metamorfose",
    year: "2024",
    categories: ["design"],
    role: "Identidade visual e materiais gráficos",
    description:
      "Projeto sobre descarte de lixo e hábitos de consumo. A identidade usa sobreposição, texturas e tipografia recortada para mostrar que o lixo não some: ele se transforma.",
    images: [img("rastro-passo")],
    links: [
      { label: "Ver perfil do projeto", url: "https://www.instagram.com/orastrodomeupasso" },
    ],
  },
  {
    id: "coletivo-art",
    title: "Cartazes do coletivo ART",
    client: "Coletivo ART / Batalha da Art",
    categories: ["design", "cultura"],
    role: "Design e colagem",
    description:
      "Onde comecei no design: cartazes e capas para eventos de hip hop, feitos com colagem e muita pesquisa de referência.",
    images: [img("escola-mcs"), img("all-white"), img("dj-fosco")],
  },
  {
    id: "agenda-rafaela-vaz",
    title: "Agenda de shows — Rafaela Vaz",
    client: "Rafaela Vaz",
    categories: ["design"],
    role: "Flyers e banners",
    description: "Peças mensais de agenda de shows para as redes da artista.",
    images: [img("rafaela-vaz-agenda")],
  },
  {
    id: "social-gastronomia",
    title: "Design e social media para gastronomia",
    client: "Empório Cervejeiro, Nova Brasa Marmitaria",
    categories: ["design"],
    role: "Design, social media e foto (via Cato Mídias)",
    description:
      "Peças de promoção, agenda semanal e cardápio para bares e restaurantes atendidos pela Cato Mídias.",
    images: [img("emporio-cervejeiro"), img("nova-brasa-design")],
    links: [
      { label: "Perfil do Empório Cervejeiro", url: "https://www.instagram.com/emporiocervejeirorp" },
    ],
  },

  // ───────────── WEB & SISTEMAS ─────────────
  {
    id: "site-cato",
    title: "Site da Cato Mídias",
    client: "Cato Mídias",
    categories: ["web"],
    role: "Design e desenvolvimento full-stack",
    description:
      "Site institucional da agência, do layout ao código. Mostra serviços, trabalhos e leva o cliente direto para o contato.",
    images: [],
    links: [{ label: "Abrir realliving.website", url: "https://realliving.website" }],
  },
];
