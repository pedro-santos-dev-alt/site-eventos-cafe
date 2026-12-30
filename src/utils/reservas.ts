import { HORARIOS, LOCAL, REGRAS, nomeTipo, type HorarioId, type PacoteId, type TipoId, type ZonaId } from '../data/local';
import { dataMedia, deIso, hoje, somaAnos, somaDias } from './datas';

export type Estado = 'pendente' | 'aceite' | 'recusada' | 'cancelada';
export interface Reserva {
  id: string; tipo: TipoId; data: string; horario: HorarioId; zona: ZonaId; pacote: PacoteId; pessoas: number;
  nome: string; email: string; telefone: string; porEmail: boolean; porWhatsapp: boolean; lembrete: boolean;
  notas: string; estado: Estado; exemplo?: boolean;
}
export interface Dados {
  reservas: Reserva[];
  bloqueios: Record<string, string>;
  enviados: string[];
  diasAntes: number;
}

const chocam = (a: ZonaId, b: ZonaId) => a === b || a === 'tudo' || b === 'tudo';

/** Evento já aceite que impede outro na mesma data, hora e zona. */
export const conflito = (d: Dados, r: Pick<Reserva, 'data' | 'horario' | 'zona'> & { id?: string }) =>
  d.reservas.find((x) => x.id !== r.id && x.estado === 'aceite' && x.data === r.data && x.horario === r.horario && chocam(x.zona, r.zona));

export type EstadoDia = 'livre' | 'cheio' | 'bloqueado' | 'fechado' | 'fora';
export const estadoDia = (d: Dados, data: string): EstadoDia => {
  const h = hoje();
  if (data < somaDias(h, REGRAS.antecedenciaMinimaDias) || data > somaAnos(h, REGRAS.mesesParaFrente / 12)) return 'fora';
  if (deIso(data).getDay() === REGRAS.diaFechado) return 'fechado';
  if (data in d.bloqueios) return 'bloqueado';
  const haVaga = HORARIOS.some((x) => (['setas', 'bilhar'] as ZonaId[]).some((zona) => !conflito(d, { data, horario: x.id, zona })));
  return haVaga ? 'livre' : 'cheio';
};

export const realizada = (r: Reserva) => r.estado === 'aceite' && r.data < hoje();

export interface Lembrete { chave: string; ultima: Reserva; aniversario: string; envio: string; estado: 'enviado' | 'enviar' | 'agendado' | 'marcou' }

/** Um lembrete por cliente, contado a partir do último evento realizado. Repete-se todos os anos. */
export const lembretes = (d: Dados): Lembrete[] => {
  const h = hoje();
  const ultimas = new Map<string, Reserva>();
  for (const r of d.reservas) {
    const k = r.email.trim().toLowerCase();
    const u = ultimas.get(k);
    if (realizada(r) && (!u || r.data > u.data)) ultimas.set(k, r);
  }
  return [...ultimas]
    .filter(([, r]) => r.lembrete)
    .map(([email, ultima]) => {
      let anos = 1;
      while (somaAnos(ultima.data, anos) < h) anos++;
      const aniversario = somaAnos(ultima.data, anos);
      const envio = somaDias(aniversario, -d.diasAntes);
      const chave = `${email}|${aniversario}`;
      const jaMarcou = d.reservas.some((r) => r.email.trim().toLowerCase() === email && r.data >= h && (r.estado === 'aceite' || r.estado === 'pendente'));
      const estado = d.enviados.includes(chave) ? 'enviado' : jaMarcou ? 'marcou' : envio <= h ? 'enviar' : 'agendado';
      return { chave, ultima, aniversario, envio, estado } as Lembrete;
    })
    .sort((a, b) => a.envio.localeCompare(b.envio));
};

export const mensagemLembrete = (r: Reserva) =>
  `Olá, ${r.nome}! A ${dataMedia(r.data)} fizeste connosco um evento (${nomeTipo(r.tipo).toLowerCase()}). A data está a chegar outra vez. Queres voltar a marcar no ${LOCAL.nome}? Vê os dias livres no nosso site.`;
