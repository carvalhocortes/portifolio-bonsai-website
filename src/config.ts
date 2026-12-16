import { defaultLocale, localeCodes, type Locale } from './i18n';

export const siteConfig = {
  url: 'https://bonsai.carvalhocortes.com.br',
  author: 'Fernando Côrtes',
  authorUrl: 'https://carvalhocortes.com.br',
  authorLinkedin: 'https://www.linkedin.com/in/carvalhocortes/',
  instagram: 'https://www.instagram.com/nebari_bonsai_brasil/',
  repository: 'https://github.com/carvalhocortes/portifolio-bonsai-website',

  /**
   * GoatCounter: crie a conta em https://www.goatcounter.com e coloque aqui o código
   * (ex.: "nebari" para nebari.goatcounter.com). Vazio = sem analytics.
   */
  goatcounterCode: 'nebari',

  /**
   * Web3Forms (formulário "Mande sua dúvida", para quem não tem GitHub): chave de acesso pública
   * gerada em https://web3forms.com com o e-mail que vai receber as mensagens. Vazio = sem formulário.
   */
  web3formsKey: '666129b1-cee5-4180-9633-f23110dad1c1',

  /**
   * Giscus: depois de ativar Discussions no repositório, gere os ids em https://giscus.app.
   * Enquanto `repoId` estiver vazio, a seção de comentários não aparece.
   */
  giscus: {
    repo: 'carvalhocortes/portifolio-bonsai-website',
    repoId: 'R_kgDOWEl1fg',
    category: 'Comentários',
    categoryId: 'DIC_kwDOWEl1fs4DM2FH',
  },
};

/** Idioma da página a partir do caminho da URL (/en/…, /es/… ou português na raiz). */
export function localeFromUrl(url: URL): Locale {
  const first = url.pathname.split('/').filter(Boolean)[0];
  return localeCodes.find((l) => l !== defaultLocale && l === first) ?? defaultLocale;
}
