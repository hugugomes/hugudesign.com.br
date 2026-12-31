import { type CollectionEntry, getCollection } from "astro:content";
import { PROJECT_FLAGS } from "../config/flags";
import type { Lang } from "../i18n/ui";
import { localizedPath } from "../lib/i18n";

export type Project = CollectionEntry<"projetos">;

/** Cases liberados pelas flags, na ordem de navegação. */
export async function visibleProjects(): Promise<Project[]> {
  const all = await getCollection("projetos", ({ data }) => !data.flag || PROJECT_FLAGS[data.flag]);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export function projectHref(lang: Lang, project: Project): string {
  return localizedPath(lang, `projetos/${project.id}`);
}
