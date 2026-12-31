/**
 * Cases de /projetos/<nome>/ (issue #13). Um arquivo YAML por case em
 * src/i18n/projetos/, com os textos em PT/EN/ES: novo case = só um arquivo novo.
 */

import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const text = z.object({ pt: z.string(), en: z.string(), es: z.string() });

const projetos = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/i18n/projetos" }),
  schema: ({ image }) => {
    const picture = z.object({ src: image(), alt: text, caption: text.optional() });
    return z.object({
      /** Ordem na navegação "próximo projeto". */
      order: z.number(),
      /** Flag de src/config/flags.ts que precisa estar ligada para o case existir. */
      flag: z.enum(["castro", "catholicum"]).optional(),
      /** Cor de destaque da marca do cliente sobre o fundo escuro. */
      accent: z.string(),
      kicker: text,
      title: text,
      tagline: text,
      facts: z.array(z.object({ label: text, value: text })),
      hero: picture,
      blocks: z.array(
        z.discriminatedUnion("type", [
          z.object({ type: z.literal("text"), title: text, paras: z.array(text) }),
          z.object({ type: z.literal("images"), items: z.array(picture) }),
          z.object({ type: z.literal("palette"), title: text, colors: z.array(z.string()) }),
        ]),
      ),
    });
  },
});

export const collections = { projetos };
