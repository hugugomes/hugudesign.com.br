import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { settle } from "./settle";

for (const [path, title] of [
  ["/cv/", /Currículo/],
  ["/en/cv/", /Résumé/],
  ["/es/cv/", /Currículum/],
] as const) {
  test(`currículo ${path}: título, PDF e sem violações (axe)`, async ({ page, request }) => {
    await page.goto(path);
    await expect(page).toHaveTitle(title);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    const pdf = page.locator('a[href$=".pdf"]');
    const res = await request.get((await pdf.getAttribute("href")) ?? "");
    expect(res.headers()["content-type"]).toContain("pdf");
    await settle(page);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    expect(results.violations).toEqual([]);
  });
}

test("endereço que não existe responde 404 com caminho de volta", async ({ page }) => {
  const res = await page.goto("/nao-existe/");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("link", { name: "Ir para o início" })).toHaveAttribute("href", "/");
});

test("páginas têm imagem de compartilhamento que existe", async ({ page, request }) => {
  for (const path of ["/", "/en/", "/links/", "/projetos/gru-convention/", "/projetos/tea-gv/"]) {
    await page.goto(path);
    const og = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(og).toMatch(/^https:\/\/hugudesign\.com\.br\//);
    const res = await request.get(new URL(og ?? "").pathname);
    expect(res.status(), path).toBe(200);
  }
});

test("home tem dados estruturados válidos e o sitemap lista os cases", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const raw = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(raw ?? "")["@graph"]).toHaveLength(2);
  const map = await (await request.get("/sitemap-0.xml")).text();
  expect(map).toContain("https://hugudesign.com.br/projetos/mapa-espectro/");
  expect(map).not.toContain("/404");
  expect(map).not.toContain("/cv/");
});

test("a home não aponta para o currículo", async ({ page }) => {
  for (const path of ["/", "/en/", "/es/"]) {
    await page.goto(path);
    await expect(page.locator('a[href*="/cv"]')).toHaveCount(0);
  }
});
