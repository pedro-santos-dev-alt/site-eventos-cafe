import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

/** Janela modal nativa: prende o foco, fecha com Escape e devolve o foco ao sítio. */
export function Dialogo({ titulo, aoFechar, children }: { titulo: string; aoFechar: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    const antes = document.activeElement as HTMLElement | null;
    if (!d.open) d.showModal();
    return () => { d.close(); antes?.focus?.(); };
  }, []);
  return (
    <dialog ref={ref} aria-label={titulo} onCancel={(e) => { e.preventDefault(); aoFechar(); }} onClick={(e) => e.target === ref.current && aoFechar()}>
      <div className="dlg">
        <header><h2>{titulo}</h2><button type="button" className="icone" aria-label="Fechar" onClick={aoFechar}><X size={20} /></button></header>
        {children}
      </div>
    </dialog>
  );
}
