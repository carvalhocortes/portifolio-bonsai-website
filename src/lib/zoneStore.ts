/**
 * Zona escolhida pelo leitor, guardada só neste navegador (localStorage, chave `nebari:zone`).
 * O armazenamento pode estar bloqueado (aba anônima, cookies desligados): aí lê null e não grava,
 * e as páginas funcionam sem lembrar a zona.
 */
const KEY = 'nebari:zone';
/** Valor guardado por quem respondeu "Fora do Brasil": não é zona, mas apaga a zona antiga. */
export const OUTSIDE = 'outside';

function stored(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

/** A zona salva; null sem zona ou para quem mora fora do Brasil. */
export function recall(): string | null {
  const value = stored();
  return value === OUTSIDE ? null : value;
}

/** O leitor disse que mora fora do Brasil. */
export function isOutside(): boolean {
  return stored() === OUTSIDE;
}

/** Hemisfério marcado no calendário; sem escolha, o norte para quem mora fora do Brasil. */
export function northern(): boolean {
  try {
    const value = localStorage.getItem('nebari:hemisphere');
    if (value) return value === 'north';
  } catch {
    /* sem armazenamento, decide pela zona */
  }
  return isOutside();
}

/** Grava a zona (ou OUTSIDE); vazio apaga a escolha. */
export function remember(zone: string) {
  try {
    if (zone) localStorage.setItem(KEY, zone);
    else localStorage.removeItem(KEY);
  } catch {
    /* sem armazenamento, só não lembra a zona */
  }
}
