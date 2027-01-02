// Música original a 120 BPM e efeitos, gerados em código com semente fixa.
import { readFileSync, writeFileSync } from 'node:fs';
const SR = 48000, DUR = 60, N = SR * DUR, BEAT = 0.5;
let sem = 20261230;
const rnd = () => { sem = (sem + 0x6d2b79f5) | 0; let t = Math.imul(sem ^ (sem >>> 15), 1 | sem); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const ruido = () => rnd() * 2 - 1;
const faixa = () => [new Float32Array(N), new Float32Array(N)];
const nota = (m) => 440 * 2 ** ((m - 69) / 12);
const por = (f, t, dur, gen, g = 1, pan = 0) => {
  const i0 = Math.round(t * SR), n = Math.round(dur * SR), l = g * Math.cos((pan + 1) * Math.PI / 4) * 1.414, r = g * Math.sin((pan + 1) * Math.PI / 4) * 1.414;
  for (let i = 0; i < n; i++) { const k = i0 + i; if (k < 0 || k >= N) continue; const v = gen(i / SR, i); f[0][k] += v * l; f[1][k] += v * r; }
};
// Filtros simples com estado.
const passaAlto = (fc) => { const a = Math.exp(-2 * Math.PI * fc / SR); let x1 = 0, y = 0; return (x) => { y = a * (y + x - x1); x1 = x; return y; }; };
const passaBaixo = (fc) => { let y = 0; return (x, f = fc) => { y += (1 - Math.exp(-2 * Math.PI * f / SR)) * (x - y); return y; }; };
const banda = (q) => { let lo = 0, bd = 0; return (x, f) => { const c = 2 * Math.sin(Math.PI * Math.min(f, 9000) / SR); lo += c * bd; const hi = x - lo - q * bd; bd += c * hi; return bd; }; };

/* ---------- Música ---------- */
const bat = faixa(), baixo = faixa(), teclas = faixa(), sopro = faixa();
const bombo = (t, g = 1) => { let f = 0; por(bat, t, 0.32, (s) => { f += (48 + 110 * Math.exp(-s * 38)) / SR; return Math.sin(2 * Math.PI * f) * Math.exp(-s * 11) + (s < 0.004 ? 0.35 * ruido() : 0); }, 0.95 * g); };
const palma = (t, g = 1) => { const h = passaAlto(900), b = banda(0.7); por(bat, t, 0.24, (s) => { const e = Math.exp(-s * 24) + 0.7 * Math.exp(-Math.abs(s - 0.012) * 300) + 0.6 * Math.exp(-Math.abs(s - 0.024) * 300); return b(h(ruido()), 1700) * e * 0.62 + Math.sin(2 * Math.PI * 190 * s) * Math.exp(-s * 32) * 0.35; }, g, 0.05); };
const prato = (t, g = 1, ab = false) => { const h = passaAlto(7500); por(bat, t, ab ? 0.26 : 0.06, (s) => h(ruido()) * Math.exp(-s * (ab ? 14 : 70)), 0.26 * g, 0.25); };
const estalo = (t, g = 1) => { const b = banda(0.35); por(bat, t, 0.12, (s) => b(ruido(), 2300) * Math.exp(-s * 55), 0.75 * g, -0.2); };
const congas = (t, m, g = 1) => { let f = 0; por(bat, t, 0.22, (s) => { f += nota(m) * (1 + 0.25 * Math.exp(-s * 60)) / SR; return Math.sin(2 * Math.PI * f) * Math.exp(-s * 17); }, 0.3 * g, -0.35); };
const bx = (t, m, d, g = 1) => { const lp = passaBaixo(700); let f = 0; por(baixo, t, d + 0.05, (s) => { f = (f + nota(m) / SR) % 1; const e = Math.min(1, s / 0.004) * (s > d ? Math.exp(-(s - d) * 90) : 1) * Math.exp(-s * 1.6); const saw = 2 * f - 1; return (0.55 * lp(saw + 0.6 * Math.sign(saw), 260 + 1700 * Math.exp(-s * 16)) + 0.55 * Math.sin(2 * Math.PI * f)) * e; }, 0.55 * g); };
// Piano elétrico por modulação de frequência.
const piano = (t, m, d, g = 1, pan = 0) => { const f = nota(m); por(teclas, t, d + 0.3, (s) => { const e = Math.min(1, s / 0.003) * Math.exp(-s * 2.6) * (s > d ? Math.exp(-(s - d) * 18) : 1); const mod = Math.sin(2 * Math.PI * f * s) * 1.5 * Math.exp(-s * 5) + Math.sin(2 * Math.PI * f * 14 * s) * 0.14 * Math.exp(-s * 26); return Math.sin(2 * Math.PI * f * s + mod) * e * (1 + 0.12 * Math.sin(2 * Math.PI * 5.2 * s)); }, 0.17 * g, pan); };
// Metais curtos para as pontuações.
const metal = (t, ms, d, g = 1) => ms.forEach((m, k) => { const lp = passaBaixo(1500); let a = 0, b = 0; por(sopro, t, d + 0.12, (s) => { a = (a + nota(m) / SR) % 1; b = (b + nota(m) * 1.006 / SR) % 1; const e = Math.min(1, s / 0.018) * (s > d ? Math.exp(-(s - d) * 45) : 1); return lp((2 * a - 1 + 2 * b - 1) * 0.5, 500 + 3300 * Math.min(1, s / 0.05) * Math.exp(-s * 3)) * e; }, 0.13 * g, (k - 1) * 0.35); });

// Progressão em ré menor dórico, 1 acorde por compasso (2 s): Dm9, G13, Bbmaj7, A7.
const AC = [
  { b: 38, a: [60, 64, 65, 69] }, { b: 43, a: [59, 64, 65, 69] }, { b: 34, a: [57, 60, 62, 65] }, { b: 45, a: [55, 61, 64, 67] },
];
const comp = 30;
for (let c = 0; c < comp; c++) {
  const t0 = c * 4 * BEAT, k = AC[c % 4], q = (x) => t0 + x * BEAT + (Math.abs((x * 2) % 1) > 0.01 ? 0.018 : 0);
  if (c === 0) { // estalos, tacada no 2.º tempo, viragem
    estalo(0, 0.9); estalo(0.5, 0.9); bx(0, 38, 0.2, 0.7); bx(0.5, 41, 0.2, 0.7); metal(1.0, [62, 65, 69], 0.12, 1); bombo(1.0, 0.9);
    [1.25, 1.375, 1.5, 1.625, 1.75, 1.875].forEach((t, i) => (i % 2 ? palma(t, 0.35 + i * 0.1) : congas(t, 57 + i * 2, 1.2)));
    continue;
  }
  const calma = c === 14 || c === 23;             // "Falta o café aceitar" e entrada do lembrete
  const parte = c >= 17 && c < 23 ? 'dono' : c >= 24 && c < 26 ? 'lembrete' : 'cheio';
  const fim = c === 29;
  if (fim) { // último compasso: tacada final em 58,5
    bombo(58.0, 0.9); metal(58.0, [62, 65, 69], 0.1, 0.9); estalo(58.25, 0.8);
    bombo(58.5, 1.1); metal(58.5, [62, 65, 69, 74], 0.5, 1.25); [62, 65, 69, 72, 76].forEach((m, i) => piano(58.5, m, 1.2, 1.1, (i - 2) * 0.2)); bx(58.5, 38, 1.2, 1.1); prato(58.5, 1.6, true);
    continue;
  }
  // Bateria
  if (!calma) { [0, 1.5, 2, ...(c % 2 ? [3.5] : [])].forEach((x) => bombo(q(x), x === 1.5 || x === 3.5 ? 0.7 : 1)); [1, 3].forEach((x) => palma(q(x), parte === 'lembrete' ? 0.6 : 0.9)); }
  else { bombo(t0, 0.9); [1, 2, 3].forEach((x) => estalo(q(x), 0.8)); }
  for (let x = 0; x < 4; x += 0.5) prato(q(x), (x % 1 ? 0.95 : 0.6) * (calma ? 0.6 : 1), x === 3.5 && c % 2 === 1);
  if (parte !== 'lembrete') [[0.75, 62], [1.75, 57], [2.5, 62], [2.75, 62], [3.75, 57]].forEach(([x, m]) => congas(t0 + x * BEAT, m, 0.8));
  // Baixo a andar
  const linha = parte === 'dono' ? [[0, 0], [0.75, 0], [1.5, 7], [2, 12], [2.75, 10], [3.5, 7]] : [[0, 0], [0.5, 12], [1.5, 0], [2, 7], [2.5, 10], [3, 12], [3.5, 11 - 12]];
  if (calma) bx(t0, k.b, 1.6, 0.9); else linha.forEach(([x, d]) => bx(q(x), k.b + d, 0.17, x === 0 ? 1.05 : 0.85));
  // Teclas em contratempo
  (calma ? [[0, 1.6]] : parte === 'lembrete' ? [[0, 0.8], [2, 0.8]] : [[0.5, 0.16], [1.5, 0.3], [2.5, 0.16], [3.5, 0.2]]).forEach(([x, d]) => k.a.forEach((m, i) => piano(q(x), m, d, 1, (i - 1.5) * 0.28)));
  // Melodia curta e metais
  if (c >= 9 && c < 15 && c !== 14) [[0, 74], [0.75, 72], [1.5, 69], [2.5, 72], [3, c % 2 ? 67 : 74]].forEach(([x, m]) => piano(q(x), m, 0.2, 0.95, 0.3));
  if (parte === 'lembrete' || c === 26 || c === 27) [[0.5, 76], [1, 74], [2, 72], [3, 69]].forEach(([x, m]) => piano(q(x), m, 0.4, 0.95, -0.25));
  if ([1, 5, 9, 17, 21, 27].includes(c)) metal(t0, k.a.slice(1), 0.1, 1);
  if ([4, 8, 16, 20, 26].includes(c)) { metal(q(2.5), k.a.slice(1), 0.08, 0.8); metal(q(3), k.a.slice(1).map((m) => m + 2), 0.12, 0.9); }
}
// Mistura com pequeno espaço (atrasos curtos nas teclas e metais) e compressão suave.
const mus = faixa();
for (let c = 0; c < 2; c++) for (let i = 0; i < N; i++) {
  const eco = (f, ms, g) => { const k = i - Math.round(ms * SR / 1000); return k >= 0 ? f[1 - c][k] * g : 0; };
  const v = bat[c][i] * 0.72 + baixo[c][i] * 0.62 + teclas[c][i] + eco(teclas, 187, 0.2) + eco(teclas, 375, 0.1) + sopro[c][i] + eco(sopro, 93, 0.18);
  mus[c][i] = Math.tanh(v * 1.25) * 0.8;
}
const saida = (f, t0, t1) => { for (let i = Math.round(t0 * SR); i < N; i++) { const g = Math.max(0, 1 - (i / SR - t0) / (t1 - t0)); f[0][i] *= g; f[1][i] *= g; } };
saida(mus, 59.3, 59.98);

/* ---------- Efeitos ---------- */
const ALVO = -20; // nível médio de cada efeito, em dB
const ef = faixa(), lista = [];
// Cada efeito é normalizado pelo RMS da sua parte ativa.
const efeito = (nome, t, dur, gen, db = ALVO, pan = 0) => {
  const n = Math.round(dur * SR), b = new Float32Array(n); let pico = 0;
  for (let i = 0; i < n; i++) { b[i] = gen(i / SR); pico = Math.max(pico, Math.abs(b[i])); }
  let e = 0, k = 0; for (const v of b) if (Math.abs(v) > pico * 0.1) { e += v * v; k++; }
  const g = 10 ** (db / 20) / Math.sqrt(e / k); por(ef, t, dur, (s, i) => b[i] ?? 0, g, pan); lista.push({ nome, t: +t.toFixed(3), db });
};
const vuuh = (t, d = 0.45, sobe = true, pan = 0) => { const b = banda(0.5); efeito('whoosh', t, d, (s) => { const x = s / d; return b(ruido(), sobe ? 350 + 2600 * x * x : 2900 - 2300 * x) * Math.sin(Math.PI * Math.min(1, x)) ** 1.6; }, -20, pan); };
let var_ = 0;
const pop = (t, pan = 0) => { const v = [1, 1.12, 0.92][var_++ % 3]; let f = 0; efeito('pop', t, 0.11, (s) => { f += (300 + 520 * Math.exp(-s * 45)) * v / SR; return Math.sin(2 * Math.PI * f) * Math.exp(-s * 38) * Math.min(1, s / 0.002); }, -19, pan); };
const clique = (t) => { const b = banda(0.3), v = [1, 1.08, 0.95][var_++ % 3]; efeito('clique', t, 0.07, (s) => b(ruido(), 3100 * v) * (Math.exp(-s * 260) + 0.6 * Math.exp(-Math.abs(s - 0.045) * 420)), -18); };
const bolas = (t, f, db = -18) => { const v = 0.93 + rnd() * 0.16, b = banda(0.25); efeito('bolas', t, 0.09, (s) => (Math.sin(2 * Math.PI * 2650 * v * s) + 0.6 * Math.sin(2 * Math.PI * 4300 * v * s)) * Math.exp(-s * 85) + b(ruido(), 3600) * Math.exp(-s * 300) * 0.8, db, f); };
const taco = (t) => { let p = 0; efeito('taco', t, 0.12, (s) => { p += (150 + 500 * Math.exp(-s * 90)) / SR; return Math.sin(2 * Math.PI * p) * Math.exp(-s * 45) + ruido() * Math.exp(-s * 500) * 0.7; }, -18); };
const rolar = (t, d) => { const l = passaBaixo(420), h = passaAlto(90); efeito('rolar', t, d, (s) => h(l(ruido())) * Math.sin(Math.PI * s / d) * (1 + 0.4 * Math.sin(2 * Math.PI * 9 * s)), -21); };

const choques = (ficheiro, inicio, ate, saltaTaco = 0.94) => {
  const ev = JSON.parse(readFileSync(`assets/cap/${ficheiro}.json`)); let ult = -1;
  for (const e of ev) { if (e.t < saltaTaco || inicio + e.t > ate || e.t - ult < 0.03) continue; ult = e.t; bolas(inicio + e.t + 0.012, (rnd() - 0.5) * 0.8, e.f > 0.5 ? -18 : -22); }
};
taco(0.93); choques('mesa-tel', 0, 2.6);
vuuh(2.5, 0.6); vuuh(2.95, 0.5, false, -0.4); choques('mesa-pc', 2.5, 5);
vuuh(5.0, 0.5); rolar(6.7, 0.75);
[7.75, 7.95, 8.15].forEach((t, i) => bolas(t, i * 0.3 - 0.3, -20)); vuuh(8.6, 0.4, true, -0.4);
[9.0, 9.95, 10.95].forEach((t, i) => { vuuh(t, 0.32, false, [0.5, 0, -0.5][i]); pop(t + 0.2); }); vuuh(11.7, 0.5);
vuuh(12.95, 0.42); [13.72, 14.75, 15.75].forEach((t, i) => vuuh(t + 0.03, 0.4, i % 2 === 0)); clique(16.5); vuuh(16.55, 0.45);
[18.5, 20.5, 21.75, 23.0, 25.75].forEach(clique); bolas(18.52, 0.2, -20); [19.35, 23.75, 26.4].forEach((t) => vuuh(t, 0.5, false)); clique(27.5); pop(27.58);
vuuh(29.85, 0.7); vuuh(31.1, 0.5, false, 0.3); vuuh(32.3, 0.45); clique(34.0); pop(34.35); vuuh(35.9, 0.45, true, -0.5);
clique(37.0); vuuh(37.2, 0.6); clique(38.75); vuuh(38.95, 0.35, false, 0.5); clique(40.25); pop(40.85); vuuh(41.3, 0.45); pop(42.0); bolas(42.02, 0, -20); vuuh(42.8, 0.45, false); clique(43.35); vuuh(43.5, 0.45); clique(44.5); vuuh(44.65, 0.6, false);
clique(46.0); vuuh(46.2, 0.5); vuuh(47.2, 0.6, false, 0.3); clique(48.5); vuuh(48.8, 0.4); vuuh(50.5, 0.35, false, 0.5); pop(50.7); rolar(52.75, 0.75);
vuuh(53.6, 0.4, false, -0.4); pop(55.0); pop(56.0);
{ const ev = JSON.parse(readFileSync('assets/cap/mesa-fim.json')); let u = 9; for (const e of ev.filter((x) => x.t > 0.94 && x.t < 3.5).reverse()) { if (u - e.t < 0.04) continue; u = e.t; bolas(53 + 3.6 - e.t, (rnd() - 0.5) * 0.6, -21); } }
taco(58.43); choques('mesa-fim', 57.5, 59.9);

// Limitador comum às duas faixas, para a soma não passar de cerca de -1,9 dB.
{ const L = Math.round(SR * 0.003), alvo = new Float32Array(N).fill(1), TETO = 0.8;
  for (let i = 0; i < N; i++) { const p = Math.max(Math.abs(mus[0][i] + ef[0][i]), Math.abs(mus[1][i] + ef[1][i])); if (p > TETO) { const g = TETO / p; for (let k = Math.max(0, i - L); k <= Math.min(N - 1, i + L); k++) if (g < alvo[k]) alvo[k] = g; } }
  let g = 1; for (let i = 0; i < N; i++) { g = alvo[i] < g ? Math.max(alvo[i], g - 0.012) : Math.min(alvo[i], g + 0.0004); for (const f of [mus, ef]) { f[0][i] *= g; f[1][i] *= g; } } }

/* ---------- Ficheiros ---------- */
const gm = Number(process.argv[2] ?? 1), ge = Number(process.argv[3] ?? 1);
const wav = (nome, f, g) => {
  const b = Buffer.alloc(44 + N * 4); b.write('RIFF', 0); b.writeUInt32LE(36 + N * 4, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(N * 4, 40);
  let p = 0; for (let i = 0; i < N; i++) for (let c = 0; c < 2; c++) { const v = f[c][i] * g; p = Math.max(p, Math.abs(v)); b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v)) * 32767), 44 + i * 4 + c * 2); }
  writeFileSync(nome, b); console.log(nome, 'pico', (20 * Math.log10(p)).toFixed(1), 'dB');
};
wav('assets/musica.wav', mus, gm); wav('assets/efeitos.wav', ef, ge);
writeFileSync('assets/efeitos.json', JSON.stringify(lista)); console.log(lista.length, 'efeitos');

