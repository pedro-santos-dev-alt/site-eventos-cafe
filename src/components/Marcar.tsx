import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { ChevronLeft, ChevronRight, CircleCheck } from 'lucide-react';
import { HORARIOS, LOCAL, PACOTES, TIPOS, ZONAS, nomePacote, nomeTipo, nomeZona, textoHorario, type HorarioId, type PacoteId, type TipoId, type ZonaId } from '../data/local';
import { mudarDados, useDados } from '../hooks/useDados';
import { DIAS, dataLonga, deIso, grelhaMes, hoje, nomeMes, somaDias } from '../utils/datas';
import { conflito, estadoDia, type Reserva } from '../utils/reservas';
import { Bola } from './Bola';

const VAZIO = { nome: '', email: '', telefone: '', notas: '', porEmail: true, porWhatsapp: true, lembrete: false, pessoas: '10', data: '', horario: '' as HorarioId | '', zona: 'bilhar' as ZonaId, pacote: 'lanche' as PacoteId };
const RASCUNHO = 'demo-rascunho';
const lerRascunho = () => { try { return { ...VAZIO, ...JSON.parse(sessionStorage.getItem(RASCUNHO) ?? '{}') } as typeof VAZIO; } catch { return VAZIO; } };
const TITULO: Record<string, string> = { livre: 'livre', cheio: 'ocupado', bloqueado: 'indisponível', fechado: 'sem eventos', fora: 'indisponível' };

export function Marcar({ tipo, setTipo }: { tipo: TipoId; setTipo: (t: TipoId) => void }) {
  const dados = useDados();
  const [f, setF] = useState(lerRascunho);
  const [erros, setErros] = useState<Record<string, string>>({});
  const [feito, setFeito] = useState<Reserva | null>(null);
  const [mes, setMes] = useState(() => { const d = deIso(f.data || somaDias(hoje(), 2)); return new Date(d.getFullYear(), d.getMonth(), 1); });
  const ok = useRef<HTMLDivElement>(null);
  const muda = (x: Partial<typeof VAZIO>) => { setF((a) => ({ ...a, ...x })); setErros((e) => { const n = { ...e }; Object.keys(x).forEach((k) => delete n[k]); if ('porEmail' in x || 'porWhatsapp' in x) delete n.canal; return n; }); };
  useEffect(() => { try { sessionStorage.setItem(RASCUNHO, JSON.stringify(f)); } catch { /* sem armazenamento */ } }, [f]);
  useEffect(() => { if (feito) ok.current?.focus(); }, [feito]);

  const zona = ZONAS.find((z) => z.id === f.zona)!;
  const pacote = PACOTES.find((p) => p.id === f.pacote)!;
  const n = Number(f.pessoas);
  const ocupado = (horario: HorarioId, z: ZonaId) => !!f.data && !!conflito(dados, { data: f.data, horario, zona: z });
  const celulas = useMemo(() => grelhaMes(mes).map((d) => (d ? { d, e: estadoDia(dados, d) } : null)), [mes, dados]);
  const este = new Date(); const minMes = new Date(este.getFullYear(), este.getMonth(), 1);
  const maxMes = new Date(este.getFullYear() + 1, este.getMonth(), 1);

  const enviar = (ev: FormEvent) => {
    ev.preventDefault();
    const e: Record<string, string> = {};
    if (!f.data || estadoDia(dados, f.data) !== 'livre') e.data = 'Escolhe um dia livre no calendário.';
    if (!f.horario) e.horario = 'Escolhe a hora.';
    else if (ocupado(f.horario, f.zona)) e.horario = 'Esta zona já está ocupada a essa hora. Escolhe outra hora ou outra zona.';
    if (!Number.isInteger(n) || n < 1) e.pessoas = 'Indica quantas pessoas vão.';
    else if (n > zona.max) e.pessoas = `${zona.nome}: máximo de ${zona.max} pessoas.`;
    if (!f.nome.trim()) e.nome = 'Escreve o teu nome.';
    if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = 'Escreve um e-mail válido, como nome@example.com.';
    if (f.telefone.replace(/\D/g, '').length < 9) e.telefone = 'Escreve um telefone com pelo menos 9 algarismos.';
    if (!f.porEmail && !f.porWhatsapp) e.canal = 'Escolhe pelo menos uma forma de resposta.';
    setErros(e);
    const primeiro = Object.keys(e)[0];
    if (primeiro) { document.getElementById(`c-${primeiro}`)?.focus(); return; }
    const r: Reserva = { id: `r-${Date.now()}`, tipo, data: f.data, horario: f.horario as HorarioId, zona: f.zona, pacote: f.pacote, pessoas: n, nome: f.nome.trim(), email: f.email.trim(), telefone: f.telefone.trim(), porEmail: f.porEmail, porWhatsapp: f.porWhatsapp, lembrete: f.lembrete, notas: f.notas.trim(), estado: 'pendente' };
    mudarDados((d) => ({ ...d, reservas: [r, ...d.reservas] }));
    setF(VAZIO);
    setFeito(r);
  };
  const erro = (k: string) => erros[k] && <p className="erro" id={`e-${k}`}>{erros[k]}</p>;
  const aria = (k: string) => ({ 'aria-invalid': !!erros[k] || undefined, 'aria-describedby': erros[k] ? `e-${k}` : undefined });

  return (
    <section id="marcar" className="marcar">
      <div className="conter">
        <h2 className="enorme">Marcar</h2>
        {feito ? (
          <div className="feito" ref={ok} tabIndex={-1} role="status">
            <CircleCheck size={48} />
            <h3>Pedido registado na demonstração</h3>
            <p>{nomeTipo(feito.tipo)} para {feito.pessoas} pessoas. {dataLonga(feito.data)}, das {textoHorario(feito.horario)}. {nomeZona(feito.zona)}, {nomePacote(feito.pacote).toLowerCase()}.</p>
            <p>Ainda não está marcado: falta o café aceitar. Nenhum e-mail ou WhatsApp foi enviado, porque isto é uma demonstração.</p>
            <div className="acoes"><a className="btn amarelo" href="#gestao">Ver o pedido na área do dono</a><button type="button" className="btn contorno" onClick={() => setFeito(null)}>Fazer outro pedido</button></div>
          </div>
        ) : (
          <form onSubmit={enviar} noValidate>
            <div className="mesa-cal">
              <div className="cal-topo">
                <button type="button" className="icone" aria-label="Mês anterior" disabled={mes <= minMes} onClick={() => setMes(new Date(mes.getFullYear(), mes.getMonth() - 1, 1))}><ChevronLeft /></button>
                <h3 aria-live="polite">{nomeMes(mes)}</h3>
                <button type="button" className="icone" aria-label="Mês seguinte" disabled={mes >= maxMes} onClick={() => setMes(new Date(mes.getFullYear(), mes.getMonth() + 1, 1))}><ChevronRight /></button>
              </div>
              <div className="cal" id="c-data" tabIndex={-1} role="group" aria-label="Escolhe o dia" {...aria('data')}>
                {DIAS.map((d) => <span key={d} className="dia-nome">{d}</span>)}
                {celulas.map((c, i) => c === null ? <span key={`v${i}`} /> : (
                  <button type="button" key={c.d} disabled={c.e !== 'livre'} className={`dia ${c.e}`} aria-pressed={f.data === c.d} aria-label={`${dataLonga(c.d)}, ${TITULO[c.e]}`}
                    onClick={() => muda({ data: c.d, horario: '' })}>
                    {c.e === 'livre' ? <Bola n={deIso(c.d).getDate()} /> : <span>{deIso(c.d).getDate()}</span>}
                  </button>
                ))}
              </div>
              <p className="cal-nota">Bola: dia livre. Buraco: dia ocupado ou bloqueado.</p>
              {erro('data')}
            </div>

            <div className="campos">
              <p className="escolhido">{f.data ? dataLonga(f.data) : 'Escolhe um dia no calendário'}</p>
              <fieldset id="c-horario" tabIndex={-1}><legend>Hora</legend><div className="opcoes">
                {HORARIOS.map((h) => { const o = ocupado(h.id, f.zona); return <label key={h.id} className="opcao"><input type="radio" name="horario" disabled={!f.data || o} checked={f.horario === h.id} onChange={() => muda({ horario: h.id })} /><span><b>{h.nome}</b>{o ? 'Ocupado nesta zona' : h.horas}</span></label>; })}
              </div>{erro('horario')}</fieldset>
              <fieldset><legend>Zona</legend><div className="opcoes">
                {ZONAS.map((z) => <label key={z.id} className="opcao"><input type="radio" name="zona" checked={f.zona === z.id} onChange={() => muda({ zona: z.id })} /><span><b>{z.nome}</b>até {z.max} pessoas</span></label>)}
              </div></fieldset>
              <div className="par">
                <label>Tipo de evento<select id="c-tipo" value={tipo} onChange={(e) => setTipo(e.target.value as TipoId)}>{TIPOS.map((t) => <option key={t.id} value={t.id}>{t.nome}</option>)}</select></label>
                <label>Pessoas<input id="c-pessoas" type="number" inputMode="numeric" min={1} max={zona.max} value={f.pessoas} onChange={(e) => muda({ pessoas: e.target.value })} {...aria('pessoas')} />{erro('pessoas')}</label>
              </div>
              <fieldset><legend>Pacote</legend><div className="opcoes">
                {PACOTES.map((p) => <label key={p.id} className="opcao"><input type="radio" name="pacote" checked={f.pacote === p.id} onChange={() => muda({ pacote: p.id })} /><span><b>{p.nome}</b>{p.preco} € por pessoa<small>{p.texto}</small></span></label>)}
              </div></fieldset>
              <div className="par">
                <label>Nome<input id="c-nome" autoComplete="name" value={f.nome} onChange={(e) => muda({ nome: e.target.value })} {...aria('nome')} />{erro('nome')}</label>
                <label>Telefone<input id="c-telefone" type="tel" autoComplete="tel" value={f.telefone} onChange={(e) => muda({ telefone: e.target.value })} {...aria('telefone')} />{erro('telefone')}</label>
              </div>
              <label>E-mail<input id="c-email" type="email" autoComplete="email" value={f.email} onChange={(e) => muda({ email: e.target.value })} {...aria('email')} />{erro('email')}</label>
              <label>Notas (opcional)<textarea id="c-notas" rows={3} value={f.notas} onChange={(e) => muda({ notas: e.target.value })} /></label>
              <fieldset id="c-canal" tabIndex={-1}><legend>Como queres receber a resposta?</legend>
                <label className="visto"><input type="checkbox" checked={f.porEmail} onChange={(e) => muda({ porEmail: e.target.checked })} />E-mail</label>
                <label className="visto"><input type="checkbox" checked={f.porWhatsapp} onChange={(e) => muda({ porWhatsapp: e.target.checked })} />WhatsApp</label>
                {erro('canal')}
              </fieldset>
              <label className="visto lembrar"><input type="checkbox" checked={f.lembrete} onChange={(e) => muda({ lembrete: e.target.checked })} /><span>Quero um lembrete quando se aproximar um ano deste evento, para voltar a marcar.</span></label>
              <div className="total">
                <p><b>{Number.isInteger(n) && n > 0 ? `${(n * pacote.preco).toLocaleString('pt-PT')} €` : '0 €'}</b><span>Estimativa com preços de exemplo. Paga-se no café.</span></p>
                <button className="btn amarelo">Enviar pedido</button>
              </div>
              <p className="pequeno">O {LOCAL.nome} aceita ou recusa cada pedido.</p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
