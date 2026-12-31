// @ts-check
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://hugudesign.com.br",
  integrations: [
    sitemap({
      i18n: { defaultLocale: "pt", locales: { pt: "pt-BR", en: "en", es: "es" } },
    }),
  ],
  trailingSlash: "ignore",
  build: {
    format: "directory",
  },
});
