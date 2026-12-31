import { describe, expect, it } from "vitest";
import { proximityWeights, railIndex } from "./home-motion";

describe("proximityWeights", () => {
  it("sem cursor, todas as letras ficam no peso base", () => {
    expect(proximityWeights(null, 3)).toEqual({ wght: 560, wdth: 85, active: false });
  });

  it("a letra sob o cursor fica no máximo e ganha destaque", () => {
    expect(proximityWeights(7, 7)).toEqual({ wght: 900, wdth: 100, active: true });
  });

  it("vizinhas perdem peso aos poucos, dos dois lados", () => {
    expect(proximityWeights(7, 8)).toEqual({ wght: 830, wdth: 97, active: false });
    expect(proximityWeights(7, 6)).toEqual({ wght: 830, wdth: 97, active: false });
    expect(proximityWeights(7, 3)).toEqual({ wght: 620, wdth: 88, active: false });
  });

  it("a partir de 5 letras de distância volta ao base", () => {
    expect(proximityWeights(7, 12)).toEqual({ wght: 560, wdth: 85, active: false });
    expect(proximityWeights(7, 2)).toEqual({ wght: 560, wdth: 85, active: false });
  });
});

describe("railIndex", () => {
  it("começa na primeira lâmina", () => {
    expect(railIndex(0, 340, 16, 6)).toBe(0);
  });

  it("arredonda para a lâmina mais próxima", () => {
    expect(railIndex(356, 340, 16, 6)).toBe(1);
    expect(railIndex(170, 340, 16, 6)).toBe(0);
    expect(railIndex(190, 340, 16, 6)).toBe(1);
  });

  it("nunca passa da última lâmina nem fica negativo", () => {
    expect(railIndex(99999, 340, 16, 6)).toBe(5);
    expect(railIndex(-50, 340, 16, 6)).toBe(0);
    expect(railIndex(100, 340, 16, 0)).toBe(0);
  });

  it("não divide por zero com largura zero", () => {
    expect(railIndex(10, 0, 0, 3)).toBe(2);
  });
});
