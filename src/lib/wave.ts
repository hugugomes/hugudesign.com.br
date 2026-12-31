/**
 * Curva da faixa "O que eu faço" (home): uma senoide que atravessa a largura
 * da tela, com a mesma forma em qualquer tamanho.
 */
export function waveY(x: number, width: number, height: number): number {
  const mid = height * 0.58;
  const amp = height * 0.21;
  return mid - amp * Math.sin((x / width) * Math.PI * 2 * 0.9 + 0.6);
}

/** Caminho SVG da curva, com `steps` segmentos e deslocamento vertical opcional. */
export function wavePath(width: number, height: number, dy = 0, steps = 48): string {
  const w = Math.max(width, 1);
  const points: string[] = [];
  for (let k = 0; k <= steps; k++) {
    const x = (w * k) / steps;
    points.push(`${k === 0 ? "M" : "L"}${x.toFixed(1)} ${(waveY(x, w, height) + dy).toFixed(1)}`);
  }
  return points.join(" ");
}
