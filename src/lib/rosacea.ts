/**
 * Geometria da rosácea da seção Processo (issue #49). Centro em (0, 0), raio 292.
 * Tudo sai de 12 eixos, um a cada 30°, para o desenho fechar sozinho em cada etapa.
 */
export const SECTORS = 12;
const STEP = 360 / SECTORS;

type Point = readonly [number, number];

const round = (n: number) => Math.round(n * 100) / 100 || 0;
const fmt = ([x, y]: Point) => `${x} ${y}`;

/** Ponto a `r` do centro no ângulo `deg` (0° aponta para cima, sentido horário). */
export function polar(r: number, deg: number): Point {
  const a = ((deg - 90) * Math.PI) / 180;
  return [round(r * Math.cos(a)), round(r * Math.sin(a))];
}

/** Vidro entre dois raios e dois ângulos (faixa de um anel). */
export function pane(r0: number, r1: number, a0: number, a1: number): string {
  return `M${fmt(polar(r0, a0))}L${fmt(polar(r1, a0))}A${r1} ${r1} 0 0 1 ${fmt(polar(r1, a1))}L${fmt(polar(r0, a1))}A${r0} ${r0} 0 0 0 ${fmt(polar(r0, a0))}Z`;
}

/** Arco gótico: base entre `a0` e `a1` no raio `r0`, ombros em `r1` e ponta em `tip`. */
export function lancet(r0: number, r1: number, tip: number, mid: number, half: number): string {
  const l1 = polar(r1, mid - half);
  const r1p = polar(r1, mid + half);
  const top = polar(tip, mid);
  const cl = polar(tip - (tip - r1) * 0.28, mid - half * 0.82);
  const cr = polar(tip - (tip - r1) * 0.28, mid + half * 0.82);
  return `M${fmt(polar(r0, mid - half))}L${fmt(l1)}Q${fmt(cl)} ${fmt(top)}Q${fmt(cr)} ${fmt(r1p)}L${fmt(polar(r0, mid + half))}A${r0} ${r0} 0 0 0 ${fmt(polar(r0, mid - half))}Z`;
}

/** Pétala de duas curvas, de `r0` a `r1`. */
export function petal(r0: number, r1: number, mid: number, half: number): string {
  const a = polar(r0, mid);
  const b = polar(r1, mid);
  const m = r0 + (r1 - r0) * 0.55;
  return `M${fmt(a)}Q${fmt(polar(m, mid - half))} ${fmt(b)}Q${fmt(polar(m, mid + half))} ${fmt(a)}Z`;
}

/** Os quatro lóbulos do quadrifólio dentro de um círculo de raio `r`. */
export function quatrefoil(cr: number, deg: number, r: number): Point[] {
  const [cx, cy] = polar(cr, deg);
  return [0, 90, 180, 270].map((k) => {
    const [x, y] = polar(r, deg + k);
    return [round(cx + x), round(cy + y)] as const;
  });
}

/** Estrela de 12 pontas da etapa "Ordenar": liga cada eixo ao quinto seguinte. */
export function star(r: number, skip = 5): string {
  const points = Array.from({ length: SECTORS }, (_, i) =>
    fmt(polar(r, ((i * skip) % SECTORS) * STEP)),
  );
  return `M${points.join("L")}Z`;
}

/** Ângulo central do setor `i`. */
export const sector = (i: number) => i * STEP;
