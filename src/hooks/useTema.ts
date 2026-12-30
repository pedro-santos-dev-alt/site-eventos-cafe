import { useSyncExternalStore } from 'react';
import { menosMovimento } from './useRise';

const raiz = document.documentElement;
const ler = () => (raiz.dataset.theme === 'dark' ? 'dark' : 'light');
const subscrever = (f: () => void) => {
  const mo = new MutationObserver(f);
  mo.observe(raiz, { attributes: true, attributeFilter: ['data-theme'] });
  return () => mo.disconnect();
};

export const useTema = () => {
  const tema = useSyncExternalStore(subscrever, ler);
  const trocar = (x: number, y: number) => {
    const novo = tema === 'dark' ? 'light' : 'dark';
    const aplicar = () => {
      raiz.dataset.theme = novo;
      try { localStorage.setItem('tema', novo); } catch { /* sem armazenamento */ }
    };
    if (!document.startViewTransition || menosMovimento()) return aplicar();
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(aplicar).ready.then(() =>
      raiz.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 450, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' },
      )).catch(() => {});
  };
  return { tema, trocar };
};
