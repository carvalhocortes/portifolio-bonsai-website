import { defineMdastPlugin } from 'satteri';

/**
 * Plugin do Markdown (Sätteri, o processador do Astro): o espaço antes de cada <Ref /> vira espaço fino
 * inseparável (U+202F). O texto corrido é justificado, e o espaço comum antes da chamada esticava,
 * abrindo um vão em "clima   [1]"; o espaço fino não estica e não deixa a chamada cair sozinha na linha de baixo.
 */
export const NARROW_NBSP = ' ';

export const citeSpace = defineMdastPlugin({
  name: 'cite-space',
  mdxJsxTextElement(node, ctx) {
    if (node.name !== 'Ref') return;
    const before = ctx.parent(node)?.children[(ctx.indexOf(node) ?? 0) - 1];
    if (before?.type === 'text' && /\s$/.test(before.value))
      ctx.setField(before, 'value', before.value.replace(/\s+$/, NARROW_NBSP));
  },
});
