import type { Lang } from "./ui";

/** Textos fixos das páginas de projeto (o conteúdo de cada case fica em projetos/*.yaml). */
export const projectText: Record<
  Lang,
  { back: string; next: string; start: string; ctaTitle: string; message: string }
> = {
  pt: {
    back: "Todos os trabalhos",
    next: "Próximo projeto",
    start: "Conversar no WhatsApp",
    ctaTitle: "Tem um projeto parecido?",
    message: "Oi, Hugu! Vi o projeto {p} no seu site e queria conversar sobre um trabalho.",
  },
  en: {
    back: "All work",
    next: "Next project",
    start: "Chat on WhatsApp",
    ctaTitle: "Have a similar project?",
    message:
      "Hi Hugu! I saw the {p} project on your website and would like to talk about some work.",
  },
  es: {
    back: "Todos los trabajos",
    next: "Siguiente proyecto",
    start: "Hablar por WhatsApp",
    ctaTitle: "¿Tienes un proyecto parecido?",
    message: "¡Hola, Hugu! Vi el proyecto {p} en tu sitio y quería conversar sobre un trabajo.",
  },
};
