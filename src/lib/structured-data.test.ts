import { describe, expect, it } from "vitest";
import { personJsonLd } from "./structured-data";

describe("personJsonLd", () => {
  const graph = personJsonLd("en", "desc")["@graph"] as Record<string, unknown>[];

  it("traz a pessoa e o serviço, ligados pelo @id", () => {
    expect(graph.map((n) => n["@type"])).toEqual(["Person", "ProfessionalService"]);
    expect(graph[1]?.founder).toEqual({ "@id": graph[0]?.["@id"] });
  });

  it("usa o telefone do link do WhatsApp e a imagem do idioma", () => {
    expect(graph[1]?.telephone).toBe("+5511980737232");
    expect(graph[0]?.image).toBe("https://hugudesign.com.br/og/en.jpg");
    expect(graph[1]?.description).toBe("desc");
  });

  it("lista os três idiomas", () => {
    expect(graph[0]?.knowsLanguage).toEqual(["pt-BR", "en", "es"]);
  });
});
