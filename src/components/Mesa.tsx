import { useCallback, useEffect, useRef, useState, type PointerEvent, type RefObject } from 'react';
import { BolaForma } from './Bola';
import { menosMovimento } from '../hooks/useRise';

interface B { x: number; y: number; vx: number; vy: number; dentro: boolean }
interface Mundo { w: number; h: number; r: number; tab: number; bolas: B[]; obst: { x1: number; y1: number; x2: number; y2: number }; buracos: [number, number][] }

const ORDEM = [1, 9, 2, 10, 8, 3, 11, 4, 12, 5, 13, 6, 14, 7, 15];

/** Mesa de bilhar jogável. As bolas batem nas tabelas e no bloco de texto. */
export function Mesa({ texto }: { texto: RefObject<HTMLDivElement> }) {
  const svg = useRef<SVGSVGElement>(null);
  const grupos = useRef<(SVGGElement | null)[]>([]);
  const taco = useRef<SVGGElement>(null);
  const mira = useRef<SVGLineElement>(null);
  const m = useRef<Mundo | null>(null);
  const anim = useRef(0);
  const [dim, setDim] = useState({ w: 0, h: 0, r: 20, tab: 18 });
  const [mexida, setMexida] = useState(false);

  const pintar = useCallback(() => {
    const k = m.current;
    if (!k) return;
    k.bolas.forEach((b, i) => {
      const g = grupos.current[i];
      g?.setAttribute('transform', `translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) scale(${(b.dentro ? 0 : k.r / 50).toFixed(3)})`);
    });
  }, []);

  const apontar = useCallback((dx: number, dy: number, forca: number, comMira: boolean) => {
    const k = m.current;
    if (!k || !taco.current || !mira.current) return;
    const b = k.bolas[0];
    const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
    taco.current.setAttribute('transform', `translate(${b.x} ${b.y}) rotate(${ang}) translate(${-(k.r + 8 + forca * 70)} 0)`);
    taco.current.style.opacity = '1';
    mira.current.style.opacity = comMira ? '1' : '0';
    mira.current.setAttribute('x1', String(b.x)); mira.current.setAttribute('y1', String(b.y));
    mira.current.setAttribute('x2', String(b.x + dx * 260)); mira.current.setAttribute('y2', String(b.y + dy * 260));
  }, []);

  const arrumar = useCallback(() => {
    const k = m.current;
    if (!k) return;
    cancelAnimationFrame(anim.current);
    const estreito = k.obst.x2 > k.w * 0.62;
    const cx = estreito ? k.w * 0.5 : (k.obst.x2 + k.w) / 2;
    const topo = estreito ? k.obst.y2 + k.r * 1.4 : Math.max(k.tab + k.r * 2.5, k.h * 0.16);
    k.bolas = [{ x: cx + k.r * 1.5, y: Math.min(k.h - k.tab - k.r * 3.2, topo + k.r * 17), vx: 0, vy: 0, dentro: false }];
    for (let f = 0; f < 5; f++)
      for (let c = 0; c <= f; c++)
        k.bolas.push({ x: cx + (c - f / 2) * k.r * 2.04, y: topo + (4 - f) * k.r * 1.78 + k.r, vx: 0, vy: 0, dentro: false });
    pintar();
    const b = k.bolas[0], alvo = k.bolas[1];
    const d = Math.hypot(alvo.x - b.x, alvo.y - b.y);
    apontar((alvo.x - b.x) / d, (alvo.y - b.y) / d, 0.15, false);
    setMexida(false);
  }, [pintar, apontar]);

  useEffect(() => {
    const el = svg.current!;
    const medir = () => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !texto.current) return;
      if (m.current && m.current.w === w && Math.abs(m.current.h - h) < 90 && m.current.h) return;
      const tab = w < 760 ? 13 : 22;
      const r = w < 760 ? Math.max(12, w * 0.037) : Math.max(17, Math.min(w * 0.021, h * 0.036));
      const a = el.getBoundingClientRect(), t = texto.current.getBoundingClientRect();
      m.current = {
        w, h, r, tab, bolas: [],
        obst: { x1: t.left - a.left, y1: t.top - a.top, x2: t.right - a.left, y2: t.bottom - a.top },
        buracos: [[tab, tab], [w - tab, tab], [tab, h - tab], [w - tab, h - tab], ...(w < h ? [[tab, h / 2], [w - tab, h / 2]] : [[w / 2, tab], [w / 2, h - tab]]) as [number, number][]],
      };
      setDim({ w, h, r, tab });
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    document.fonts?.ready.then(() => { if (m.current) m.current.w = 0; medir(); });
    return () => { ro.disconnect(); cancelAnimationFrame(anim.current); };
  }, [texto]);
  useEffect(arrumar, [dim, arrumar]);

  /** Avança um passo; devolve true enquanto houver bolas a andar. */
  const passo = (k: Mundo) => {
    let anda = false;
    const { r, tab, w, h, obst: o } = k;
    for (const b of k.bolas) {
      if (b.dentro) continue;
      b.x += b.vx; b.y += b.vy;
      b.vx *= 0.9962; b.vy *= 0.9962;
      if (Math.hypot(b.vx, b.vy) < 0.02) b.vx = b.vy = 0; else anda = true;
      if (k.buracos.some(([x, y]) => Math.hypot(b.x - x, b.y - y) < r * 1.55)) { b.dentro = true; b.vx = b.vy = 0; continue; }
      if (b.x < tab + r) { b.x = tab + r; b.vx = Math.abs(b.vx) * 0.85; }
      if (b.x > w - tab - r) { b.x = w - tab - r; b.vx = -Math.abs(b.vx) * 0.85; }
      if (b.y < tab + r) { b.y = tab + r; b.vy = Math.abs(b.vy) * 0.85; }
      if (b.y > h - tab - r) { b.y = h - tab - r; b.vy = -Math.abs(b.vy) * 0.85; }
      const px = Math.max(o.x1, Math.min(b.x, o.x2)), py = Math.max(o.y1, Math.min(b.y, o.y2));
      const dx = b.x - px, dy = b.y - py, d = Math.hypot(dx, dy);
      if (d > 0 && d < r) {
        const nx = dx / d, ny = dy / d, v = b.vx * nx + b.vy * ny;
        b.x = px + nx * r; b.y = py + ny * r;
        if (v < 0) { b.vx -= 1.8 * v * nx; b.vy -= 1.8 * v * ny; }
      }
    }
    for (let i = 0; i < k.bolas.length; i++)
      for (let j = i + 1; j < k.bolas.length; j++) {
        const a = k.bolas[i], b = k.bolas[j];
        if (a.dentro || b.dentro) continue;
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
        if (d === 0 || d >= 2 * r) continue;
        const nx = dx / d, ny = dy / d, s = (2 * r - d) / 2;
        a.x -= nx * s; a.y -= ny * s; b.x += nx * s; b.y += ny * s;
        const v = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
        if (v > 0) { const p = v * 0.97; a.vx -= p * nx; a.vy -= p * ny; b.vx += p * nx; b.vy += p * ny; }
      }
    return anda;
  };

  const parou = (k: Mundo) => {
    const b = k.bolas[0];
    if (b.dentro) {
      // A bola branca volta à mesa num sítio livre.
      b.dentro = false; b.x = k.w * (k.obst.x2 > k.w * 0.62 ? 0.5 : 0.78); b.y = k.h * 0.8;
      while (k.bolas.some((o, i) => i > 0 && !o.dentro && Math.hypot(o.x - b.x, o.y - b.y) < 2 * k.r) && b.x > k.tab + 3 * k.r) b.x -= k.r;
    }
    if (k.bolas.slice(1).every((x) => x.dentro)) return arrumar();
    pintar();
  };

  const tacada = (dx: number, dy: number, forca: number) => {
    const k = m.current;
    if (!k) return;
    const v = forca * k.r * 0.42;
    k.bolas[0].vx = dx * v; k.bolas[0].vy = dy * v;
    taco.current!.style.opacity = '0'; mira.current!.style.opacity = '0';
    setMexida(true);
    cancelAnimationFrame(anim.current);
    if (menosMovimento()) {
      for (let i = 0; i < 8000 && passo(k); i++);
      return parou(k);
    }
    let antes = performance.now(), resto = 0;
    const quadro = (t: number) => {
      resto += Math.min(50, t - antes); antes = t;
      let anda = true;
      for (; resto >= 4 && anda; resto -= 4) anda = passo(k);
      pintar();
      if (anda) anim.current = requestAnimationFrame(quadro); else parou(k);
    };
    anim.current = requestAnimationFrame(quadro);
  };

  const tacadaAutomatica = () => {
    const k = m.current;
    if (!k) return;
    const b = k.bolas[0];
    if (b.dentro) return;
    const alvo = k.bolas.slice(1).filter((x) => !x.dentro).sort((p, q) => Math.hypot(p.x - b.x, p.y - b.y) - Math.hypot(q.x - b.x, q.y - b.y))[0];
    if (!alvo) return arrumar();
    const d = Math.hypot(alvo.x - b.x, alvo.y - b.y) || 1;
    tacada((alvo.x - b.x) / d, (alvo.y - b.y) / d, 1);
  };

  const puxar = (e: PointerEvent<SVGGElement>) => {
    const k = m.current;
    if (!k || k.bolas.some((b) => b.vx || b.vy)) return;
    e.preventDefault();
    const g = e.currentTarget, b = k.bolas[0], caixa = svg.current!.getBoundingClientRect();
    let vec = { dx: 0, dy: -1, f: 0 };
    const mover = (ev: globalThis.PointerEvent) => {
      const x = b.x - (ev.clientX - caixa.left), y = b.y - (ev.clientY - caixa.top), d = Math.hypot(x, y);
      if (d < 4) return;
      vec = { dx: x / d, dy: y / d, f: Math.min(1, d / 130) };
      apontar(vec.dx, vec.dy, vec.f, true);
    };
    const fim = (ev: globalThis.PointerEvent) => {
      g.removeEventListener('pointermove', mover); g.removeEventListener('pointerup', fim); g.removeEventListener('pointercancel', fim);
      if (ev.type === 'pointerup' && vec.f > 0.06) tacada(vec.dx, vec.dy, vec.f);
    };
    g.setPointerCapture(e.pointerId);
    g.addEventListener('pointermove', mover); g.addEventListener('pointerup', fim); g.addEventListener('pointercancel', fim);
  };

  const { w, h, r, tab } = dim;
  const buracos = m.current?.buracos ?? [];
  return (
    <>
      <svg ref={svg} className="mesa" aria-hidden="true">
        <defs>
          <linearGradient id="madeira" x1="0" x2="1"><stop offset="0" stopColor="#74401f" /><stop offset=".55" stopColor="#5a2f16" /><stop offset="1" stopColor="#6b3a1b" /></linearGradient>
          <radialGradient id="luz" cx=".62" cy=".38" r=".75"><stop offset="0" stopColor="#14895d" /><stop offset="1" stopColor="#07553a" /></radialGradient>
        </defs>
        {w > 0 && (
          <>
            <rect width={w} height={h} fill="url(#luz)" />
            <path fillRule="evenodd" fill="url(#madeira)" d={`M0 0H${w}V${h}H0ZM${tab} ${tab}V${h - tab}H${w - tab}V${tab}Z`} />
            <rect x={tab} y={tab} width={w - 2 * tab} height={h - 2 * tab} fill="none" stroke="#043d29" strokeWidth="5" />
            {buracos.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={r * 1.45} fill="#3a1d0c" /><circle cx={x} cy={y} r={r * 1.2} fill="#0a0f0c" /></g>)}
            <line ref={mira} stroke="#fff" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" opacity="0" />
            {[0, ...ORDEM].map((n, i) => (
              <g key={n} ref={(g) => { grupos.current[i] = g; }} onPointerDown={i ? undefined : puxar} className={i ? undefined : 'branca'}>
                <ellipse cx="13" cy="17" rx="52" ry="48" fill="#032e1f" opacity=".45" />
                {n ? <BolaForma n={n} /> : (
                  <>
                    <circle r="95" fill="transparent" />
                    <circle r="50" fill="#fff" />
                    <path d="M50 0A50 50 0 0 1-32 38.4 58 58 0 0 0 38.4-32 50 50 0 0 1 50 0Z" fill="#9fb3a9" opacity=".5" />
                  </>
                )}
              </g>
            ))}
            <g ref={taco} className="taco">
              <path d="M0-3.5L-420-9V9L0 3.5Z" fill="#e0b277" /><path d="M0 0L-420 0V9L0 3.5Z" fill="#b98448" />
              <path d="M-230-6.5L-420-9V9L-230 6.5Z" fill="#7d1f2f" /><rect x="-10" y="-3.6" width="10" height="7.2" fill="#fff" /><rect x="-3" y="-3.6" width="4" height="7.2" rx="1" fill="#3d86c6" />
            </g>
          </>
        )}
      </svg>
      <div className="mesa-botoes">
        <button type="button" onClick={tacadaAutomatica}>Dar a tacada</button>
        {mexida && <button type="button" onClick={arrumar}>Arrumar bolas</button>}
      </div>
    </>
  );
}
