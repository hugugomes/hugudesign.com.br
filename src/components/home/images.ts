import type { ImageMetadata } from "astro";
import { teaImage } from "../teaGvImages";

/** Imagens da home e dos cases, resolvidas no build. */
const files = import.meta.glob<{ default: ImageMetadata }>("../../assets/home/*.{webp,jpg,png}", {
  eager: true,
});
const projects = import.meta.glob<{ default: ImageMetadata }>("../../assets/projetos/*.webp", {
  eager: true,
});

const byId = new Map(
  Object.entries(files).map(([path, mod]) => [path.replace(/^.*\/|\.\w+$/g, ""), mod.default]),
);

/** Busca pelo id do canvas; "tea-gv/<nome>" e "projetos/<nome>" usam as pastas dos cases. */
export function homeImage(id: string): ImageMetadata {
  if (id.startsWith("tea-gv/")) return teaImage(id.slice("tea-gv/".length));
  const image = id.startsWith("projetos/")
    ? projects[`../../assets/${id}.webp`]?.default
    : byId.get(id);
  if (!image) throw new Error(`Imagem da home não encontrada: ${id}`);
  return image;
}
