import { Bola, BolaForma } from './Bola';

const NUM = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
const pt = (r: number, g: number) => { const a = ((g - 90) * Math.PI) / 180; return `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`; };
const setor = (r1: number, r2: number, i: number) => {
  const a = i * 18 - 9, b = a + 18;
  return `M${pt(r1, a)}A${r1} ${r1} 0 0 1 ${pt(r1, b)}L${pt(r2, b)}A${r2} ${r2} 0 0 0 ${pt(r2, a)}Z`;
};

const Seta = ({ x, y, cor }: { x: number; y: number; cor: string }) => (
  <g transform={`translate(${x} ${y}) rotate(-32)`}>
    <path d="M6 10L92 16" stroke="#000" strokeWidth="6" opacity=".22" />
    <path d="M0 0H24" stroke="#cfd6d2" strokeWidth="2.5" /><path d="M22-3.5H52V3.5H22Z" fill="#8d9a93" /><path d="M52-1.8H74V1.8H52Z" fill="#10231b" />
    <path d="M70 0L82-15H106L96 0 106 15H82Z" fill={cor} /><path d="M70 0H96L106 15H82Z" opacity=".25" />
  </g>
);

export const Alvo = () => (
  <svg viewBox="-125 -125 250 250" aria-hidden="true" className="alvo">
    <circle r="122" fill="#17191a" />
    {NUM.map((n, i) => {
      const par = i % 2 === 0;
      const a = ((i * 18 - 90) * Math.PI) / 180;
      return (
        <g key={n}>
          <path d={setor(8, 98, i)} fill={par ? '#17191a' : '#f1e4c3'} />
          <path d={setor(54, 61, i)} fill={par ? '#d62839' : '#0f8a5c'} />
          <path d={setor(91, 98, i)} fill={par ? '#d62839' : '#0f8a5c'} />
          <text x={Math.cos(a) * 109} y={Math.sin(a) * 109 + 5} textAnchor="middle" fontSize="14" fontWeight="600" fill="#fff">{n}</text>
        </g>
      );
    })}
    <circle r="11" fill="#0f8a5c" /><circle r="5" fill="#d62839" />
    <Seta x={2} y={-1} cor="#ffc629" /><Seta x={-6} y={-58} cor="#fff" /><Seta x={24} y={50} cor="#ffc629" />
  </svg>
);

export const MesaPequena = () => (
  <svg viewBox="0 0 400 230" aria-hidden="true">
    <rect x="8" y="14" width="384" height="212" rx="20" fill="#000" opacity=".2" />
    <rect x="4" y="4" width="384" height="212" rx="20" fill="#5a2f16" /><rect x="24" y="24" width="344" height="172" rx="4" fill="#0f7a51" /><path d="M24 24H368V34H24Z" fill="#043d29" opacity=".5" />
    {[[26, 26], [196, 22], [366, 26], [26, 194], [196, 198], [366, 194]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="13" fill="#0a0f0c" />)}
    {[[1, 250, 110], [10, 276, 95], [3, 276, 125], [12, 302, 80], [8, 302, 110], [5, 302, 140]].map(([n, x, y]) => <g key={n} transform={`translate(${x} ${y}) scale(.27)`}><ellipse cx="12" cy="16" rx="52" ry="48" opacity=".3" /><BolaForma n={n} /></g>)}
    <path d="M10 141L120 114" stroke="#e0b277" strokeWidth="6" strokeLinecap="round" />
    <circle cx="144" cy="108" r="13.5" fill="#fff" />
  </svg>
);

export const Balcao = () => (
  <svg viewBox="0 0 400 230" aria-hidden="true">
    <path d="M0 176H400V230H0Z" fill="#5a2f16" /><path d="M0 164H400V180H0Z" fill="#8a4f28" />
    <ellipse cx="116" cy="162" rx="78" ry="10" fill="#e9efec" /><path d="M54 154C54 104 178 104 178 154Z" fill="#e6a23c" /><path d="M120 117C156 118 178 130 178 154H136Z" fill="#c9812a" />
    <path d="M50 152H182L176 160H56Z" fill="#6bb04a" /><path d="M54 158H178V163H54Z" fill="#c9812a" />
    <path d="M236 60H296L288 164H244Z" fill="#fff" opacity=".35" /><path d="M239 84H293L287 160H245Z" fill="#f4a800" /><path d="M270 84H293L287 160H272Z" fill="#d88b00" /><path d="M234 84C230 58 248 64 252 56 260 44 276 48 280 56 298 52 302 70 296 84Z" fill="#fff" />
    <g transform="translate(346 142)"><path d="M-22-18H22L18 20H-18Z" fill="#fff" /><path d="M20-10C36-12 36 10 18 8" fill="none" stroke="#fff" strokeWidth="5" /><ellipse cy="-18" rx="22" ry="5" fill="#4a2713" /><g className="vapor"><path d="M-7-30C-13-40-1-46-7-58M7-30C1-40 13-46 7-58" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".7" /></g></g>
  </svg>
);

/** Cena 1: calendário de bolas. */
export const CenaCalendario = () => (
  <svg viewBox="0 0 420 320" aria-hidden="true">
    <rect x="22" y="30" width="376" height="270" rx="16" fill="#000" opacity=".15" /><rect x="14" y="20" width="376" height="270" rx="16" fill="#5a2f16" /><rect x="30" y="36" width="344" height="238" rx="4" fill="#0b6e4a" />
    {Array.from({ length: 15 }, (_, i) => {
      const x = 74 + (i % 5) * 64, y = 84 + Math.floor(i / 5) * 72;
      return i === 7 ? <g key={i} transform={`translate(${x} ${y})`}><circle r="36" fill="none" stroke="#fff" strokeWidth="5" /><g className="pul"><g transform="scale(.56)"><BolaForma n={8} /></g></g></g>
        : i === 3 || i === 11 ? <circle key={i} cx={x} cy={y} r="24" fill="#0a0f0c" />
        : <g key={i} transform={`translate(${x} ${y}) scale(.46)`}><BolaForma n={i + 1} /></g>;
    })}
  </svg>
);
/** Cena 2: resposta no telemóvel. */
export const CenaResposta = () => (
  <svg viewBox="0 0 420 320" aria-hidden="true">
    <rect x="128" y="12" width="184" height="330" rx="28" fill="#000" opacity=".2" /><rect x="118" y="4" width="184" height="330" rx="28" fill="#10231b" /><rect x="128" y="16" width="164" height="320" rx="18" fill="#e6f2ec" />
    <path d="M128 34a18 18 0 0 1 18-18h128a18 18 0 0 1 18 18v26H128Z" fill="#0b6e4a" /><circle cx="152" cy="40" r="11" fill="#ffc629" /><rect x="172" y="35" width="70" height="9" rx="4" fill="#fff" />
    <g className="bal"><rect x="52" y="96" width="230" height="88" rx="16" fill="#fff" /><circle cx="88" cy="140" r="20" fill="#0f8a5c" /><path d="M79 140l7 7 13-14" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><text x="120" y="135" fontSize="18" fontWeight="600" fill="#10231b">Pedido aceite</text><text x="120" y="158" fontSize="14" fill="#10231b">Até sábado às 15:00</text></g>
    <rect x="170" y="206" width="108" height="42" rx="14" fill="#bfe3d1" /><text x="188" y="233" fontSize="15" fontWeight="500" fill="#10231b">Lá estarei!</text>
  </svg>
);
/** Cena 3: folha do calendário um ano depois. */
export const CenaLembrete = () => (
  <svg viewBox="0 0 420 320" aria-hidden="true">
    <g transform="rotate(-7 140 170)"><rect x="42" y="60" width="180" height="200" rx="14" fill="#cfe0d7" /><path d="M42 74a14 14 0 0 1 14-14h152a14 14 0 0 1 14 14v32H42Z" fill="#7d1f2f" /><text x="132" y="91" fontSize="20" fontWeight="600" fill="#fff" textAnchor="middle">Março 2026</text><text x="132" y="205" fontSize="84" fontWeight="800" fill="#10231b" textAnchor="middle">14</text></g>
    <g transform="rotate(5 290 170)"><rect x="200" y="54" width="190" height="212" rx="14" fill="#000" opacity=".2" /><rect x="192" y="44" width="190" height="212" rx="14" fill="#fff" /><path d="M192 58a14 14 0 0 1 14-14h162a14 14 0 0 1 14 14v34H192Z" fill="#d62839" /><text x="287" y="76" fontSize="21" fontWeight="600" fill="#fff" textAnchor="middle">Março 2027</text><text x="287" y="196" fontSize="90" fontWeight="800" fill="#10231b" textAnchor="middle">14</text></g>
    <g className="gir" ><path d="M352 28c-22 0-32 16-32 36v18l-9 14h82l-9-14V64c0-20-10-36-32-36Z" fill="#ffc629" /><path d="M352 28c22 0 32 16 32 36v18l9 14h-26Z" fill="#e0a400" /><circle cx="352" cy="102" r="9" fill="#ffc629" /></g>
  </svg>
);
export { Bola };
