/**
 * Carga dos YAML de src/data com validação por esquema (zod). Um arquivo fora do esquema quebra o
 * build e os testes com uma mensagem que diz o arquivo, o caminho do campo e o problema, por
 * exemplo: `src/data/web-photos.yaml › azalea.0.licenseUrl: precisa ser uma URL https://`.
 *
 * Os esquemas são estritos: campo desconhecido também é erro, para pegar erro de digitação e texto
 * traduzido que voltou para o YAML (ADR 0014). Campo novo entra no esquema do arquivo em src/lib/.
 */
import { parse } from 'yaml';
import { z } from 'astro/zod';

export { z };

/** Formata os problemas de uma validação, um por linha, com o caminho do campo. */
export function formatIssues(file: string, error: z.ZodError): string {
  const lines = error.issues.map((issue) => {
    const path = issue.path.map(String).join('.');
    return `  - ${path ? `${path}: ` : ''}${issue.message}`;
  });
  return `src/data/${file} não passou na validação:\n${lines.join('\n')}`;
}

/** Lê o YAML (`raw`) e confere contra o esquema; lança erro dizendo arquivo e campo. */
export function loadData<S extends z.ZodType>(file: string, raw: string, schema: S): z.output<S> {
  const result = schema.safeParse(parse(raw) ?? undefined);
  if (!result.success) throw new Error(formatIssues(file, result.error));
  return result.data;
}

/** Link externo: só `https:` (nada de `http:`, `javascript:` ou `data:`). */
export const httpsUrl = z.url({ protocol: /^https$/, error: 'precisa ser uma URL https://' });

/** Página impressa: número ou intervalo em texto ("121-122"). */
export const pageRef = z.union([z.number().int().positive(), z.string().trim().min(1)]);

/** Uma referência a uma obra de src/data/sources.yaml, com página opcional. */
export const sourceRefSchema = z.strictObject({
  source: z.string().trim().min(1),
  page: pageRef.optional(),
});
export type SourceRef = z.infer<typeof sourceRefSchema>;

/** Texto obrigatório, sem ficar só em espaços. */
export const text = z.string().trim().min(1);
