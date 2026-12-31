import { describe, expect, it } from "vitest";
import { lancet, pane, petal, polar, quatrefoil, SECTORS, sector, star } from "./rosacea";

describe("rosácea", () => {
  it("0° aponta para cima e gira no sentido horário", () => {
    expect(polar(100, 0)).toEqual([0, -100]);
    expect(polar(100, 90)).toEqual([100, 0]);
    expect(polar(100, 180)).toEqual([0, 100]);
  });

  it("os 12 setores fecham a volta", () => {
    expect(SECTORS).toBe(12);
    expect(sector(SECTORS)).toBe(360);
  });

  it("a estrela passa pelos 12 pontos antes de fechar", () => {
    const points = star(100).slice(1, -1).split("L");
    expect(new Set(points).size).toBe(12);
  });

  it("vidros, arcos e pétalas são caminhos fechados e sem NaN", () => {
    for (const d of [pane(10, 20, 0, 30), lancet(100, 180, 210, 30, 11), petal(40, 98, 60, 14)]) {
      expect(d).toMatch(/^M.*Z$/);
      expect(d).not.toContain("NaN");
    }
  });

  it("o quadrifólio fica em volta do centro do círculo", () => {
    const lobes = quatrefoil(240, 15, 14);
    const [cx, cy] = polar(240, 15);
    const sum = lobes.reduce(([x, y], [a, b]) => [x + a, y + b] as [number, number], [0, 0]);
    expect(sum[0] / 4).toBeCloseTo(cx, 1);
    expect(sum[1] / 4).toBeCloseTo(cy, 1);
  });
});
