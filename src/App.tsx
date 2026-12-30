import { useEffect, useState } from 'react';
import { BarraDemo } from './components/BarraDemo';
import { Gestao } from './components/Gestao';
import { Site } from './components/Site';

const naGestao = () => location.hash === '#gestao';

export default function App() {
  const [gestao, setGestao] = useState(naGestao);
  useEffect(() => {
    const f = () => setGestao(naGestao());
    addEventListener('hashchange', f);
    return () => removeEventListener('hashchange', f);
  }, []);
  // Ao mudar de vista, vai para a secção pedida no endereço (ou para o topo).
  useEffect(() => {
    const alvo = !gestao && location.hash.length > 1 ? document.getElementById(location.hash.slice(1)) : null;
    if (alvo) alvo.scrollIntoView({ behavior: 'instant' });
    else scrollTo({ top: 0, behavior: 'instant' });
  }, [gestao]);
  return (
    <>
      <BarraDemo gestao={gestao} />
      {gestao ? <Gestao /> : <Site />}
    </>
  );
}
