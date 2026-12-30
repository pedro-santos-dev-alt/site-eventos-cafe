import { useSyncExternalStore } from 'react';
import { dadosExemplo } from '../data/exemplos';
import type { Dados } from '../utils/reservas';

const CHAVE = 'demo-eventos-v1';
const ler = (): Dados => {
  try {
    const s = localStorage.getItem(CHAVE);
    if (s) return JSON.parse(s) as Dados;
  } catch { /* sem armazenamento: a demonstração funciona só em memória */ }
  return dadosExemplo();
};
let atual = ler();
const ouvintes = new Set<() => void>();
const avisar = () => ouvintes.forEach((f) => f());

export const mudarDados = (f: (d: Dados) => Dados) => {
  atual = f(atual);
  try { localStorage.setItem(CHAVE, JSON.stringify(atual)); } catch { /* idem */ }
  avisar();
};
export const reporDados = () => {
  try { localStorage.removeItem(CHAVE); } catch { /* idem */ }
  atual = dadosExemplo();
  avisar();
};
// O site e a área do dono podem estar abertos em dois separadores.
window.addEventListener('storage', (e) => { if (e.key === CHAVE) { atual = ler(); avisar(); } });

const subscrever = (f: () => void) => { ouvintes.add(f); return () => { ouvintes.delete(f); }; };
export const useDados = () => useSyncExternalStore(subscrever, () => atual);
