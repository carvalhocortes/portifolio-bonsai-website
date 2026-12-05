/**
 * Índice dos textos de diagrama deste idioma. Não edite: ele junta sozinho todo arquivo
 * <key-da-lição>.ts desta pasta. Ver src/i18n/diagrams.ts.
 */
import { globDiagrams } from '../../../diagrams';
import type { DiagramTexts } from '../../../types';

export default globDiagrams(() =>
  import.meta.glob<DiagramTexts>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' }),
);
