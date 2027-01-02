# Código do vídeo do café

Composição e ferramentas do vídeo de 30/12/2026 (60 segundos, 1080×1920, 60 fps), feito com o HyperFrames 0.10.82. Os caminhos do computador foram substituídos por `DEMO_URL`; o resto está como foi usado.

| Ficheiro | Para que serve |
|---|---|
| `index.html` | Composição, com a timeline GSAP e as legendas (`LEG`) |
| `tools/capturar.mjs` | Capturas reais do site em telemóvel e computador, para `assets/cap/` |
| `tools/gravar-mesa.mjs` | Grava a mesa de bilhar a jogar, fotograma a fotograma |
| `tools/aviso.mjs` | Encontra a posição do aviso nas capturas |
| `tools/som.mjs` | Gera a música e os efeitos em código, sincronizados com os choques das bolas |
| `tools/folha.ps1` | Folha de contacto: `./tools/folha.ps1 -at "1,3,5" -out folha.png` |

## Refazer

1. Segue a secção 2 da skill para criar a pasta `video`, fora deste repositório ou ignorada pelo git, e copia para lá estes ficheiros. Corre `npm install`.
2. Copia `gsap.min.js` (de `node_modules/gsap/dist/`) para `assets/` e os ficheiros Poppins latinos 500, 600 e 800 (de `@fontsource/poppins/files/`) para `assets/fonts/`. Cria `assets/cap/`.
3. Mostra o site com `npm run preview` e define o endereço: `$env:DEMO_URL = "http://localhost:4173/"`.
4. Na pasta `video`, por ordem: `node tools/capturar.mjs`, `node tools/gravar-mesa.mjs`, `node tools/som.mjs`.
5. `npx hyperframes check`, folha de contacto, aprovação do Pedro e só depois o render.

## Atenção

- `capturar.mjs` tem dias fixos (16 no site, 24 do mês seguinte na área do dono). Se a data já não estiver livre, muda-os.
- `index.html` usa também `assets/cap/mesa-volta.mp4` e `mesa-pausa.png`. Foram feitos à parte e o comando não ficou guardado. O primeiro parece ser a gravação `mesa-fim` ao contrário (por confirmar).
- As imagens, o som e os vídeos finais não estão no repositório. O Pedro tem-nos no computador.
- Para trocar o nome e o endereço do fim, procura `fim-t`, `fim-l` e `fim-n` em `index.html`.
- Volume medido no final: -13,9 LUFS. O Claude não ouve o som: pede ao Pedro que o avalie.
