/** Faixa que identifica a demonstração e troca entre as duas vistas. Sai na versão final. */
export function BarraDemo({ gestao }: { gestao: boolean }) {
  return (
    <div className="demo">
      <p><strong>Demonstração.</strong> <span>Dados de exemplo, nada é enviado.</span></p>
      <nav aria-label="Vistas da demonstração">
        <a href="#inicio" aria-current={!gestao ? 'page' : undefined}>Site</a>
        <a href="#gestao" aria-current={gestao ? 'page' : undefined}>Área do dono</a>
      </nav>
    </div>
  );
}
