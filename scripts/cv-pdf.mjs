/**
 * Gera public/cv/hugu-gomes-cv-<idioma>.pdf a partir da página /cv.
 * Uso: npm run build && npm run cv:pdf (rode de novo sempre que o currículo mudar).
 */
import { chromium } from "@playwright/test";
import { preview } from "astro";

const server = await preview({ server: { port: 4399 }, logLevel: "error" });
const browser = await chromium.launch();
for (const [lang, path] of [
  ["pt", "/cv/"],
  ["en", "/en/cv/"],
  ["es", "/es/cv/"],
]) {
  const page = await browser.newPage();
  await page.goto(`http://localhost:4399${path}`, { waitUntil: "networkidle" });
  await page.pdf({
    path: `public/cv/hugu-gomes-cv-${lang}.pdf`,
    preferCSSPageSize: true,
    printBackground: true,
  });
  await page.close();
}
await browser.close();
await server.stop();
