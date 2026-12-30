import { useEffect, useRef, useState } from 'react';
import { Ban, CalendarDays, Check, ChevronLeft, ChevronRight, History, Inbox, Mail, MessageCircle, RotateCcw, Send, X } from 'lucide-react';
import { LOCAL, PACOTES, nomePacote, nomeTipo, nomeZona, textoHorario } from '../data/local';
import { mudarDados, reporDados, useDados } from '../hooks/useDados';
import { DIAS, dataLonga, dataMedia, deIso, diasEntre, grelhaMes, hoje, nomeMes } from '../utils/datas';
import { conflito, lembretes, mensagemLembrete, realizada, type Dados, type Estado, type Lembrete, type Reserva } from '../utils/reservas';
import { BotaoTema } from './Barra';
import { Dialogo } from './Dialogo';

type Aba = 'pedidos' | 'calendario' | 'historico' | 'lembretes';
type Avisar = (t: string) => void;
const rotulo = (r: Reserva) => (realizada(r) ? 'Realizado' : { pendente: 'Por responder', aceite: 'Aceite', recusada: 'Recusado', cancelada: 'Cancelado' }[r.estado]);
const classe = (r: Reserva) => (realizada(r) ? 'realizado' : r.estado);
const canais = (r: Reserva) => [r.porEmail && 'e-mail', r.porWhatsapp && 'WhatsApp'].filter(Boolean).join(' e ');
const mudarEstado = (id: string, estado: Estado) => mudarDados((d) => ({ ...d, reservas: d.reservas.map((r) => (r.id === id ? { ...r, estado } : r)) }));
const quando = (data: string) => { const n = diasEntre(hoje(), data); return n === 0 ? 'hoje' : n === 1 ? 'amanhã' : n > 1 ? `daqui a ${n} dias` : `há ${-n} dias`; };

function Detalhes({ r }: { r: Reserva }) {
  const preco = PACOTES.find((p) => p.id === r.pacote)?.preco ?? 0;
  return (
    <dl className="detalhes">
      <div><dt>Hora</dt><dd>{textoHorario(r.horario)}</dd></div>
      <div><dt>Zona</dt><dd>{nomeZona(r.zona)}</dd></div>
      <div><dt>Pessoas</dt><dd>{r.pessoas}</dd></div>
      <div><dt>Pacote</dt><dd>{nomePacote(r.pacote)}, {(preco * r.pessoas).toLocaleString('pt-PT')} €</dd></div>
      <div className="largo"><dt>Contacto</dt><dd>{r.telefone}<br />{r.email}</dd></div>
      <div className="largo"><dt>Responder por</dt><dd>{canais(r)}</dd></div>
      {r.notas && <div className="largo"><dt>Notas</dt><dd>{r.notas}</dd></div>}
    </dl>
  );
}

function Pedidos({ d, avisar, cancelar }: { d: Dados; avisar: Avisar; cancelar: (r: Reserva) => void }) {
  const h = hoje();
  const ord = (a: Reserva, b: Reserva) => a.data.localeCompare(b.data);
  const pend = d.reservas.filter((r) => r.estado === 'pendente' && r.data >= h).sort(ord);
  const prox = d.reservas.filter((r) => r.estado === 'aceite' && r.data >= h).sort(ord);
  const responder = (r: Reserva, estado: 'aceite' | 'recusada') => {
    mudarEstado(r.id, estado);
    avisar(`Pedido de ${r.nome} ${estado === 'aceite' ? 'aceite' : 'recusado'}. Na versão final, a resposta segue por ${canais(r)}.`);
  };
  return (
    <>
      <h2>{pend.length ? `${pend.length} ${pend.length === 1 ? 'pedido' : 'pedidos'} por responder` : 'Sem pedidos por responder'}</h2>
      {!pend.length && <p>Os pedidos feitos no site aparecem aqui.</p>}
      <div className="pedidos">
        {pend.map((r) => {
          const choque = conflito(d, r) ?? null, bloq = r.data in d.bloqueios;
          return (
            <article key={r.id} className="pedido">
              <header><div><h3>{nomeTipo(r.tipo)} de {r.nome}</h3><p>{dataLonga(r.data)}, {quando(r.data)}</p></div>{!r.exemplo && <span className="etq novo">Feito agora no site</span>}</header>
              <Detalhes r={r} />
              {choque && <p className="alerta">Já aceitaste um evento de {choque.nome} para esta hora ({nomeZona(choque.zona).toLowerCase()}). Para aceitar este, cancela primeiro o outro.</p>}
              {bloq && <p className="alerta">Este dia está bloqueado. Desbloqueia-o no calendário para poderes aceitar.</p>}
              <div className="acoes"><button type="button" className="btn verde" disabled={!!choque || bloq} onClick={() => responder(r, 'aceite')}><Check size={18} />Aceitar</button><button type="button" className="btn contorno" onClick={() => responder(r, 'recusada')}><X size={18} />Recusar</button></div>
            </article>
          );
        })}
      </div>
      <h2>Próximos eventos aceites</h2>
      {!prox.length && <p>Ainda não há eventos aceites.</p>}
      <ul className="linhas">
        {prox.map((r) => <li key={r.id}><div className="data-cx"><b>{deIso(r.data).getDate()}</b>{deIso(r.data).toLocaleDateString('pt-PT', { month: 'short' }).replace('.', '')}</div><div><strong>{nomeTipo(r.tipo)} de {r.nome}</strong><span>{textoHorario(r.horario)}, {nomeZona(r.zona).toLowerCase()}, {r.pessoas} pessoas</span></div><button type="button" className="btn contorno" onClick={() => cancelar(r)}>Cancelar<span className="so-leitor"> evento de {r.nome}</span></button></li>)}
      </ul>
    </>
  );
}

function Calendario({ d, avisar, cancelar }: { d: Dados; avisar: Avisar; cancelar: (r: Reserva) => void }) {
  const [mes, setMes] = useState(() => { const x = new Date(); return new Date(x.getFullYear(), x.getMonth(), 1); });
  const [dia, setDia] = useState(hoje);
  const [motivo, setMotivo] = useState('');
  const doDia = (x: string) => d.reservas.filter((r) => r.data === x && (r.estado === 'aceite' || r.estado === 'pendente'));
  const evs = doDia(dia), bloqueado = dia in d.bloqueios;
  const andar = (n: number) => setMes(new Date(mes.getFullYear(), mes.getMonth() + n, 1));
  const bloquear = () => {
    mudarDados((x) => ({ ...x, bloqueios: { ...x.bloqueios, [dia]: motivo.trim() } }));
    setMotivo(''); avisar(`${dataMedia(dia)} bloqueado. Já não aparece livre no site.`);
  };
  const desbloquear = () => {
    mudarDados((x) => { const b = { ...x.bloqueios }; delete b[dia]; return { ...x, bloqueios: b }; });
    avisar(`${dataMedia(dia)} desbloqueado.`);
  };
  return (
    <div className="g-cal">
      <div>
        <div className="cal-topo"><button type="button" className="icone" aria-label="Mês anterior" onClick={() => andar(-1)}><ChevronLeft /></button><h2 aria-live="polite">{nomeMes(mes)}</h2><button type="button" className="icone" aria-label="Mês seguinte" onClick={() => andar(1)}><ChevronRight /></button></div>
        <div className="g-grelha">
          {DIAS.map((x) => <span key={x} className="dia-nome">{x}</span>)}
          {grelhaMes(mes).map((x, i) => {
            if (!x) return <span key={`v${i}`} />;
            const l = doDia(x), b = x in d.bloqueios;
            return (
              <button type="button" key={x} className={`g-dia${b ? ' bloq' : ''}${x === hoje() ? ' hoje' : ''}`} aria-pressed={x === dia} onClick={() => setDia(x)}
                aria-label={`${dataLonga(x)}${b ? ', bloqueado' : ''}${l.length ? `, ${l.length} ${l.length === 1 ? 'evento' : 'eventos'}` : ''}`}>
                <b>{deIso(x).getDate()}</b>{b && <Ban size={16} />}
                {l.map((r) => <span key={r.id} className={`ev ${classe(r)}`}>{nomeTipo(r.tipo)}</span>)}
              </button>
            );
          })}
        </div>
        <p className="legenda"><span className="ev aceite">Aceite</span><span className="ev pendente">Por responder</span><span className="ev realizado">Realizado</span><span><Ban size={16} /> Bloqueado</span></p>
      </div>
      <aside>
        <h3>{dataLonga(dia)}</h3>
        {evs.map((r) => <div key={r.id} className="g-ev"><p><strong>{nomeTipo(r.tipo)} de {r.nome}</strong> <span className={`etq ${classe(r)}`}>{rotulo(r)}</span></p><Detalhes r={r} />{r.estado === 'aceite' && r.data >= hoje() && <button type="button" className="btn contorno" onClick={() => cancelar(r)}>Cancelar evento</button>}</div>)}
        {!evs.length && <p>Sem eventos neste dia.</p>}
        {dia >= hoje() && (bloqueado ? (
          <div className="bloqueio"><p>Dia bloqueado{d.bloqueios[dia] && `: ${d.bloqueios[dia]}`}</p><button type="button" className="btn verde" onClick={desbloquear}>Desbloquear dia</button></div>
        ) : (
          <div className="bloqueio"><label>Motivo do bloqueio (opcional)<input id="g-motivo" value={motivo} onChange={(e) => setMotivo(e.target.value)} /></label>
            {evs.some((r) => r.estado === 'aceite') && <p>Os eventos já aceites mantêm-se.</p>}
            <button type="button" className="btn vermelho" onClick={bloquear}><Ban size={18} />Bloquear dia</button></div>
        ))}
      </aside>
    </div>
  );
}

function Historico({ d }: { d: Dados }) {
  const [q, setQ] = useState('');
  const [est, setEst] = useState('todos');
  const l = d.reservas
    .filter((r) => r.data < hoje() || r.estado === 'recusada' || r.estado === 'cancelada')
    .filter((r) => (est === 'todos' || classe(r) === est) && `${r.nome} ${r.email} ${r.telefone}`.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => b.data.localeCompare(a.data));
  return (
    <>
      <h2>Histórico</h2>
      <div className="filtros">
        <label>Procurar cliente<input id="g-procura" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Nome, e-mail ou telefone" /></label>
        <label>Estado<select id="g-estado" value={est} onChange={(e) => setEst(e.target.value)}><option value="todos">Todos</option><option value="realizado">Realizados</option><option value="recusada">Recusados</option><option value="cancelada">Cancelados</option><option value="pendente">Sem resposta</option></select></label>
      </div>
      {l.length ? (
        <table className="tabela">
          <thead><tr><th>Data</th><th>Cliente</th><th>Evento</th><th>Zona</th><th>Pessoas</th><th>Estado</th></tr></thead>
          <tbody>{l.map((r) => <tr key={r.id}><td data-l="Data">{dataMedia(r.data)}</td><td data-l="Cliente"><strong>{r.nome}</strong></td><td data-l="Evento">{nomeTipo(r.tipo)}</td><td data-l="Zona">{nomeZona(r.zona)}</td><td data-l="Pessoas">{r.pessoas}</td><td data-l="Estado"><span className={`etq ${classe(r)}`}>{r.estado === 'pendente' ? 'Sem resposta' : rotulo(r)}</span></td></tr>)}</tbody>
        </table>
      ) : <p>Nenhum evento corresponde a esta procura.</p>}
    </>
  );
}

const TEXTO_LEMBRETE = { enviado: 'Envio simulado', enviar: 'Pronto a enviar', agendado: 'Agendado', marcou: 'Já voltou a marcar' };
function Lembretes({ d, avisar }: { d: Dados; avisar: Avisar }) {
  const [ver, setVer] = useState<Lembrete | null>(null);
  const l = lembretes(d);
  const enviar = (x: Lembrete) => {
    mudarDados((k) => ({ ...k, enviados: [...k.enviados, x.chave] }));
    setVer(null); avisar(`Envio simulado para ${x.ultima.nome}. Nenhuma mensagem saiu daqui.`);
  };
  return (
    <>
      <h2>Lembretes</h2>
      <p className="intro">Cada cliente que o autorizou recebe uma mensagem antes de fazer um ano do seu último evento. Na versão final, o envio é automático.</p>
      <label className="antes">Enviar com quanta antecedência?
        <select id="g-antes" value={d.diasAntes} onChange={(e) => { const n = Number(e.target.value); mudarDados((k) => ({ ...k, diasAntes: n })); }}>{[15, 30, 45, 60].map((n) => <option key={n} value={n}>{n} dias antes</option>)}</select>
      </label>
      {!l.length && <p>Ainda não há clientes com lembrete.</p>}
      <ul className="linhas lembretes">
        {l.map((x) => (
          <li key={x.chave}>
            <div className="data-cx"><b>{deIso(x.aniversario).getDate()}</b>{deIso(x.aniversario).toLocaleDateString('pt-PT', { month: 'short' }).replace('.', '')}</div>
            <div><strong>{x.ultima.nome}</strong><span>Último evento: {nomeTipo(x.ultima.tipo).toLowerCase()}, {dataMedia(x.ultima.data)}</span><span>{x.estado === 'marcou' ? 'Não precisa de lembrete' : x.estado === 'agendado' ? `Envio a ${dataMedia(x.envio)}, ${quando(x.envio)}` : `A data repete-se a ${dataMedia(x.aniversario)}`}</span></div>
            <span className={`etq l-${x.estado}`}>{TEXTO_LEMBRETE[x.estado]}</span>
            <button type="button" className="btn contorno" onClick={() => setVer(x)}>Ver mensagem<span className="so-leitor"> para {x.ultima.nome}</span></button>
          </li>
        ))}
      </ul>
      {ver && (
        <Dialogo titulo={`Lembrete para ${ver.ultima.nome}`} aoFechar={() => setVer(null)}>
          {ver.ultima.porEmail && <div className="msg email"><p><Mail size={18} />E-mail para {ver.ultima.email}</p><h3>Voltamos a festejar no {LOCAL.nome}?</h3><p>{mensagemLembrete(ver.ultima)}</p></div>}
          {ver.ultima.porWhatsapp && <div className="msg zap"><p><MessageCircle size={18} />WhatsApp para {ver.ultima.telefone}</p><blockquote>{mensagemLembrete(ver.ultima)}</blockquote></div>}
          {ver.estado === 'enviar' && <button type="button" className="btn verde" onClick={() => enviar(ver)}><Send size={18} />Simular envio</button>}
        </Dialogo>
      )}
    </>
  );
}

export function Gestao() {
  const d = useDados();
  const [aba, setAba] = useState<Aba>('pedidos');
  const [aviso, setAviso] = useState('');
  const [aCancelar, setACancelar] = useState<Reserva | null>(null);
  const t = useRef(0);
  const avisar: Avisar = (x) => { setAviso(x); clearTimeout(t.current); t.current = window.setTimeout(() => setAviso(''), 7000); };
  useEffect(() => () => clearTimeout(t.current), []);
  const pend = d.reservas.filter((r) => r.estado === 'pendente' && r.data >= hoje()).length;
  const porEnviar = lembretes(d).filter((x) => x.estado === 'enviar').length;
  const ABAS = [
    { id: 'pedidos', nome: 'Pedidos', I: Inbox, n: pend }, { id: 'calendario', nome: 'Calendário', I: CalendarDays, n: 0 },
    { id: 'historico', nome: 'Histórico', I: History, n: 0 }, { id: 'lembretes', nome: 'Lembretes', I: Send, n: porEnviar },
  ] as const;
  return (
    <div className="gestao">
      <header className="g-topo">
        <div className="conter"><h1>{LOCAL.nome}<span>Área do dono</span></h1><button type="button" className="ligacao" onClick={() => { reporDados(); avisar('Dados de exemplo repostos.'); }}><RotateCcw size={16} />Repor exemplo</button><BotaoTema /></div>
        <nav className="conter" aria-label="Gestão">{ABAS.map(({ id, nome, I, n }) => <button type="button" key={id} aria-current={aba === id ? 'page' : undefined} onClick={() => { setAba(id); setAviso(''); }}><I size={19} /><span>{nome}</span>{n > 0 && <em>{n}</em>}</button>)}</nav>
      </header>
      <main className="conter g-corpo">
        {aba === 'pedidos' && <Pedidos d={d} avisar={avisar} cancelar={setACancelar} />}
        {aba === 'calendario' && <Calendario d={d} avisar={avisar} cancelar={setACancelar} />}
        {aba === 'historico' && <Historico d={d} />}
        {aba === 'lembretes' && <Lembretes d={d} avisar={avisar} />}
        <p className="nota">Clientes, preços e datas fictícios. Na versão final, esta área pede início de sessão.</p>
      </main>
      <div className="aviso" role="status">{aviso && <p>{aviso}</p>}</div>
      {aCancelar && (
        <Dialogo titulo="Cancelar este evento?" aoFechar={() => setACancelar(null)}>
          <p>{nomeTipo(aCancelar.tipo)} de {aCancelar.nome}, {dataMedia(aCancelar.data)}. A hora volta a ficar livre no site.</p>
          <div className="acoes"><button type="button" className="btn vermelho" onClick={() => { mudarEstado(aCancelar.id, 'cancelada'); avisar(`Evento de ${aCancelar.nome} cancelado. Na versão final, o cliente é avisado por ${canais(aCancelar)}.`); setACancelar(null); }}>Cancelar evento</button><button type="button" className="btn contorno" onClick={() => setACancelar(null)}>Manter evento</button></div>
        </Dialogo>
      )}
    </div>
  );
}
