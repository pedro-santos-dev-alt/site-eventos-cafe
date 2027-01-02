// Grava a mesa de bilhar verdadeira do site, frame a frame, com um relógio controlado (60 fps).
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
// Endereço da demonstração a filmar, por exemplo: DEMO_URL=http://localhost:4173/
const URL_ = process.env.DEMO_URL;
if (!URL_) throw new Error('Define DEMO_URL com o endereço da demonstração.');
const FPS = 60;
const gravar = async (nome, { w, h, dsf, n, limpa, forca = 1, solta = 55 }) => {
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dsf, colorScheme: 'light', locale: 'pt-PT', timezoneId: 'Europe/Lisbon' });
  const p = await c.newPage(); await p.goto(URL_);
  await p.addStyleTag({ content: '.saltar{display:none!important}.taco{transition:none!important}' + (limpa ? `.demo,.barra,.desce,.mesa-botoes{display:none!important}.entrada{min-height:${h}px!important}.entrada-texto{visibility:hidden}` : '') });
  await p.evaluate(async () => { document.documentElement.dataset.theme = 'light'; await document.fonts.ready; dispatchEvent(new Event('resize')); });
  await p.waitForTimeout(600);
  await p.evaluate(() => {
    let fila = [], agora = performance.now(), id = 0;
    performance.now = () => agora;
    window.requestAnimationFrame = (f) => { fila.push([++id, f]); return id; };
    window.cancelAnimationFrame = (k) => { fila = fila.filter((x) => x[0] !== k); };
    window.__passo = (ms) => { agora += ms; const q = fila; fila = []; q.forEach(([, f]) => f(agora)); };
    window.__bolas = () => [...document.querySelectorAll('.mesa > g')].filter((g) => g.querySelector('ellipse')).map((g) => { const m = g.getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)\)/); return m.slice(1).map(Number); });
  });
  const bs = await p.evaluate(() => window.__bolas()); const caixa = await p.locator('.mesa').boundingBox();
  const br = bs[0], alvo = bs[1]; const r = br[2] * 50;
  let dx = alvo[0] - br[0] + r * 0.12, dy = alvo[1] - br[1]; const d = Math.hypot(dx, dy); dx /= d; dy /= d;
  const X = caixa.x + br[0], Y = caixa.y + br[1];
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-crf', '12', '-preset', 'veryfast', '-g', '15', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', `assets/cap/${nome}.mp4`]);
  const fim = new Promise((ok) => ff.on('close', ok));
  const reg = [];
  await p.mouse.move(X, Y); await p.mouse.down();
  for (let i = 0; i < n; i++) {
    if (i < solta) { const q = Math.min(1, i / (solta - 8)); const e = 0.18 + 0.82 * (1 - Math.pow(1 - q, 3)); await p.mouse.move(X - dx * 130 * e * forca, Y - dy * 130 * e * forca); }
    if (i === solta) await p.mouse.up();
    if (i > solta) await p.evaluate((ms) => window.__passo(ms), 1000 / FPS);
    reg.push(await p.evaluate(() => window.__bolas()));
    const img = await p.screenshot({ type: 'jpeg', quality: 97 });
    if (!ff.stdin.write(img)) await new Promise((k) => ff.stdin.once('drain', k));
  }
  ff.stdin.end(); await fim; await b.close();
  // Choques: mudança brusca de velocidade; buracos: escala passa a zero.
  const ev = [];
  for (let i = 2; i < n; i++) { let m = 0, buraco = false; for (let k = 0; k < 16; k++) { const [a, bb, cc] = [reg[i - 2][k], reg[i - 1][k], reg[i][k]]; if (!cc[2] && bb[2]) buraco = true; if (cc[2] && bb[2] && a[2]) m = Math.max(m, Math.hypot(cc[0] - 2 * bb[0] + a[0], cc[1] - 2 * bb[1] + a[1]) / r); } if (m > 0.12 || buraco) ev.push({ t: +(i / FPS).toFixed(3), f: +Math.min(1, m).toFixed(2), buraco }); }
  writeFileSync(`assets/cap/${nome}.json`, JSON.stringify(ev)); console.log(nome, ev.length, JSON.stringify(ev.slice(0, 6)), 'buracos', ev.filter((x) => x.buraco).length);
};
await Promise.all([
  gravar('mesa-tel', { w: 400, h: 820, dsf: 2.7, n: 480 }),
  gravar('mesa-pc', { w: 1280, h: 800, dsf: 1.5, n: 330 }),
  gravar('mesa-fim', { w: 360, h: 640, dsf: 3, n: 300, limpa: true }),
]);

