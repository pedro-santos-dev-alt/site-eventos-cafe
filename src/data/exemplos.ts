import { REGRAS } from './local';
import { deIso, hoje, somaAnos, somaDias } from '../utils/datas';
import type { Dados, Reserva } from '../utils/reservas';

// Reservas fictícias, criadas a partir da data de hoje para a demonstração parecer sempre atual.
const aberto = (s: string) => (deIso(s).getDay() === REGRAS.diaFechado ? somaDias(s, -1) : s);

export const dadosExemplo = (): Dados => {
  const h = hoje();
  const anoPassado = somaAnos(h, -1);
  let n = 0;
  const r = (letra: string, data: string, x: Partial<Reserva>): Reserva => ({
    id: `ex-${++n}`, tipo: 'aniversario', data: aberto(data), horario: 'tarde', zona: 'bilhar', pacote: 'lanche', pessoas: 10,
    nome: `Cliente ${letra}`, email: `cliente.${letra.toLowerCase()}@example.com`,
    telefone: `910 000 0${String(letra.charCodeAt(0) - 64).padStart(2, '0')}`,
    porEmail: true, porWhatsapp: true, lembrete: true, notas: '', estado: 'aceite', exemplo: true, ...x,
  });
  return {
    reservas: [
      r('A', somaDias(h, 12), { estado: 'pendente', pessoas: 12, notas: 'Levamos o bolo. Podemos usar o frigorífico?' }),
      r('B', somaDias(h, 16), { estado: 'pendente', tipo: 'amigos', horario: 'noite', zona: 'setas', pacote: 'espaco', pessoas: 8, porEmail: false }),
      r('C', somaDias(h, 33), { estado: 'pendente', tipo: 'empresa', horario: 'noite', zona: 'tudo', pacote: 'jantar', pessoas: 30, porWhatsapp: false }),
      r('D', somaDias(h, 9), { zona: 'setas', pessoas: 14 }),
      r('E', somaDias(h, 16), { tipo: 'torneio', horario: 'noite', zona: 'setas', pacote: 'espaco', pessoas: 16 }),
      r('F', somaDias(h, 24), { tipo: 'empresa', horario: 'noite', zona: 'tudo', pacote: 'jantar', pessoas: 35 }),
      r('G', somaDias(anoPassado, 28), { pessoas: 11 }),
      r('H', somaDias(anoPassado, 75), { tipo: 'amigos', horario: 'noite', pacote: 'espaco', pessoas: 6 }),
      r('I', somaDias(anoPassado, 150), { zona: 'setas', pacote: 'jantar', pessoas: 15 }),
      r('D', somaDias(anoPassado, 10), { zona: 'setas', pessoas: 13 }),
      r('J', somaDias(h, -40), { tipo: 'empresa', zona: 'tudo', pacote: 'jantar', pessoas: 28, lembrete: false }),
      r('K', somaDias(h, -61), { estado: 'cancelada', horario: 'noite' }),
      r('L', somaDias(h, -82), { estado: 'recusada', tipo: 'torneio', zona: 'tudo', pessoas: 40 }),
    ],
    bloqueios: { [somaDias(h, 20)]: 'Manutenção (exemplo)' },
    enviados: [],
    diasAntes: REGRAS.lembreteDiasAntes,
  };
};
