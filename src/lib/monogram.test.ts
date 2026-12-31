import { describe, expect, it } from "vitest";
import { COUNTER, DOOR, GUIDES, OUTLINE, VIEWBOX } from "./monogram";

describe("logo HG", () => {
  it("o centro do desenho cai no meio da barra do H (a tela entra por ali)", () => {
    const [x = 0, y = 0, w = 0, h = 0] = VIEWBOX.split(" ").map(Number);
    expect(x + w / 2).toBe(256);
    expect(y + h / 2).toBe((220 + 289) / 2);
  });

  it("contorno e vazado são formas fechadas e fazem parte da porta", () => {
    for (const d of [OUTLINE, COUNTER]) {
      expect(d).toMatch(/^M.*Z$/);
      expect(DOOR).toContain(d);
    }
  });

  it("a grade cobre as bordas do logo", () => {
    expect(GUIDES.x.at(0)).toBe(0);
    expect(GUIDES.x.at(-1)).toBe(511);
    expect(GUIDES.y.at(0)).toBe(117);
    expect(GUIDES.y.at(-1)).toBe(392);
  });
});
