// @ts-check
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://hugudesign.com.br",
  integrations: [
    sitemap({
      // O currículo só abre por link direto (fora do Google).
      filter: (page) => !page.endsWith("/cv/"),
      i18n: { defaultLocale: "pt", locales: { pt: "pt-BR", en: "en", es: "es" } },
    }),
  ],
  trailingSlash: "ignore",
  build: {
    format: "directory",
  },
});
