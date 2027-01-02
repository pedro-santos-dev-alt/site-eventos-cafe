# Design

Tudo está em `src/index.css`. Este documento resume o que já existe.

## Cores

| Papel | Claro | Escuro |
|---|---|---|
| Fundo `--fundo` | `#fff` | `#0a1812` |
| Superfície `--suave` | `#e4f1ea` | `#12291f` |
| Texto `--texto` | `#10231b` | `#eaf5ef` |
| Texto secundário `--leve` | `#48604f` | `#a9c2b5` |
| Títulos `--titulo` | `#084c35` | `#dff3e8` |
| Linhas `--linha` | `#bdd3c7` | `#2c4a3b` |
| Verde-escuro `--escuro` | `#084c35` | `#06382a` |
| Erro `--erro` | `#b3152a` | `#ff9aa5` |
| Feltro, amarelo, vermelho, tinta | `#0b6e4a`, `#ffc629`, `#c81f31`, `#10231b` | iguais |

- Amarelo para a ação principal e avisos; verde para aceitar; vermelho para cancelar e bloquear.
- As cores das bolas de bilhar estão em `src/components/Bola.tsx`.
- O tema fica em `localStorage` (`tema`) e é aplicado antes de a página pintar, por `public/theme-init.js`.

## Letra

Poppins, alojada no site, só com o alfabeto latino. Corpo 16px/1.6, números alinhados.

- `h2`: `clamp(32px, 4.6vw, 52px)`; título de capítulo (`.enorme`): `clamp(46px, 11.5vw, 168px)`.
- Títulos a 800, `letter-spacing` entre -0,035em e -0,05em, `text-wrap: balance`.

## Forma

- Contentor de 1240px, margens `clamp(20px, 5vw, 64px)`.
- Botões e campos com raio de 4px; cartões com 12px; ícones e etiquetas redondos.
- Alvos de toque de 40 a 46px. Blocos grandes de cor, quase sem sombras.
- Pontos de quebra: 1080px, 900px e 760px.

## Movimento

- `--ease-out`, `--ease-in-out`, `--ease-spring`; `--dur-fast` 140ms e `--dur-ui` 220ms.
- `data-rise="atraso_ms"`: o elemento sobe 48px ao entrar no ecrã (550ms).
- `.anima`: marca blocos com animações em ciclo, que param fora do ecrã.
- Com `prefers-reduced-motion`, nada disto se move. A verificação em JavaScript é `menosMovimento()`.

## Tom dos textos

- Português de Portugal, por "tu", frases curtas: "Escolhes o dia", "O café responde".
- Os erros dizem o que fazer: "Escolhe um dia livre no calendário."
- Nunca dizer que algo foi enviado quando é simulado: "Pedido registado na demonstração".
- Na área do dono, o cliente aparece como "Cliente A", com contactos fictícios.
