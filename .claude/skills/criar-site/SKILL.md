---
name: criar-site
description: Padrão do Pedro para criar ou redesenhar um site (perguntas iniciais, conteúdo, tecnologias, design, animações, acessibilidade, segurança e verificação). Usar ao começar um site novo ou ao fazer uma alteração grande a este.
---

# Padrão para criar sites

Texto do Pedro ("eu" é ele), retirado do ficheiro `instrucoes-site.md`. Começa pelas perguntas da secção 1. Não assumas conteúdos nem inventes dados.

O "site de referência" é um projeto anterior dele, que não está neste repositório: ficheiros como `Fitas.tsx` ou `sanitizeSvg.ts` são de lá. No site do café, as cores e o visual são os de `docs/design.md`.

## 1. Antes de começar: perguntar

- Nome do projeto, objetivo e público. Qual é a ação principal que o visitante deve fazer?
- Que secções existem e por que ordem? Que textos são finais?
- Há template ou referência visual? Se houver, é ele que manda no visual.
- Cores, tipografia e logótipo.
- E-mail, redes, domínio e datas oficiais.
- Tecnologia: React + Vite (o usado no site de referência) ou Astro?
- Onde vai ser alojado?

---

## 2. Forma de trabalhar (preferências)

- Responder em **português de Portugal**, direto e simples.
- "Qualquer contexto que precises é só perguntar, não faças nada default nem alucines."
- Quando peço para usar skills ou ferramentas, **instalar e usar mesmo**. Dizer claramente o que foi usado, o que só foi instalado e o que falhou.
- Trabalhar num **ramo próprio e abrir um pull request**. Não juntar ao `main` nem publicar sem eu aprovar.
- Mostrar uma **pré-visualização online** para eu ver antes de aprovar.
- Verificar no browser antes de dizer que está feito.
- Ao aplicar um template ao meu site: copiar o **visual e as animações**, mas **manter o conteúdo real e as funcionalidades** que já existem. Texto de exemplo (lorem ipsum) no template nunca substitui texto meu.
- Se houver duas versões de um texto, dizer qual foi usada e porquê.

---

## 3. Conteúdo

- Só factos reais. Nada de números, testemunhos, nomes ou datas inventados.
- O que faltar fica marcado de forma visível, por exemplo `[TODO_EMAIL_OFICIAL]`, e é-me perguntado antes de publicar.
- Os textos do site ficam em **ficheiros de dados** (`src/data/*.ts`), não espalhados pelos componentes.
- A interface diz exatamente o que acontece. Um formulário que só abre o e-mail não pode dizer "Registámos a tua mensagem".
- Não prometer o que o site não faz (por exemplo, "anónimo" quando o envio é por e-mail).
- Se o site tiver um prazo (eleição, evento), prever o que mostra **depois** dessa data.
- Escrita: frases curtas, voz ativa, linguagem do público. Sem texto de enchimento.

---

## 4. Tecnologias

| Área | Usado no site de referência |
|---|---|
| Framework | React 18 + TypeScript 5 (modo `strict`) |
| Build | Vite 6 |
| Estilos | Tailwind CSS 4 (`@theme`) + CSS próprio com variáveis |
| Animação | CSS, Web Animations API, IntersectionObserver e GSAP (ScrollTrigger) |
| Ícones | `lucide-react` |
| Fontes | Alojadas no próprio site, via `@fontsource` (Poppins) |
| Alojamento | Cloudflare Pages (pré-visualização por ramo) |
| Código | GitHub, com ramo e pull request |

Comandos: `npm install`, `npm run dev`, `npm run build` (`tsc -b && vite build`), `npm run preview`.

### Astro
Escrevi regras para Astro, mas o site de referência **ficou em React**. Num projeto novo, confirmar qual usar. Se for Astro:
- Consultar **sempre** o servidor MCP `astro-docs` antes de usar APIs do Astro (View Transitions, `ClientRouter`, etc.).
- Se o `astro-docs` não estiver acessível, avisar em vez de escrever de memória.

---

## 5. Design / UI (site de referência)

Num projeto novo, **as cores e o tema mudam**. O que se mantém é a estrutura, a escala e o nível de acabamento.

### 5.1 Cores
| Papel | Claro | Escuro |
|---|---|---|
| Petróleo (títulos, barra) | `#034f5b` | `#e2f6f6` nos títulos |
| Petróleo médio (destaque, botões) | `#026574` | `#0d7485` |
| Turquesa vivo (acento) | `#03c0c4` | `#38c6bd` |
| Fundo suave | `#e2f6f6` | `#102a34` |
| Texto | `#00323b` | `#edf6f8` |
| Fundo | `#ffffff` | `#07151b` |
| Gradiente escuro | `#003741` → `#026574` | igual |

- Proporção 60/30/10: fundo dominante, superfícies secundárias, destaque só em ações e datas importantes.
- Cinco "tons" de cartão alternados: claro, fundo escuro, petróleo, turquesa e tinta.

### 5.2 Tipografia
- **Poppins** 400 a 800. Números alinhados (`tabular-nums`).
- Títulos 800, espaçamento negativo (-0,035em a -0,05em), `line-height` 0,95 a 1,06, `text-wrap: balance`.
- Tamanhos fluidos com `clamp()`: capítulos `clamp(46px, 11.5vw, 168px)`; `h2` `clamp(32px, 4.6vw, 52px)`; texto 15 a 22px.
- Nomes de grupos gigantes em maiúsculas, a ocupar a largura (secção da equipa).

### 5.3 Forma e espaço
- Contentor máximo de **1240px**; margens `clamp(20px, 5vw, 64px)`.
- Botões com raio de **4px**; "chips" e pílulas redondos; painéis com 10px ou mais.
- Secções a toda a largura, com blocos grandes de cor. Poucas sombras, suaves.
- Ponto de quebra principal: **760px** (também 900px e 1080px).

### 5.4 Estrutura da página
1. **Entrada** a ecrã inteiro (`100svh`): logótipo grande, título, frase com a ação e data, e um "desce para ver".
2. **Barra de secções** fixa no topo, com a secção atual realçada, barra de progresso, pesquisa e tema.
3. **Frase de impacto** gigante; mensagem com retrato em duas colunas; números de "o que já fizemos".
4. **Capítulos** com título enorme, alternando fundo claro e escuro.
5. **Cenas**: blocos grandes com ilustração SVG animada ao lado do texto, que se sobrepõem ao fazer scroll (`position: sticky`, só com altura ≥ 600px).
6. **Mosaico** de cartões numa grelha de 6 colunas (2 em telemóvel), com larguras variáveis.
7. **Faixa de texto em movimento** (marquee) que acelera com o scroll.
8. Cursos, **calendário** em colunas, **equipa** em formato cartaz (retratos sem fundo), como participar e perguntas frequentes, sugestões e rodapé.

### 5.5 Faixas de fundo contínuas
As "fitas" diagonais do fundo são **uma só faixa para a página toda**: ligam-se de secção para secção e, ao fazer scroll, acompanham mais devagar que o conteúdo (velocidade 0,4). Com movimento reduzido, ficam ligadas mas andam com a página. Ver `src/components/Fitas.tsx` e `public/fitas-*.svg`.

### 5.6 Funcionalidades de interface
- Modo claro e escuro, guardado no `localStorage`, aplicado antes de a página pintar (`public/theme-init.js`), com transição circular (View Transitions API).
- Pesquisa com `Ctrl/Cmd + K`.
- Perfis em janela modal com anterior/seguinte e foco preso.
- "Marcar como prioridade" nas propostas, que depois segue na sugestão.
- Ligação "Saltar para o conteúdo principal".

### 5.7 Gosto e critério (das skills de design)
- O visual nasce do tema do projeto, não de um modelo genérico.
- Um elemento memorável; o resto calmo e disciplinado.
- Evitar sinais de página gerada: creme com serifa e terracota, fundo quase preto com verde ácido, cartões todos iguais, etiquetas em maiúsculas sobre cada título, uma só palavra do título a cor.
- Nada de ícones feitos com símbolos Unicode nem dados falsos para "encher".
- Se eu der um template, o template ganha a estas sugestões.

---

## 6. Animações

**Regras**
- Preferir **CSS puro ou Web Animations API**, leves. GSAP só quando for preciso coreografia (cenas, marquee, modais).
- **Respeitar sempre `prefers-reduced-motion`**, em CSS e em JavaScript.
- Nada de conteúdo escondido à espera de JavaScript.
- Animar `transform` e `opacity`; animações em ciclo **pausam fora do ecrã** (IntersectionObserver).
- Interface rápida: 140 a 260ms. Entradas ao scroll: cerca de 550ms.

**Valores**
```css
--ease-out: cubic-bezier(0.22, 1, 0.36, 1);
--ease-in-out: cubic-bezier(0.45, 0, 0.55, 1);
--ease-spring: cubic-bezier(0.34, 1.45, 0.64, 1);
--dur-fast: 140ms; --dur-ui: 220ms; --dur-max: 260ms;
```

**Padrões**
- Elementos com `data-rise="atraso_ms"` sobem 48px e aparecem (hook `useRise`, com WAAPI).
- Títulos de capítulo entram de lado com `animation-timeline: view()`, dentro de `@supports`.
- Ilustrações SVG com classes partilhadas (`.A .B .C` para as cores; `.bal .pul .gir` para movimentos), que herdam as cores do tom do cartão.

```css
@media (prefers-reduced-motion: no-preference) { /* animações aqui */ }
```
```js
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
```

**Nota de teste:** se "não se veem animações", verificar primeiro o Windows: Definições > Acessibilidade > Efeitos visuais > **Efeitos de animação**. Desligado, o site reduz o movimento de propósito.

---

## 7. Acessibilidade, segurança e desempenho

- Funciona em telemóvel sem scroll horizontal; alvos de toque com cerca de 40 a 46px.
- Foco visível, `aria-*` corretos, Escape fecha janelas, foco volta ao sítio.
- Meta tags: `lang`, descrição, Open Graph (imagem 1200×630), canonical, favicons e `theme-color`.
- `public/_headers` com CSP restrita (`default-src 'self'`), HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`.
- Sem recursos externos; fontes e imagens locais, em WebP.
- Sanitizar qualquer SVG inserido como HTML (`src/utils/sanitizeSvg.ts`).
- Produção sem `sourcemap`, `console` nem `debugger`.
- Aviso de privacidade com um e-mail real.
- Melhoria possível: importar só o subconjunto latino das fontes (o build atual inclui outros alfabetos).

**Proteção de conteúdo (opcional, perguntar primeiro).** O meu site bloqueia seleção, menu de contexto e alguns atalhos, e desenha fotografias em `canvas`. Não impede ninguém determinado e prejudica a acessibilidade (seleção de texto, leitores). Campos de formulário e contactos continuam selecionáveis (`.allow-select`).

---

## 8. Estrutura de ficheiros

```
projeto/
├── index.html              # meta tags e theme-init
├── package.json
├── vite.config.ts          # cabeçalhos de segurança, sem sourcemaps
├── tsconfig.json
├── public/
│   ├── _headers            # cabeçalhos na Cloudflare
│   ├── theme-init.js
│   ├── favicon.ico, icone-192.png, apple-touch-icon.png, partilha.jpg
│   ├── fitas-azuis.svg, fitas-brancas.svg
│   ├── logos/
│   ├── membros/            # <nome-apelido>.webp
│   └── fotos-reais/
└── src/
    ├── main.tsx, App.tsx
    ├── index.css           # tokens, tema escuro, botões, animações de interface
    ├── template.css        # visual do template, em @layer components
    ├── components/         # uma secção ou cartão por ficheiro (PascalCase)
    ├── data/               # todos os textos e listas
    ├── hooks/              # useTheme, useRise, useFocusTrap, ...
    └── utils/
```

---

## 9. Skills, servidores MCP, plugins e ferramentas

Uma skill instalada num chat ou na nuvem **não passa** para o chat seguinte. Voltar a instalar e confirmar.

### 9.1 Design do site
| Nome | Estado no site de referência | Para que serve | Como aplicar |
|---|---|---|---|
| `frontend-design` (aitmpl, origem Anthropic) | Lida e usada como orientação | Direção visual própria, evitar aspeto genérico | `npx claude-code-templates@latest --skill creative-design/frontend-design` |
| `frontend-design` (Ilm-Alan) | Lida como orientação; o visual veio do template, não das suas "8 âncoras" | Coerência de tokens e proibição de conteúdo falso | `git clone https://github.com/Ilm-Alan/frontend-design.git ~/.claude/skills/frontend-design` |
| `astro-docs` (MCP) | **Pedido, mas não usado**: bloqueado pela rede da nuvem e o site é React | Documentação atual do Astro | `claude mcp add --transport http astro-docs https://mcp.docs.astro.build/mcp` |

As duas skills de design têm o mesmo nome. Se instalares ambas, usa pastas diferentes.

### 9.2 Vídeo de apresentação
| Nome | Estado | Para que serve |
|---|---|---|
| [HyperFrames](https://github.com/heygen-com/hyperframes) | **Instalado no meu PC Windows** e testado; é o processo atual | Vídeo feito em HTML, CSS e GSAP, exportado em MP4 |
| Skill de Remotion ([haidrrrry](https://github.com/haidrrrry/claude-remotion-skill)) | Usada no 1.º vídeo (na nuvem), que **não gostei** | Motion graphics em React |
| `real-sfx` ([Clipwing/skills](https://github.com/Clipwing/skills)) | Usada no 1.º vídeo | Efeitos sonoros reais, colocados no momento exato |
| [claude-video-effects](https://github.com/Vibha-Ramprakash/claude-video-effects), [claude-video-skills](https://github.com/imtamiliniyan/claude-video-skills), [video-use](https://github.com/browser-use/video-use) | Pedidas; as de editar gravações de voz ficaram por usar (não havia voz) | Edição, cortes, legendas, efeitos |
| [awesome-claude-video-skills](https://github.com/zhuyansen/awesome-claude-video-skills) | Só catálogo | Procurar outras skills |

Skills do HyperFrames: `hyperframes` (ler primeiro), `hyperframes-cli`, `hyperframes-registry`, `hyperframes-docs`, `media-use` (música, efeitos, voz, legendas), `slideshow`, `figma`, `remotion-to-hyperframes`, `reverse-any-video` e `style-sampling` (as duas últimas são Pro), `agent-wrapped`.

Instalação no Windows: ter Node; instalar o FFmpeg com `winget`; `npx skills add heygen-com/hyperframes`; confirmar com `npx hyperframes doctor`.

### 9.3 Ferramentas de apoio usadas
- **GitHub**: ramo e pull request.
- **Cloudflare Pages**: pré-visualização.
- **Playwright + Chromium**: testar em computador e telemóvel, modo escuro, movimento reduzido, e gravar o site.
- **Browser integrado do Claude no meu PC**: confirmar o que eu via na pré-visualização.
- **FFmpeg**: montar e exportar vídeo.

---

## 10. Verificação antes de entregar

- [ ] `npm run build` sem erros.
- [ ] Testado em computador e telemóvel, sem scroll horizontal.
- [ ] Modo claro e modo escuro.
- [ ] Com e sem movimento reduzido.
- [ ] Consola sem erros; nenhuma imagem partida.
- [ ] Sem textos de exemplo nem `[TODO]` à vista.
- [ ] Formulários e botões fazem o que dizem.
- [ ] Pull request aberto e pré-visualização enviada.
- [ ] Dito claramente o que não foi testado.

---

## 11. Vídeo de apresentação (se eu pedir)

- **Formato:** vertical 1080×1920, 60 fps, 60 s, ficheiro `video_final.mp4`.
- **Conteúdo:** telemóvel e computador **lado a lado**; texto de apresentação; no fim, o endereço do site.
- **Secções:** perguntar quais.
- **Ritmo:** intermédio. Legendas dinâmicas (palavra atual em destaque) e zooms suaves.
- **Som:** efeitos sincronizados (whoosh, pop, click, impacto subtil), 18 a 22 dB abaixo da voz; volume final -14 LUFS. Perguntar se há voz gravada.
- **Regras do motion studio:** uma timeline GSAP pausada e determinística; algo novo a cada 2 a 4 s; um tipo de letra de destaque, um de interface e um só acento; proibido título centrado sobre gradiente, tudo a aparecer em "fade", molduras nos cantos, brilhos e partículas genéricas.
- **Antes de mostrar:** ver os fotogramas, dar nota de 1 a 10 (gancho nos primeiros 2 s, legibilidade no telemóvel, movimento, variedade, fidelidade à marca, som), corrigir até todas serem 8 ou mais.
- O primeiro vídeo não me agradou: **não o usar como referência**.
