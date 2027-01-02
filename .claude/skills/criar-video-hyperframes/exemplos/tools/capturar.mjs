// Capturas reais da demonstração. Telemóvel a 3x, computador a 3x.
import { chromium } from 'playwright';
import { writeFileSync } from 'node:fs';
// Endereço da demonstração a filmar, por exemplo: DEMO_URL=http://localhost:4173/
const URL_ = process.env.DEMO_URL;
if (!URL_) throw new Error('Define DEMO_URL com o endereço da demonstração.');
const out = 'assets/cap/';
const caixas = {};
const b = await chromium.launch();
const nova = async (w, h) => {
  const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 3, colorScheme: 'light', reducedMotion: 'reduce', locale: 'pt-PT', timezoneId: 'Europe/Lisbon' });
  const p = await c.newPage();
  p.on('pageerror', (e) => console.log('ERRO', e.message));
  await p.goto(URL_); await p.evaluate(() => { document.documentElement.dataset.theme = 'light'; }); await p.addStyleTag({ content: '.saltar{display:none!important}' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  return p;
};
// Caixa de um elemento relativa a uma origem (elemento ou janela), em px CSS.
const caixa = async (nome, loc, ref) => {
  const a = await loc.boundingBox(); const r = ref ? await ref.boundingBox() : { x: 0, y: 0 };
  caixas[nome] = { x: +(a.x - r.x).toFixed(1), y: +(a.y - r.y).toFixed(1), w: +a.width.toFixed(1), h: +a.height.toFixed(1) };
};
const preencher = async (p, sec, foto) => {
  await foto('m0');
  const dia = sec.getByRole('button', { name: /^sábado, 16 de janeiro.*livre/i });
  const D = (await dia.count()) ? dia : sec.locator('.dia.livre', { hasText: /^16$/ });
  await caixa('m-dia', D, sec); await caixa('m-cal', sec.locator('.mesa-cal'), sec); await caixa('m-campos', sec.locator('.campos'), sec);
  await D.click(); await foto('m1');
  const op = (t) => sec.locator('.opcao', { hasText: t });
  await caixa('m-tarde', op('Tarde'), sec); await op('Tarde').click(); await foto('m2');
  await caixa('m-setas', op('Zona das setas'), sec); await op('Zona das setas').click(); await foto('m3');
  await caixa('m-pessoas', sec.locator('#c-pessoas'), sec); await sec.locator('#c-pessoas').fill('12'); await sec.locator('#c-pessoas').blur(); await foto('m4');
  await sec.locator('#c-nome').fill('Cliente Exemplo'); await sec.locator('#c-telefone').fill('910 000 000'); await sec.locator('#c-email').fill('cliente@example.com'); await sec.locator('#c-email').blur(); await foto('m5');
  await caixa('m-lembrar', sec.locator('.lembrar'), sec); await sec.locator('.lembrar input').check(); await sec.locator('.lembrar input').blur(); await foto('m6');
  await caixa('m-enviar', sec.getByRole('button', { name: 'Enviar pedido' }), sec);
  await sec.getByRole('button', { name: 'Enviar pedido' }).click(); await p.waitForTimeout(150); await foto('m7');
  await caixa('m-feito', sec.locator('.feito'), sec);
};
const telemovel = async () => {
  const p = await nova(360, 780);
  await p.addStyleTag({ content: '.barra,.demo{position:static!important}' });
  const sec = p.locator('#marcar');
  await preencher(p, sec, (n) => sec.screenshot({ path: `${out}${n}.png`, animations: 'disabled' }));
  for (const [n, s] of [['c-setas', '.z-setas'], ['c-bilhar', '.z-bilhar'], ['c-bar', '.z-bar'], ['c-tudo', '.z-tudo']]) await p.locator(s).screenshot({ path: `${out}${n}.png`, animations: 'disabled' });
  await p.locator('.tipos').screenshot({ path: out + 'tipos.png', animations: 'disabled' }); const li = p.locator('.tipos li');
  for (let i = 0; i < 5; i++) { await li.nth(i).screenshot({ path: `${out}t${i}.png`, animations: 'disabled' }); await caixa(`t${i}`, li.nth(i), p.locator('.tipos')); }
};
const computador = async () => {
  const p = await nova(1280, 800);
  const foto = (n) => p.screenshot({ path: `${out}${n}.png`, animations: 'disabled' });
  await preencher(p, p.locator('#marcar'), async () => {});
  for (const k of Object.keys(caixas)) if (0) delete caixas[k];
  await p.evaluate(() => { location.hash = '#gestao'; }); await p.waitForTimeout(400); await p.evaluate(() => scrollTo(0, 0));
  await p.screenshot({ path: out + 'd-pedidos0.png', animations: 'disabled', fullPage: true });
  const art = p.locator('.pedido', { hasText: 'Cliente Exemplo' });
  await caixa('d-pedido', art); await caixa('d-aceitar', art.getByRole('button', { name: 'Aceitar' }));
  await art.getByRole('button', { name: 'Aceitar' }).click(); await p.waitForTimeout(100); await p.locator('.aviso p').screenshot({ path: out + 'd-aviso1.png', animations: 'disabled' }); await p.addStyleTag({ content: '.aviso{visibility:hidden}' }); await p.evaluate(() => scrollTo(0, 0)); await p.screenshot({ path: out + 'd-pedidos1.png', animations: 'disabled', fullPage: true }); await caixa('d-aviso', p.locator('.aviso p'));
  await caixa('d-linha', p.locator('.linhas li', { hasText: 'Cliente Exemplo' }));
  await p.locator('.linhas li', { hasText: 'Cliente Exemplo' }).screenshot({ path: `${out}d-linha.png`, animations: 'disabled' });
  const aba = (t) => p.locator('.g-topo nav button', { hasText: t });
  await aba('Calendário').click(); await p.getByRole('button', { name: 'Mês seguinte' }).click(); await p.mouse.move(2, 790); await p.evaluate(() => { document.activeElement.blur(); scrollTo(0, 0); }); await foto('d-cal0'); const guardar = () => p.evaluate(() => localStorage.getItem('demo-eventos-v1')); const antes = await guardar();
  const d = p.locator('.g-dia', { has: p.locator('b', { hasText: /^24$/ }) }); await caixa('d-dia', d); await d.click(); await p.mouse.move(2, 790); await foto('d-cal1');
  await caixa('d-bloquear', p.getByRole('button', { name: 'Bloquear dia' })); await caixa('d-grelha', p.locator('.g-grelha')); await caixa('d-aside', p.locator('aside'));
  await p.getByRole('button', { name: 'Bloquear dia' }).click(); await p.mouse.move(2, 790); await foto('d-cal2'); await p.addStyleTag({ content: '.aviso{visibility:visible!important}' }); await p.locator('.aviso p').screenshot({ path: out + 'd-aviso2.png', animations: 'disabled' }); await p.addStyleTag({ content: '.aviso{visibility:hidden!important}' });
  const depois = await guardar(); for (const [n, d] of [['n0', antes], ['n1', depois]]) { const q = await nova(360, 780); await q.evaluate((x) => localStorage.setItem('demo-eventos-v1', x), d); await q.reload(); await q.addStyleTag({ content: '.saltar{display:none!important}.barra,.demo{position:static!important}' }); await q.evaluate(() => { document.documentElement.dataset.theme = 'light'; }); await q.waitForTimeout(400); await q.locator('#marcar').screenshot({ path: out + n + '.png', animations: 'disabled' }); await q.close(); } await aba('Histórico').click(); await p.mouse.move(2, 790); await foto('d-hist0'); await caixa('d-procura', p.locator('#g-procura')); await caixa('d-estado', p.locator('#g-estado')); await caixa('d-tabela', p.locator('.tabela'));
  await p.locator('#g-estado').selectOption('realizado'); await p.locator('#g-estado').blur(); await foto('d-hist1');
  await aba('Lembretes').click(); await p.mouse.move(2, 790); await foto('d-lem0');
  const l0 = p.locator('.lembretes li', { hasText: 'Cliente G' }); await caixa('d-lem', l0); await caixa('d-ver', l0.getByRole('button'));
  await l0.getByRole('button').click(); await p.mouse.move(2, 790); await p.waitForTimeout(200); await foto('d-lem1'); await caixa('d-dialogo', p.locator('dialog[open]'));
  await p.locator('.msg.email').screenshot({ path: `${out}d-email.png`, animations: 'disabled' }); await p.locator('.msg.zap').screenshot({ path: `${out}d-zap.png`, animations: 'disabled' });
};
await computador(); for (const k of Object.keys(caixas)) if (k.startsWith('m-')) delete caixas[k];
await telemovel();
writeFileSync('assets/cap/caixas.json', JSON.stringify(caixas, null, 1)); console.log(JSON.stringify(caixas));
await b.close();


