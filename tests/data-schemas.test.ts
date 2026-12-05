/**
 * Esquemas dos YAML de src/data (src/lib/*.ts). Importar os módulos já valida os arquivos reais:
 * um YAML fora do esquema derruba este teste (e o build) dizendo arquivo e campo.
 */
import { describe, expect, it } from 'vitest';
import { formatIssues, loadData } from '../src/lib/data';
import { sources, sourceSchema } from '../src/lib/sources';
import { webPhotoSchema, webPhotosSchema } from '../src/lib/webPhotos';
import { calendar } from '../src/lib/calendar';
import { sizes } from '../src/lib/sizes';
import { styles } from '../src/lib/styles';
import { glossaryKeys } from '../src/lib/glossary';
import { allPlaces, placeSchema } from '../src/lib/places';
import { bookPhotosSchema } from '../src/lib/bookPhotos';

const photo = {
  id: 'azalea-9',
  author: 'Fulano',
  source: 'Wikimedia Commons',
  url: 'https://commons.wikimedia.org/wiki/File:X.jpg',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
};
const work = { citation: 'X, 2000', author: 'X, Y', title: 'T', language: 'pt' };
const badUrls = [
  'http://exemplo.com',
  'javascript:alert(1)',
  'data:text/html,<p>oi</p>',
  '//exemplo.com',
];

describe('os oito YAML de src/data carregam dentro do esquema', () => {
  it('cada arquivo tem conteúdo', () => {
    expect(Object.keys(sources).length).toBeGreaterThan(0);
    expect(Object.keys(calendar).length).toBeGreaterThan(0);
    expect(Object.keys(sizes).length).toBeGreaterThan(0);
    expect(Object.keys(styles).length).toBeGreaterThan(0);
    expect(glossaryKeys.length).toBeGreaterThan(0);
    expect(allPlaces.length).toBeGreaterThan(0);
  });
});

describe('links externos só em https', () => {
  it('aceita https em sources.url e em web-photos url e licenseUrl', () => {
    expect(sourceSchema.safeParse({ ...work, url: 'https://exemplo.com/obra' }).success).toBe(true);
    expect(webPhotoSchema.safeParse(photo).success).toBe(true);
  });

  it.each(badUrls)('recusa "%s" em sources.url', (url) => {
    expect(sourceSchema.safeParse({ ...work, url }).success).toBe(false);
  });

  it.each(badUrls)('recusa "%s" em web-photos url e licenseUrl', (url) => {
    expect(webPhotoSchema.safeParse({ ...photo, url }).success).toBe(false);
    expect(webPhotoSchema.safeParse({ ...photo, licenseUrl: url }).success).toBe(false);
  });

  it('recusa http no site de um lugar', () => {
    const place = {
      id: 'clube-x-sp',
      name: 'Clube X',
      kind: 'club',
      state: 'SP',
      city: 'São Paulo',
      zone: 'highland',
      url: 'http://clubex.com.br',
      checked: '2026-01-10',
    };
    expect(placeSchema.safeParse(place).success).toBe(false);
  });
});

describe('mensagem de erro', () => {
  it('diz o arquivo e o caminho do campo', () => {
    const raw = 'azalea:\n  - id: azalea-9\n    author: X\n    source: Y\n    url: http://x.com\n';
    const schema = webPhotosSchema;
    expect(() => loadData('web-photos.yaml', raw, schema)).toThrow(
      /src\/data\/web-photos\.yaml[\s\S]*azalea\.0\.url: precisa ser uma URL https:\/\//,
    );
    const result = bookPhotosSchema.safeParse({ azalea: { source: 'liang', page: 'trinta' } });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(formatIssues('book-photos.yaml', result.error)).toMatch(
        /src\/data\/book-photos\.yaml[\s\S]*azalea\.page/,
      );
    }
  });

  it('campo desconhecido (ou texto traduzido de volta no YAML) é erro', () => {
    expect(webPhotoSchema.safeParse({ ...photo, alt: 'foto' }).success).toBe(false);
    expect(sourceSchema.safeParse({ ...work, note: 'nota' }).success).toBe(false);
  });
});
