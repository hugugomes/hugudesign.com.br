import type { Lang } from "./ui";

interface CvCopy {
  title: string;
  description: string;
  download: string;
  role: string;
  place: string;
  langs: string;
  photoAlt: string;
  hSummary: string;
  hExp: string;
  hEdu: string;
  hTools: string;
  summary: string;
  /** [onde, quando, cargo, descrição] */
  exp: [string, string, string, string][];
  /** [o quê, onde e quando] */
  edu: [string, string][];
}

export const CV_TOOLS = [
  "Photoshop",
  "Illustrator",
  "Figma",
  "After Effects",
  "Premiere",
  "WordPress",
  "Elementor",
  "Notion",
];

export const cvText: Record<Lang, CvCopy> = {
  pt: {
    title: "Currículo",
    description:
      "Currículo de Hugu Gomes, designer gráfico especializado em identidade visual e branding, em atividade desde 2019.",
    download: "Baixar PDF",
    role: "Designer gráfico · Identidade visual e branding",
    place: "Guarulhos, SP · atualmente em Foz do Iguaçu, PR",
    langs: "Português, inglês e espanhol",
    photoAlt: "Retrato de Hugu Gomes",
    hSummary: "Resumo",
    hExp: "Experiência",
    hEdu: "Formação",
    hTools: "Ferramentas",
    summary:
      "Designer gráfico desde 2019, especializado em identidade visual e branding. Hoje atuo presencialmente no Grupo Empresarial Castro, em Foz do Iguaçu, na comunicação de congressos médicos e científicos, e sigo atendendo projetos de marca como freelancer.",
    exp: [
      [
        "Grupo Empresarial Castro",
        "mar 2026 – atual",
        "Designer gráfico · presencial em Foz do Iguaçu",
        "Comunicação visual de congressos como Espectro, CMAC, CINA, SPIA e INA: carrosséis, peças de divulgação, impressos, apresentações e materiais de evento.",
      ],
      [
        "Catholicum Studio",
        "2026 · 2 meses",
        "Designer de identidade visual (parceria)",
        "Brasões, identidades e manuais de marca para escolas, paróquias e santuários.",
      ],
      [
        "Freelancer · Hugu Design",
        "2019 – atual",
        "Designer de marcas",
        "Identidade visual, branding, embalagens, social media e lançamentos para clientes no Brasil.",
      ],
      [
        "5TART Social",
        "fev 2022 – out 2022",
        "Designer gráfico (júnior → pleno)",
        "Direção visual de campanhas e conteúdo para redes sociais.",
      ],
      [
        "Paróquias Sagrado Coração de Jesus e São Roque",
        "2017 – 2026",
        "Voluntário · Pascom",
        "Peças gráficas, cobertura fotográfica e transmissões ao vivo.",
      ],
    ],
    edu: [
      ["Tecnologia em Design Gráfico", "Universidade Anhembi Morumbi · 2025"],
      ["Pós-produção audiovisual", "Brainstorm Academy · 2021"],
      ["Design gráfico, ilustração e arte digital", "Escola SAGA · curso interrompido"],
      ["Empreendedorismo", "INAE · 2018"],
    ],
  },
  en: {
    title: "Résumé",
    description:
      "Résumé of Hugu Gomes, a graphic designer specialized in visual identity and branding, working since 2019.",
    download: "Download PDF",
    role: "Graphic designer · Visual identity and branding",
    place: "São Paulo, Brazil · currently in Foz do Iguaçu",
    langs: "Portuguese, English and Spanish",
    photoAlt: "Portrait of Hugu Gomes",
    hSummary: "Summary",
    hExp: "Experience",
    hEdu: "Education",
    hTools: "Tools",
    summary:
      "Graphic designer since 2019, specialized in visual identity and branding. I currently work on site at Grupo Empresarial Castro in Foz do Iguaçu, Brazil, on communication for medical and scientific congresses, and keep taking on brand projects as a freelancer.",
    exp: [
      [
        "Grupo Empresarial Castro",
        "Mar 2026 – present",
        "Graphic designer · on site in Foz do Iguaçu",
        "Visual communication for congresses such as Espectro, CMAC, CINA, SPIA and INA: carousels, promotional pieces, print, presentations and event materials.",
      ],
      [
        "Catholicum Studio",
        "2026 · 2 months",
        "Visual identity designer (partnership)",
        "Coats of arms, identities and brand guidelines for schools, parishes and shrines.",
      ],
      [
        "Freelance · Hugu Design",
        "2019 – present",
        "Brand designer",
        "Visual identity, branding, packaging, social media and launches for clients in Brazil.",
      ],
      [
        "5TART Social",
        "Feb 2022 – Oct 2022",
        "Graphic designer (junior → mid-level)",
        "Visual direction of campaigns and social media content.",
      ],
      [
        "Sacred Heart and St. Roch Parishes",
        "2017 – 2026",
        "Volunteer · Communications",
        "Graphic pieces, photo coverage and live streams.",
      ],
    ],
    edu: [
      ["Associate degree in Graphic Design", "Anhembi Morumbi University · 2025"],
      ["Audiovisual post-production", "Brainstorm Academy · 2021"],
      ["Graphic design, illustration and digital art", "SAGA School · not completed"],
      ["Entrepreneurship", "INAE · 2018"],
    ],
  },
  es: {
    title: "Currículum",
    description:
      "Currículum de Hugu Gomes, diseñador gráfico especializado en identidad visual y branding, en actividad desde 2019.",
    download: "Descargar PDF",
    role: "Diseñador gráfico · Identidad visual y branding",
    place: "São Paulo, Brasil · actualmente en Foz do Iguaçu",
    langs: "Portugués, inglés y español",
    photoAlt: "Retrato de Hugu Gomes",
    hSummary: "Resumen",
    hExp: "Experiencia",
    hEdu: "Formación",
    hTools: "Herramientas",
    summary:
      "Diseñador gráfico desde 2019, especializado en identidad visual y branding. Hoy trabajo de forma presencial en el Grupo Empresarial Castro, en Foz do Iguaçu, en la comunicación de congresos médicos y científicos, y sigo atendiendo proyectos de marca como freelancer.",
    exp: [
      [
        "Grupo Empresarial Castro",
        "mar 2026 – actual",
        "Diseñador gráfico · presencial en Foz do Iguaçu",
        "Comunicación visual de congresos como Espectro, CMAC, CINA, SPIA e INA: carruseles, piezas de difusión, impresos, presentaciones y materiales de evento.",
      ],
      [
        "Catholicum Studio",
        "2026 · 2 meses",
        "Diseñador de identidad visual (colaboración)",
        "Escudos, identidades y manuales de marca para colegios, parroquias y santuarios.",
      ],
      [
        "Freelance · Hugu Design",
        "2019 – actual",
        "Diseñador de marcas",
        "Identidad visual, branding, packaging, redes sociales y lanzamientos para clientes en Brasil.",
      ],
      [
        "5TART Social",
        "feb 2022 – oct 2022",
        "Diseñador gráfico (junior → semi senior)",
        "Dirección visual de campañas y contenido para redes.",
      ],
      [
        "Parroquias Sagrado Corazón y San Roque",
        "2017 – 2026",
        "Voluntario · Comunicación",
        "Piezas gráficas, cobertura fotográfica y transmisiones en vivo.",
      ],
    ],
    edu: [
      ["Tecnólogo en Diseño Gráfico", "Universidad Anhembi Morumbi · 2025"],
      ["Posproducción audiovisual", "Brainstorm Academy · 2021"],
      ["Diseño gráfico, ilustración y arte digital", "Escuela SAGA · no concluido"],
      ["Emprendimiento", "INAE · 2018"],
    ],
  },
};
