import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { settle } from "./settle";

test.describe("home", () => {
  test("abre com título, nome e idioma", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Hugu Gomes/);
    await expect(page.getByRole("heading", { level: 1, name: "Hugu Gomes" })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  });

  test("aplica o tema antes da primeira pintura", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", /^(light|dark)$/);
  });

  test("tem URL canônica absoluta", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://hugudesign.com.br/",
    );
  });

  test("sem violações de acessibilidade (axe)", async ({ page }) => {
    await page.goto("/");
    await settle(page);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    expect(results.violations).toEqual([]);
  });

  test("não tem links quebrados internos", async ({ page, request }) => {
    await page.goto("/");
    const hrefs = await page
      .locator('a[href^="/"], link[rel="icon"][href^="/"]')
      .evaluateAll((els) => els.map((el) => el.getAttribute("href") ?? ""));
    for (const href of new Set(hrefs)) {
      const res = await request.get(href);
      expect(res.status(), href).toBeLessThan(400);
    }
  });

  test("seletor de idioma leva para a home em EN e ES", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "EN", exact: true }).click();
    await expect(page).toHaveURL(/\/en\/$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await page.getByRole("link", { name: "ES", exact: true }).click();
    await expect(page).toHaveURL(/\/es\/$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
  });

  test("hreflang aponta para os três idiomas", async ({ page }) => {
    await page.goto("/en/");
    const hrefs = await page
      .locator('link[rel="alternate"][hreflang]')
      .evaluateAll((els) => els.map((e) => e.getAttribute("hreflang")));
    expect(hrefs).toEqual(expect.arrayContaining(["pt-BR", "en", "es", "x-default"]));
  });

  test("mostra os números confirmados do Congresso Espectro", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText("Mais de 20 mil pessoas alcançadas")).toBeAttached();
    await expect(page.getByText("96% de avaliação média nas 31 palestras")).toBeAttached();
    await expect(page.getByRole("heading", { name: "Cada marca pede a sua forma." })).toBeVisible();
  });

  test("capa de carrossel abre o trilho e Esc fecha", async ({ page }) => {
    await page.goto("/");
    const cover = page.locator("[data-rail-open]").first();
    const panel = page.locator("#rail-sobral");
    await expect(panel).toBeHidden();
    await cover.click();
    await expect(cover).toHaveAttribute("aria-expanded", "true");
    await expect(panel).toBeVisible();
    await expect(panel.locator("[data-rail-count]")).toHaveText("01 / 06");
    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await expect(cover).toHaveAttribute("aria-expanded", "false");
    await expect(cover).toBeFocused();
  });

  test("evento e palestra abrem as peças, uma sequência por vez", async ({ page }) => {
    await page.goto("/");
    const event = page.getByRole("button", { name: /Congresso Gaúcho.*Junho/ });
    await event.click();
    await expect(page.locator("#evento-gaucho")).toBeVisible();
    const talk = page.getByRole("button", { name: /Dra. Tamiris Mariano/ });
    await talk.click();
    await expect(page.locator("#palestra-tamiris")).toBeVisible();
    await expect(page.locator("#evento-gaucho")).toBeHidden();
    await expect(event).toHaveAttribute("aria-expanded", "false");
  });

  test("todas as capas abrem um painel que existe", async ({ page }) => {
    await page.goto("/");
    const missing = await page
      .locator("[data-rail-open]")
      .evaluateAll((els) =>
        els
          .map((el) => el.getAttribute("aria-controls") ?? "")
          .filter((id) => !document.getElementById(id)),
      );
    expect(missing).toEqual([]);
  });

  test("estático abre no lightbox", async ({ page }) => {
    await page.goto("/");
    await page.locator(".bento [data-full]").first().click();
    await expect(page.locator("dialog.lb")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("dialog.lb")).toBeHidden();
  });

  test("faixa e parede em movimento têm botão de pausa", async ({ page }, info) => {
    test.skip(info.project.name === "reduced-motion", "sem movimento, sem botão");
    await page.goto("/");
    for (const sel of ["[data-strip-toggle]", "[data-drift-toggle]"]) {
      const btn = page.locator(sel);
      await btn.scrollIntoViewIfNeeded();
      await btn.click();
      await expect(btn).toHaveAttribute("aria-pressed", "true");
    }
    await expect(page.locator("[data-drift]")).toHaveClass(/is-paused/);
  });

  test("processo: a rosácea começa apagada e termina acesa", async ({ page }, info) => {
    await page.goto("/");
    const rose = page.getByRole("img", { name: /Rosácea que se constrói/ });
    const glass = page.locator("[data-process] .sec-glass").last();
    const opacity = () => glass.evaluate((el) => Number(getComputedStyle(el).opacity));
    await rose.scrollIntoViewIfNeeded();
    const pinned = await page.evaluate(() => CSS.supports("animation-timeline: view()"));
    if (info.project.name === "reduced-motion" || !pinned) {
      expect(await opacity()).toBe(1);
      return;
    }
    const at = (part: number) =>
      page.locator("[data-process]").evaluate((el, p) => {
        const top = el.getBoundingClientRect().top + scrollY;
        scrollTo({
          top: top + (el.getBoundingClientRect().height - innerHeight) * p,
          behavior: "instant",
        });
      }, part);
    await at(0.2);
    await expect.poll(opacity).toBe(0);
    await at(0.76);
    await expect.poll(opacity).toBe(1);
    await expect(page.getByText("O que começa na escuta termina em luz.")).toBeVisible();
  });

  test("com reduced-motion nada fica em loop", async ({ page }, info) => {
    test.skip(info.project.name !== "reduced-motion", "só no projeto reduced-motion");
    await page.goto("/");
    const loops = await page.evaluate(
      () =>
        document
          .getAnimations()
          .filter((a) => a.effect?.getComputedTiming().iterations === Number.POSITIVE_INFINITY)
          .length,
    );
    expect(loops).toBe(0);
  });

  test("botão de tema alterna e lembra a escolha", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    const before = await html.getAttribute("data-theme");
    const after = before === "dark" ? "light" : "dark";
    await page.locator("[data-theme-toggle]").click();
    await expect(html).toHaveAttribute("data-theme", after);
    await page.reload();
    await expect(html).toHaveAttribute("data-theme", after);
  });
});

for (const path of ["/en/", "/es/"]) {
  test(`sem violações de acessibilidade em ${path} (axe)`, async ({ page }) => {
    await page.goto(path);
    await settle(page);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    expect(results.violations).toEqual([]);
  });
}
