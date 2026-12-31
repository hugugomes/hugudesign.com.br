import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { settle } from "./settle";

const SLUGS = [
  "mapa-espectro",
  "sala-de-descompressao",
  "benfeitores",
  "gru-convention",
  "sitio-vai-e-volta",
  "colegio-sao-goncalo",
  "brasao-sacerdotal",
];

for (const slug of SLUGS) {
  test(`projeto ${slug}: abre nos três idiomas e sem violações (axe)`, async ({ page }) => {
    for (const prefix of ["/en", "/es", ""]) {
      const res = await page.goto(`${prefix}/projetos/${slug}/`);
      expect(res?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    }
    await settle(page);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    expect(results.violations).toEqual([]);
  });
}

test("cases do Catholicum mostram o crédito", async ({ page }) => {
  for (const slug of ["colegio-sao-goncalo", "brasao-sacerdotal"]) {
    await page.goto(`/projetos/${slug}/`);
    await expect(page.locator("dd", { hasText: "Catholicum Studio" })).toBeVisible();
  }
  await page.goto("/");
  await expect(page.getByText("Crédito: Catholicum Studio")).toBeAttached();
});

test("próximo projeto percorre todos os cases e volta ao primeiro", async ({ page }) => {
  await page.goto(`/projetos/${SLUGS[0]}/`);
  for (const slug of [...SLUGS.slice(1), SLUGS[0]]) {
    await page.locator("a.next").click();
    await expect(page).toHaveURL(new RegExp(`/projetos/${slug}/$`));
  }
});
