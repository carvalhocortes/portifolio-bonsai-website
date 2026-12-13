/** Texto para comparar em busca: sem acentos e em minúsculas ("Ipê" e "ipe" batem). */
export const fold = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
