# Skills deste repositório

## Do projeto

| Skill | Origem |
|---|---|
| `criar-site` | Ficheiro `instrucoes-site.md` do Pedro, sem os dados de outro projeto |
| `criar-video-hyperframes` | Ficheiro `criar-video-hyperframes.md` do Pedro, mais o código do vídeo já feito |
| `publicar-demo` | Passos usados para pôr a demonstração online |
| `verificar-site` | Lista de verificação do Pedro, aplicada a este site |

## De terceiros (Apache 2.0, licença em cada pasta)

| Skills | Origem |
|---|---|
| `hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use`, `slideshow`, `figma`, `remotion-to-hyperframes`, `reverse-any-video`, `style-sampling`, `agent-wrapped` | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes), commit `6a79f314121c6fd0ed1fd74dc6409a81c664929a`, a mesma versão usada no vídeo |
| `frontend-design` | [anthropics/skills](https://github.com/anthropics/skills), igual à versão do aitmpl. Orientou o visual do site |

Não foram alteradas, exceto:

- `media-use`: sem os efeitos sonoros `.mp3`, porque a licença da Pixabay não permite distribuí-los isolados. A lista está em `media-use/audio/assets/sfx/manifest.json`.
- `hyperframes-docs` não está aqui: ocupa cerca de 100 MB. Usar `npx hyperframes docs <tema>`.

Para instalar o conjunto completo numa pasta de vídeo: `npx skills add heygen-com/hyperframes --agent claude-code --skill '*' --yes`.

`reverse-any-video` e `style-sampling` precisam do HyperFrames Pro.
