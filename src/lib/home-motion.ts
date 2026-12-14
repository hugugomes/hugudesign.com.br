/** Cálculos puros das interações da home (testados sem navegador). */

const BASE_WGHT = 560;
const BASE_WDTH = 85;

/**
 * Peso e largura de uma letra do título "Cada marca pede a sua forma." conforme a
 * distância até a letra sob o cursor: até 4 letras de raio, mais forte no centro.
 */
export function proximityWeights(
  center: number | null,
  index: number,
): { wght: number; wdth: number; active: boolean } {
  if (center === null) return { wght: BASE_WGHT, wdth: BASE_WDTH, active: false };
  const d = Math.abs(center - index);
  if (d >= 5) return { wght: BASE_WGHT, wdth: BASE_WDTH, active: false };
  return { wght: 900 - d * 70, wdth: 100 - d * 3, active: d === 0 };
}

/** Lâmina visível num trilho com rolagem horizontal (0 até total - 1). */
export function railIndex(
  scrollLeft: number,
  slideWidth: number,
  gap: number,
  total: number,
): number {
  const step = Math.max(slideWidth + gap, 1);
  const i = Math.round(Math.max(scrollLeft, 0) / step);
  return Math.min(i, Math.max(total - 1, 0));
}
