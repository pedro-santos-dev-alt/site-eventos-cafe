const p2 = (n: number) => String(n).padStart(2, '0');
/** Datas em texto "aaaa-mm-dd", sempre na hora local. */
export const iso = (d: Date) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
export const deIso = (s: string) => {
  const [a, m, d] = s.split('-').map(Number);
  return new Date(a, m - 1, d);
};
export const hoje = () => iso(new Date());
export const somaDias = (s: string, n: number) => {
  const d = deIso(s);
  d.setDate(d.getDate() + n);
  return iso(d);
};
/** 29 de fevereiro passa a 28 nos anos comuns. */
export const somaAnos = (s: string, n: number) => {
  const d = deIso(s);
  const ultimo = new Date(d.getFullYear() + n, d.getMonth() + 1, 0).getDate();
  return iso(new Date(d.getFullYear() + n, d.getMonth(), Math.min(d.getDate(), ultimo)));
};
export const diasEntre = (a: string, b: string) => Math.round((deIso(b).getTime() - deIso(a).getTime()) / 864e5);
const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('pt-PT', o);
const longa = f({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const media = f({ day: 'numeric', month: 'long', year: 'numeric' });
const mes = f({ month: 'long', year: 'numeric' });
const maiuscula = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export const dataLonga = (s: string) => maiuscula(longa.format(deIso(s)));
export const dataMedia = (s: string) => media.format(deIso(s));
export const nomeMes = (d: Date) => maiuscula(mes.format(d));
export const DIAS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
/** Células do mês, a começar à segunda-feira. */
export const grelhaMes = (d: Date): (string | null)[] => {
  const a = d.getFullYear(), m = d.getMonth();
  const vazios = (new Date(a, m, 1).getDay() + 6) % 7;
  const n = new Date(a, m + 1, 0).getDate();
  return [...Array<null>(vazios).fill(null), ...Array.from({ length: n }, (_, i) => iso(new Date(a, m, i + 1)))];
};
