import type { ImageMetadata } from "astro";
import { teaImage } from "../teaGvImages";

/** Imagens da home (src/assets/home/<id>.{webp,jpg,png}), resolvidas no build. */
const files = import.meta.glob<{ default: ImageMetadata }>("../../assets/home/*.{webp,jpg,png}", {
  eager: true,
});

const byId = new Map(
  Object.entries(files).map(([path, mod]) => [path.replace(/^.*\/|\.\w+$/g, ""), mod.default]),
);

/** Busca pelo id do canvas; "tea-gv/<nome>" usa as imagens do case TEA-GV. */
export function homeImage(id: string): ImageMetadata {
  if (id.startsWith("tea-gv/")) return teaImage(id.slice("tea-gv/".length));
  const image = byId.get(id);
  if (!image) throw new Error(`Imagem da home não encontrada: ${id}`);
  return image;
}
