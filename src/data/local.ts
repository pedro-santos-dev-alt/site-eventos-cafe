// DADOS GENÉRICOS. Tudo neste ficheiro é provisório e tem de ser confirmado com o dono do café.

export const LOCAL = {
  nome: 'Nome do Café',
  email: null as string | null,
  telefone: null as string | null,
  morada: null as string | null,
};

export const REGRAS = {
  /** 0 = domingo, 1 = segunda, ... */
  diaFechado: 1,
  antecedenciaMinimaDias: 2,
  mesesParaFrente: 12,
  /** Dias antes de fazer um ano do último evento. */
  lembreteDiasAntes: 30,
};

export type ZonaId = 'setas' | 'bilhar' | 'tudo';
export type HorarioId = 'tarde' | 'noite';
export type TipoId = 'aniversario' | 'amigos' | 'empresa' | 'torneio' | 'outro';
export type PacoteId = 'espaco' | 'lanche' | 'jantar';

export const ZONAS: { id: ZonaId; nome: string; max: number }[] = [
  { id: 'setas', nome: 'Zona das setas', max: 16 },
  { id: 'bilhar', nome: 'Zona do bilhar', max: 12 },
  { id: 'tudo', nome: 'Café inteiro', max: 40 },
];

export const HORARIOS: { id: HorarioId; nome: string; horas: string }[] = [
  { id: 'tarde', nome: 'Tarde', horas: '15:00 às 18:00' },
  { id: 'noite', nome: 'Noite', horas: '20:00 às 23:00' },
];

export const TIPOS: { id: TipoId; nome: string; texto: string }[] = [
  { id: 'aniversario', nome: 'Aniversário', texto: 'Traz o bolo e os amigos. A zona fica reservada para o teu grupo.' },
  { id: 'amigos', nome: 'Encontro de amigos', texto: 'Uma noite de bilhar ou setas com a mesa já garantida.' },
  { id: 'empresa', nome: 'Convívio de empresa', texto: 'Junta a equipa fora do trabalho, à volta de um jogo.' },
  { id: 'torneio', nome: 'Torneio', texto: 'Setas ou bilhar entre o teu grupo, com o espaço por tua conta.' },
  { id: 'outro', nome: 'Outro evento', texto: 'Tens outra ideia? Explica no pedido o que queres fazer.' },
];

export const PACOTES: { id: PacoteId; nome: string; preco: number; texto: string }[] = [
  { id: 'espaco', nome: 'Só o espaço', preco: 5, texto: 'Zona reservada durante 3 horas' },
  { id: 'lanche', nome: 'Com lanche', preco: 10, texto: 'Zona reservada, salgados e bebida' },
  { id: 'jantar', nome: 'Com jantar', preco: 16, texto: 'Zona reservada, prato e bebida' },
];

const nomeDe = <T extends { id: string; nome: string }>(l: T[]) => (id: string) => l.find((x) => x.id === id)?.nome ?? id;
export const nomeZona = nomeDe(ZONAS);
export const nomeTipo = nomeDe(TIPOS);
export const nomePacote = nomeDe(PACOTES);
export const textoHorario = (id: HorarioId) => HORARIOS.find((h) => h.id === id)?.horas ?? id;
