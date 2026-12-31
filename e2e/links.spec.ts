import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { settle } from "./settle";

const PAGES = [
  { path: "/links/", lang: "pt-BR", cta: "Pedir orçamento" },
  { path: "/en/links/", lang: "en", cta: "Ask for a quote" },
  { path: "/es/links/", lang: "es", cta: "Pedir presupuesto" },
];

for (const p of PAGES) {
  test.describe(`links ${p.path}`, () => {
    test("abre no idioma certo com o botão de orçamento", async ({ page }) => {
      await page.goto(p.path);
      await expect(page.locator("html")).toHaveAttribute("lang", p.lang);
      await expect(page.getByRole("heading", { level: 1 })).toContainText("Hugu Gomes");
      const cta = page.getByRole("link", { name: new RegExp(p.cta) });
      await expect(cta).toHaveAttribute("href", /wa\.me\/5511980737232/);
      await expect(page.locator("a.email")).toHaveAttribute(
        "href",
        "mailto:contato@hugudesign.com.br",
      );
    });

    test("sem violações de acessibilidade (axe)", async ({ page }) => {
      await page.goto(p.path);
      await settle(page);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
      expect(results.violations).toEqual([]);
    });
  });
}

test("seletor de idioma leva para a mesma página", async ({ page }) => {
  await page.goto("/links/");
  await page.getByRole("link", { name: "EN", exact: true }).click();
  await expect(page).toHaveURL(/\/en\/links\/$/);
  await expect(page.getByRole("link", { name: "PT", exact: true })).toBeVisible();
});

test("hreflang aponta para os três idiomas", async ({ page }) => {
  await page.goto("/links/");
  const hrefs = await page
    .locator('link[rel="alternate"][hreflang]')
    .evaluateAll((els) => els.map((e) => e.getAttribute("hreflang")));
  expect(hrefs).toEqual(expect.arrayContaining(["pt-BR", "en", "es", "x-default"]));
});

test("as imagens saem do skeleton depois de carregar", async ({ page }) => {
  await page.goto("/links/");
  const boxes = page.locator("[data-skeleton]");
  await expect(boxes).not.toHaveCount(0);
  for (const box of await boxes.all()) {
    await box.scrollIntoViewIfNeeded();
    await expect(box).toHaveClass(/is-loaded/);
  }
});

test("links internos e imagens respondem sem erro", async ({ page, request }) => {
  await page.goto("/links/");
  const urls = await page
    .locator('a[href^="/"], img[src^="/"]')
    .evaluateAll((els) => els.map((el) => el.getAttribute("href") ?? el.getAttribute("src") ?? ""));
  for (const u of new Set(urls)) {
    const res = await request.get(u);
    expect(res.status(), u).toBeLessThan(400);
  }
});

test("orçamento aparece sem rolar no celular", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 664 });
  await page.goto("/links/");
  await expect(page.getByRole("link", { name: /Pedir orçamento/ })).toBeInViewport({ ratio: 1 });
});

test("salvar contato baixa um vCard com telefone e e-mail", async ({ page, request }) => {
  await page.goto("/links/");
  const link = page.getByRole("link", { name: "Salvar contato" });
  const card = await (await request.get((await link.getAttribute("href")) ?? "")).text();
  expect(card).toContain("TEL;TYPE=CELL,VOICE:+5511980737232");
  expect(card).toContain("contato@hugudesign.com.br");
});

test("copiar e-mail avisa que copiou", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: { writeText: async () => {} } });
  });
  await page.goto("/links/");
  await page.getByRole("button", { name: "Copiar e-mail" }).click();
  await expect(page.getByRole("button", { name: "E-mail copiado" })).toBeVisible();
});

test("a página de links não aponta para o currículo", async ({ page }) => {
  for (const path of ["/links/", "/en/links/", "/es/links/"]) {
    await page.goto(path);
    await expect(page.locator('a[href*="/cv"]')).toHaveCount(0);
  }
});
