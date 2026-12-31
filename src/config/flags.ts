/**
 * Flags de conteúdo (AGENTS.md §7). Ficam desligadas até o cliente autorizar
 * por escrito a publicação do trabalho como case do portfólio.
 */

/** Case do Simpósio TEA-GV em /projetos/tea-gv/ (liberado: aprovado pela cliente em 21/11/2026, versão de portfólio com valores e contatos desfocados). */
export const SHOW_TEAGV = true;

/**
 * Flags usadas pelos arquivos de src/i18n/projetos/ (campo `flag`).
 * - castro: Congresso Espectro / Grupo Empresarial Castro (liberado pelo Hugu, que tem a autorização).
 * - catholicum: Catholicum Studio, sempre com o crédito "Catholicum Studio". Só Colégio São Gonçalo e
 *   Brasão Sacerdotal, com os desdobramentos N. Sra. das Neves, São Domingos de Gusmão e Pe. Nazareno.
 */
export const PROJECT_FLAGS = { castro: true, catholicum: true } as const;
