/**
 * Geometria do logo HG (issue #51), redesenhada sobre o vetor do Figma
 * ("02 · Marca"): hastes retas, cantos de raio 66 e chanfros a 45°.
 * Unidades do arquivo original de 512 px. O centro é o meio da barra do H.
 */
export const VIEWBOX = "-64 -65.5 640 640";

/** Contorno externo, uma forma só. */
export const OUTLINE =
  "M0 183A66 66 0 0 1 66 117V220H174V117H240V220H250V183L316 117H445A66 66 0 0 1 511 183V186H345L317 220H445A66 66 0 0 1 511 286V325L445 392H316L250 325V289H240V326A66 66 0 0 1 174 392V289H66V392H0Z";

/** Vazado de dentro do G. */
export const COUNTER = "M317 289H445L412 323H347Z";

/** Linhas internas, o "circuito". */
export const CIRCUIT = [
  "M11.5 381V183A54.5 54.5 0 0 1 43 133.5",
  "M186 219V126.5H214",
  "M262.5 219V188L324 126.5H434",
  "M49 231.5H445A48 48 0 0 1 494 278",
  "M186 290V381",
  "M262.5 290V320L321 378",
  "M391 331.5H419L456 293",
] as const;

/** A grade de onde a forma sai: cada linha passa por uma borda real do logo. */
export const GUIDES = {
  x: [0, 66, 174, 240, 250, 316, 445, 511],
  y: [117, 183, 220, 289, 325, 392],
  /** Centros dos cantos arredondados (raio 66). */
  circles: [
    [66, 183],
    [445, 183],
    [445, 286],
    [174, 326],
  ],
  /** Prolongamento dos chanfros a 45°. */
  diagonals: ["M182 251L384 49", "M182 257L384 459", "M377 460L571 266"],
} as const;

/** Parede com o logo recortado: escalada, vira a porta que a tela atravessa. */
export const DOOR = `M-9000-9000H9500V9500H-9000Z${OUTLINE}${COUNTER}`;
