import { useEffect, useRef, useState } from 'react';
import { Moon, Search, Sun } from 'lucide-react';
import { LOCAL, TIPOS } from '../data/local';
import { PERGUNTAS, SECCOES } from '../data/textos';
import { useTema } from '../hooks/useTema';
import { Dialogo } from './Dialogo';

const simples = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const INDICE = [
  ...SECCOES.map((s) => ({ t: s.nome, d: 'Secção', h: `#${s.id}` })),
  ...TIPOS.map((t) => ({ t: t.nome, d: t.texto, h: '#eventos' })),
  ...PERGUNTAS.map((p) => ({ t: p.p, d: p.r, h: '#perguntas' })),
];

export function BotaoTema() {
  const { tema, trocar } = useTema();
  return (
    <button type="button" className="icone" aria-label={tema === 'dark' ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
      onClick={(e) => { const c = e.currentTarget.getBoundingClientRect(); trocar(c.x + c.width / 2, c.y + c.height / 2); }}>
      {tema === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}

export function Barra() {
  const [ativa, setAtiva] = useState('');
  const [pesquisa, setPesquisa] = useState(false);
  const [q, setQ] = useState('');
  const prog = useRef<HTMLDivElement>(null);
  const lista = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const f = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (prog.current) prog.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      let a = '';
      for (const s of SECCOES) if ((document.getElementById(s.id)?.getBoundingClientRect().top ?? 1e9) < innerHeight * 0.4) a = s.id;
      setAtiva(a);
    };
    f();
    addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, []);
  useEffect(() => {
    const el = lista.current?.querySelector<HTMLElement>('[aria-current]');
    if (el && lista.current) lista.current.scrollTo({ left: el.offsetLeft - 40, behavior: 'smooth' });
  }, [ativa]);
  useEffect(() => {
    const f = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPesquisa((v) => !v); } };
    addEventListener('keydown', f);
    return () => removeEventListener('keydown', f);
  }, []);

  const res = INDICE.filter((i) => simples(`${i.t} ${i.d}`).includes(simples(q.trim())));
  return (
    <header className="barra">
      <a href="#inicio" className="marca">{LOCAL.nome}</a>
      <nav aria-label="Secções"><ul ref={lista}>{SECCOES.map((s) => <li key={s.id}><a href={`#${s.id}`} aria-current={ativa === s.id ? 'true' : undefined}>{s.nome}</a></li>)}</ul></nav>
      <button type="button" className="icone" aria-label="Pesquisar (Ctrl + K)" onClick={() => setPesquisa(true)}><Search size={20} /></button>
      <BotaoTema />
      <div className="progresso" ref={prog} />
      {pesquisa && (
        <Dialogo titulo="Pesquisar" aoFechar={() => setPesquisa(false)}>
          <input id="pesquisa" type="search" autoFocus aria-label="O que procuras?" placeholder="Por exemplo: aniversário" value={q} onChange={(e) => setQ(e.target.value)} />
          <ul className="resultados">
            {res.map((r) => <li key={r.t}><a href={r.h} onClick={() => setPesquisa(false)}><strong>{r.t}</strong><span>{r.d}</span></a></li>)}
            {!res.length && <li className="vazio">Sem resultados. Experimenta "bilhar" ou "lembrete".</li>}
          </ul>
        </Dialogo>
      )}
    </header>
  );
}
