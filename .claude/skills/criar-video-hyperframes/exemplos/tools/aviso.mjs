import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
// Procura a caixa do aviso (cor #10231b) nas capturas, em px CSS.
const b = await chromium.launch(); const p = await b.newPage();
for (const n of ['d-pedidos1', 'd-cal2']) {
  const r = await p.evaluate(async (src) => { const i = new Image(); i.src = src; await i.decode(); const c = document.createElement('canvas'); c.width = i.width / 3; c.height = i.height / 3; const x = c.getContext('2d'); x.drawImage(i, 0, 0, c.width, c.height); const d = x.getImageData(0, 0, c.width, c.height).data; let best = null;
    for (let y = 150; y < c.height; y++) { let run = 0, s = 0; for (let k = 0; k < c.width; k++) { const o = (y * c.width + k) * 4; const m = Math.abs(d[o] - 16) < 6 && Math.abs(d[o + 1] - 35) < 6 && Math.abs(d[o + 2] - 27) < 6; if (m) { if (!run) s = k; run++; if (run > 300) { best ??= { x: s, y0: y }; best.y1 = y; best.w = Math.max(best.w || 0, run); best.x = Math.min(best.x, s); } } else run = 0; } } return best; }, 'data:image/png;base64,' + readFileSync(`assets/cap/${n}.png`).toString('base64'));
  console.log(n, JSON.stringify(r));
}
await b.close();
