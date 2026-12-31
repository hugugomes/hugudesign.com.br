import type { Page } from "@playwright/test";

/**
 * Rola a página até o fim (assim as animações ligadas à rolagem chegam ao estado
 * final) e espera só as animações de tempo que terminam. Animações em loop e as
 * ligadas à rolagem nunca "terminam", então ficam de fora.
 */
export async function settle(page: Page) {
  await page.evaluate(async () => {
    const frame = () => new Promise((r) => requestAnimationFrame(r));
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      scrollTo(0, y);
      await frame();
    }
    scrollTo(0, document.body.scrollHeight);
    await frame();
    const finite = document
      .getAnimations()
      .filter(
        (a) =>
          a.timeline instanceof DocumentTimeline &&
          a.effect?.getComputedTiming().iterations !== Number.POSITIVE_INFINITY,
      );
    await Promise.all(finite.map((a) => a.finished.catch(() => undefined)));
  });
}
