import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { LOCAL, REGRAS, HORARIOS, TIPOS, ZONAS, type TipoId } from '../data/local';
import { CENAS, PERGUNTAS, PRIVACIDADE } from '../data/textos';
import { menosMovimento, usePausa, useRise } from '../hooks/useRise';
import { Barra } from './Barra';
import { Dialogo } from './Dialogo';
import { Alvo, Balcao, CenaCalendario, CenaLembrete, CenaResposta, MesaPequena } from './Ilustracoes';
import { Marcar } from './Marcar';
import { Mesa } from './Mesa';

const DESENHOS = { escolhes: CenaCalendario, responde: CenaResposta, lembrete: CenaLembrete };
const DIAS_SEMANA = ['ao domingo', 'à segunda', 'à terça', 'à quarta', 'à quinta', 'à sexta', 'ao sábado'];
const lugares = (id: string) => ZONAS.find((z) => z.id === id)?.max;

/** Faixa em movimento, que acelera com o scroll. */
function Faixa() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (menosMovimento()) return;
    const a = ref.current!.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }], { duration: 32000, iterations: Infinity });
    let y = scrollY, t = 0;
    const f = () => {
      a.playbackRate = Math.min(5, 1 + Math.abs(scrollY - y) / 14); y = scrollY;
      clearTimeout(t); t = window.setTimeout(() => { a.playbackRate = 1; }, 160);
    };
    addEventListener('scroll', f, { passive: true });
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? a.play() : a.pause()));
    io.observe(ref.current!.parentElement!);
    return () => { removeEventListener('scroll', f); io.disconnect(); a.cancel(); clearTimeout(t); };
  }, []);
  const itens = ['Bilhar', 'Setas', 'Snack-bar', 'Aniversários', 'Torneios', 'Convívios'];
  return <div className="faixa" aria-hidden="true"><div ref={ref}>{[0, 1, 2, 3].map((k) => <span key={k}>{itens.map((i) => <b key={i}>{i}</b>)}</span>)}</div></div>;
}

export function Site() {
  const texto = useRef<HTMLDivElement>(null);
  const [tipo, setTipo] = useState<TipoId>('aniversario');
  const [priv, setPriv] = useState(false);
  useRise();
  usePausa();
  return (
    <>
      <a href="#conteudo" className="saltar" onClick={(e) => { e.preventDefault(); document.getElementById('conteudo')?.focus(); }}>Saltar para o conteúdo principal</a>
      <Barra />
      <main id="conteudo" tabIndex={-1}>
        <section id="inicio" className="entrada">
          <Mesa texto={texto} />
          <div ref={texto} className="entrada-texto">
            <h1>Marca a tua festa entre o bilhar e as setas</h1>
            <p>Escolhe o dia, faz o pedido e o {LOCAL.nome} responde-te.</p>
            <a href="#marcar" className="btn amarelo">Marcar um evento</a>
          </div>
          <a href="#espaco" className="desce">Desce para ver <ChevronDown size={18} /></a>
        </section>

        <section className="frase"><p data-rise="0">Tu trazes os amigos. A mesa, o alvo e os petiscos já cá estão.</p></section>

        <section id="espaco" className="capitulo">
          <div className="conter">
            <h2 className="enorme">O espaço</h2>
            <div className="mosaico">
              <article className="t-tinta z-setas" data-rise="0"><Alvo /><div><h3>Máquinas de setas</h3><p>Para grupos até {lugares('setas')} pessoas.</p></div></article>
              <article className="t-amarelo z-bilhar" data-rise="80"><MesaPequena /><div><h3>Mesa de bilhar</h3><p>Para grupos até {lugares('bilhar')} pessoas.</p></div></article>
              <article className="t-vermelho z-bar anima" data-rise="160"><Balcao /><div><h3>Snack-bar</h3><p>Lanche ou jantar para o teu grupo.</p></div></article>
              <article className="t-claro z-tudo" data-rise="0"><h3>Ou o café inteiro só para vocês</h3><p>Até {lugares('tudo')} pessoas, com setas, bilhar e snack-bar.</p><a href="#marcar" className="btn verde">Ver dias livres</a></article>
            </div>
            <p className="nota">Lotações de exemplo, a confirmar com o café.</p>
          </div>
        </section>

        <Faixa />

        <section id="eventos" className="capitulo verde-escuro">
          <div className="conter">
            <h2 className="enorme">Eventos</h2>
            <ul className="tipos">
              {TIPOS.map((t) => <li key={t.id} data-rise="0"><h3>{t.nome}</h3><p>{t.texto}</p><a href="#marcar" className="btn contorno" onClick={() => setTipo(t.id)}>Marcar<span className="so-leitor"> {t.nome.toLowerCase()}</span></a></li>)}
            </ul>
          </div>
        </section>

        <section id="como-funciona" className="cenas" aria-label="Como funciona">
          {CENAS.map((c) => { const D = DESENHOS[c.id]; return (
            <article key={c.id} className={`cena t-${c.tom} anima`}><div className="conter"><div><h2>{c.titulo}</h2><p>{c.texto}</p></div><D /></div></article>
          ); })}
        </section>

        <Marcar tipo={tipo} setTipo={setTipo} />

        <section id="perguntas" className="capitulo">
          <div className="conter perguntas">
            <h2>Perguntas frequentes</h2>
            <div>{PERGUNTAS.map((p) => <details key={p.p}><summary>{p.p}<ChevronDown size={20} /></summary><p>{p.r}</p></details>)}</div>
          </div>
        </section>
      </main>
      <footer className="rodape">
        <div className="conter">
          <p className="rodape-nome">{LOCAL.nome}</p>
          <div><h3>Horário dos eventos</h3>{HORARIOS.map((h) => <p key={h.id}>{h.nome}: {h.horas}</p>)}<p>Sem eventos {DIAS_SEMANA[REGRAS.diaFechado]}</p><p className="nota">Horário de exemplo.</p></div>
          <div><h3>Contactos</h3><p>{LOCAL.morada ?? 'Morada por indicar'}</p><p>{LOCAL.telefone ?? 'Telefone por indicar'}</p><p>{LOCAL.email ?? 'E-mail por indicar'}</p></div>
          <div><h3>Mais</h3><p><button type="button" className="ligacao" onClick={() => setPriv(true)}>Privacidade</button></p><p><a href="#gestao">Área do dono</a></p></div>
        </div>
      </footer>
      {priv && <Dialogo titulo="Privacidade" aoFechar={() => setPriv(false)}>{PRIVACIDADE.map((p) => <p key={p}>{p}</p>)}</Dialogo>}
    </>
  );
}
