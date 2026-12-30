import { useEffect } from 'react';

export const menosMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Elementos com data-rise="atraso_ms" sobem ao entrar no ecrã. Sem JavaScript, ficam simplesmente visíveis. */
export const useRise = () => {
  useEffect(() => {
    if (menosMovimento()) return;
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        e.target.animate(
          [{ transform: 'translateY(48px)', opacity: 0 }, { transform: 'none', opacity: 1 }],
          { duration: 550, delay: Number((e.target as HTMLElement).dataset.rise) || 0, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' },
        );
      }
    });
    document.querySelectorAll('[data-rise]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
};

/** Pausa as animações em ciclo (.anima) fora do ecrã. */
export const usePausa = () => {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('parado', !e.isIntersecting)));
    document.querySelectorAll('.anima').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
};
