import { LINKS } from "../config/links";
import { HTML_LANG, LANGS, type Lang } from "../i18n/ui";

const SITE = "https://hugudesign.com.br/";

/** Pessoa + serviço profissional (schema.org) para a home. */
export function personJsonLd(lang: Lang, description: string): Record<string, unknown> {
  const person = {
    "@type": "Person",
    "@id": `${SITE}#hugu`,
    name: "Hugu Gomes",
    url: SITE,
    image: `${SITE}og/${lang}.jpg`,
    email: `mailto:${LINKS.email}`,
    sameAs: [LINKS.instagram, LINKS.behance, LINKS.linkedin, LINKS.youtube, LINKS.github],
    knowsLanguage: LANGS.map((l) => HTML_LANG[l]),
  };
  const service = {
    "@type": "ProfessionalService",
    "@id": `${SITE}#servico`,
    name: "Hugu Design",
    url: SITE,
    description,
    image: `${SITE}og/${lang}.jpg`,
    email: LINKS.email,
    telephone: `+${LINKS.whatsapp.replace(/\D/g, "")}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Guarulhos",
      addressRegion: "SP",
      addressCountry: "BR",
    },
    founder: { "@id": `${SITE}#hugu` },
  };
  return { "@context": "https://schema.org", "@graph": [person, service] };
}
