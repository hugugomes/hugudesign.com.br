import { describe, expect, it } from "vitest";
import { wavePath, waveY } from "./wave";

describe("waveY", () => {
  it("oscila em torno de 58% da altura, com amplitude de 21%", () => {
    const ys = Array.from({ length: 200 }, (_, i) => waveY((i / 199) * 1000, 1000, 220));
    expect(Math.max(...ys)).toBeLessThanOrEqual(220 * 0.58 + 220 * 0.21 + 1e-9);
    expect(Math.min(...ys)).toBeGreaterThanOrEqual(220 * 0.58 - 220 * 0.21 - 1e-9);
    expect(Math.max(...ys) - Math.min(...ys)).toBeGreaterThan(80);
  });

  it("tem a mesma forma em qualquer largura", () => {
    expect(waveY(360, 1440, 220)).toBeCloseTo(waveY(90, 360, 220));
  });

  it("começa em mid - amp * sin(0.6)", () => {
    expect(waveY(0, 1440, 200)).toBeCloseTo(116 - 42 * Math.sin(0.6));
  });
});

describe("wavePath", () => {
  it("começa com M, tem steps + 1 pontos e termina na largura", () => {
    const d = wavePath(1440, 220, 0, 4);
    const parts = d.split(" L");
    expect(d.startsWith("M0.0 ")).toBe(true);
    expect(parts).toHaveLength(5);
    expect(parts.at(-1)?.startsWith("1440.0 ")).toBe(true);
  });

  it("aplica o deslocamento vertical", () => {
    const a = wavePath(800, 220, 0, 2).split(" ")[1];
    const b = wavePath(800, 220, 6, 2).split(" ")[1];
    expect(Number(b) - Number(a)).toBeCloseTo(6);
  });

  it("não quebra com largura zero", () => {
    expect(wavePath(0, 220)).toContain("M0.0");
  });
});
