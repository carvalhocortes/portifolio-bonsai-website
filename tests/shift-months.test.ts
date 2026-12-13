import { describe, expect, it } from 'vitest';
import { monthSegments } from '../src/lib/shiftMonths';

describe('monthSegments', () => {
  it('troca cada mês pelo de seis meses depois e deixa o resto do texto', () => {
    expect(monthSegments('Faça alporques de outubro a dezembro.', 'pt')).toEqual([
      'Faça alporques de ',
      { south: 'outubro', north: 'abril' },
      ' a ',
      { south: 'dezembro', north: 'junho' },
      '.',
    ]);
  });

  it('acha o mês em inglês e espanhol e mantém a maiúscula', () => {
    expect(monthSegments('In August, graft.', 'en')).toEqual([
      'In ',
      { south: 'August', north: 'February' },
      ', graft.',
    ]);
    expect(monthSegments('Marzo y septiembre', 'es')).toEqual([
      { south: 'Marzo', north: 'Septiembre' },
      ' y ',
      { south: 'septiembre', north: 'marzo' },
    ]);
  });

  it('não corta palavras que contêm um mês', () => {
    expect(monthSegments('maior e maiorais', 'pt')).toEqual(['maior e maiorais']);
  });
});
