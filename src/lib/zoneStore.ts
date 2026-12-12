/**
 * Zona escolhida pelo leitor, guardada só neste navegador (localStorage, chave `nebari:zone`).
 * O armazenamento pode estar bloqueado (aba anônima, cookies desligados): aí lê null e não grava,
 * e as páginas funcionam sem lembrar a zona.
 */
const KEY = 'nebari:zone';

export function recall(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

/** Grava a zona; vazio apaga a escolha. */
export function remember(zone: string) {
  try {
    if (zone) localStorage.setItem(KEY, zone);
    else localStorage.removeItem(KEY);
  } catch {
    /* sem armazenamento, só não lembra a zona */
  }
}
