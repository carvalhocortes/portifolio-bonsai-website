// @ts-check
/**
 * ESLint (configuração plana): JavaScript/TypeScript recomendados, Astro recomendado e
 * acessibilidade (jsx-a11y adaptado a .astro pelo eslint-plugin-astro, via eslint-plugin-jsx-a11y-x,
 * o fork do eslint-community compatível com ESLint 10). Formatação fica com o Prettier.
 */
import { defineConfig } from 'eslint/config';
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import astro from 'eslint-plugin-astro';
import globals from 'globals';

export default defineConfig(
  {
    ignores: ['dist/', '.astro/', 'node_modules/', '_acervo/', 'public/', '.claude/**'],
  },
  js.configs.recommended,
  tseslint.configs.recommended,
  astro.configs.recommended,
  astro.configs['jsx-a11y-recommended'],
  {
    languageOptions: {
      globals: { ...globals.node },
    },
    rules: {
      // `_` marca de propósito o que se desestrutura só para tirar do objeto.
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', ignoreRestSiblings: true },
      ],
      // `role="list"` em <ol>/<ul> com `list-style: none` é de propósito: o Safari (VoiceOver)
      // deixa de anunciar a lista sem ele. O padrão da regra já libera <nav role="navigation">.
      'astro/jsx-a11y/no-redundant-roles': [
        'error',
        { nav: ['navigation'], ol: ['list'], ul: ['list'] },
      ],
    },
  },
  {
    // Scripts de cliente dentro de .astro rodam no navegador.
    files: ['**/*.astro/*.ts', '**/*.astro/*.js', 'src/**/*.astro'],
    languageOptions: {
      globals: { ...globals.browser },
    },
  },
);
