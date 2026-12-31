export const LANGS = ["pt", "en", "es"] as const;
export type Lang = (typeof LANGS)[number];

export const HTML_LANG: Record<Lang, "pt-BR" | "en" | "es"> = {
  pt: "pt-BR",
  en: "en",
  es: "es",
};

interface LinksCopy {
  title: string;
  description: string;
  role: string;
  place: string;
  photoAlt: string;
  cta: string;
  ctaMessage: string;
  save: string;
  copyEmail: string;
  copied: string;
  langLabel: string;
  workTitle: string;
  workAll: string;
  moreTitle: string;
  /** [nome, descrição] */
  site: [string, string];
  cv: [string, string];
  socialTitle: string;
  social: Record<"instagram" | "behance" | "linkedin" | "youtube" | "spotify" | "github", string>;
  freeTitle: string;
  planner: [string, string];
  get: string;
  teaGv: [string, string];
}

export const linksText: Record<Lang, LinksCopy> = {
  pt: {
    title: "Links",
    description:
      "Hugu Gomes, designer de marcas: peça um orçamento, veja os trabalhos e encontre as redes e os materiais gratuitos.",
    role: "Designer de marcas",
    place: "Identidade visual, branding e social media. Atendo em português, inglês e espanhol.",
    photoAlt: "Retrato de Hugu Gomes",
    cta: "Pedir orçamento no WhatsApp",
    ctaMessage: "Oi, Hugu! Vim pelos seus links e queria um orçamento para ",
    save: "Salvar contato",
    copyEmail: "Copiar e-mail",
    copied: "E-mail copiado",
    langLabel: "Idioma",
    workTitle: "Trabalhos selecionados",
    workAll: "Ver todos os trabalhos",
    moreTitle: "Conheça mais",
    site: ["Portfólio completo", "Marcas, carrosséis e congressos"],
    cv: ["Currículo", "Experiência, formação e PDF"],
    socialTitle: "Redes",
    social: {
      instagram: "Trabalhos e bastidores",
      behance: "Projetos em detalhe",
      linkedin: "Perfil profissional",
      youtube: "Reflexões, vlogs e eventos",
      spotify: "Músicas e composições",
      github: "O código deste site",
    },
    freeTitle: "Material gratuito",
    planner: [
      "A Bíblia em 1 ano",
      "Planner no Notion com um plano diário de leitura em 365 dias e marcação de progresso.",
    ],
    get: "Pegar o planner",
    teaGv: ["Simpósio TEA-GV", "Identidade e apresentação"],
  },
  en: {
    title: "Links",
    description:
      "Hugu Gomes, brand designer: ask for a quote, see the work and find socials and free resources.",
    role: "Brand designer",
    place: "Visual identity, branding and social media. I work in English, Portuguese and Spanish.",
    photoAlt: "Portrait of Hugu Gomes",
    cta: "Ask for a quote on WhatsApp",
    ctaMessage: "Hi Hugu! I came from your links and would like a quote for ",
    save: "Save contact",
    copyEmail: "Copy email",
    copied: "Email copied",
    langLabel: "Language",
    workTitle: "Selected work",
    workAll: "See all work",
    moreTitle: "Know more",
    site: ["Full portfolio", "Brands, carousels and congresses"],
    cv: ["Résumé", "Experience, education and PDF"],
    socialTitle: "Socials",
    social: {
      instagram: "Work and behind the scenes",
      behance: "Projects in detail",
      linkedin: "Professional profile",
      youtube: "Reflections, vlogs and events",
      spotify: "Music and compositions",
      github: "The code behind this site",
    },
    freeTitle: "Free resource",
    planner: [
      "The Bible in 1 year",
      "A Notion planner with a 365-day reading plan and progress tracking (in Portuguese).",
    ],
    get: "Get the planner",
    teaGv: ["TEA-GV Symposium", "Identity and deck (in Portuguese)"],
  },
  es: {
    title: "Links",
    description:
      "Hugu Gomes, diseñador de marcas: pide un presupuesto, mira los trabajos y encuentra las redes y los materiales gratuitos.",
    role: "Diseñador de marcas",
    place: "Identidad visual, branding y redes sociales. Atiendo en español, portugués e inglés.",
    photoAlt: "Retrato de Hugu Gomes",
    cta: "Pedir presupuesto por WhatsApp",
    ctaMessage: "¡Hola, Hugu! Vengo de tus links y quería un presupuesto para ",
    save: "Guardar contacto",
    copyEmail: "Copiar correo",
    copied: "Correo copiado",
    langLabel: "Idioma",
    workTitle: "Trabajos seleccionados",
    workAll: "Ver todos los trabajos",
    moreTitle: "Conoce más",
    site: ["Portafolio completo", "Marcas, carruseles y congresos"],
    cv: ["Currículum", "Experiencia, formación y PDF"],
    socialTitle: "Redes",
    social: {
      instagram: "Trabajos y detrás de escena",
      behance: "Proyectos en detalle",
      linkedin: "Perfil profesional",
      youtube: "Reflexiones, vlogs y eventos",
      spotify: "Músicas y composiciones",
      github: "El código de este sitio",
    },
    freeTitle: "Material gratuito",
    planner: [
      "La Biblia en 1 año",
      "Planner en Notion con un plan diario de lectura en 365 días y seguimiento (en portugués).",
    ],
    get: "Obtener el planner",
    teaGv: ["Simposio TEA-GV", "Identidad y presentación (en portugués)"],
  },
};

export const notFoundText = {
  title: "Página não encontrada",
  heading: "Essa página saiu do grid.",
  text: "O endereço mudou ou nunca existiu. This page does not exist. Esta página no existe.",
  home: "Ir para o início",
  work: "Ver trabalhos",
} as const;
