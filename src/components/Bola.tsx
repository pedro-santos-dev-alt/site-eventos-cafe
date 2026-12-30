const CORES = ['#ffc629', '#1f55b5', '#d62839', '#5b3391', '#f07a1a', '#178a55', '#7d1f2f', '#1b1b1f'];

/** Bola de bilhar centrada em (0,0) com raio 50. De 1 a 8 é lisa, de 9 a 15 é às riscas; depois repete. */
export function BolaForma({ n }: { n: number }) {
  const b = ((n - 1) % 15) + 1;
  const cor = CORES[(b - 1) % 8];
  return (
    <>
      <circle r="50" fill={b > 8 ? '#fff' : cor} />
      {b > 8 && <path d="M-43.3-25H43.3A50 50 0 0 1 43.3 25H-43.3A50 50 0 0 1-43.3-25Z" fill={cor} />}
      <path d="M50 0A50 50 0 0 1-32 38.4 58 58 0 0 0 38.4-32 50 50 0 0 1 50 0Z" fill="#000" opacity=".2" />
      <circle r="25" fill="#fff" />
      <text textAnchor="middle" y="11" fontSize="31" fontWeight="800" fill="#10231b">{n}</text>
      <ellipse cx="-20" cy="-33" rx="13" ry="7" transform="rotate(-32 -20 -33)" fill="#fff" opacity=".75" />
    </>
  );
}
export const Bola = ({ n }: { n: number }) => (
  <svg viewBox="-51 -51 102 102" aria-hidden="true" className="bola"><BolaForma n={n} /></svg>
);
