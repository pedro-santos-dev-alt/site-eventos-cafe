# Site de eventos do café

Contexto para qualquer sessão nova. Responde ao Pedro em português de Portugal.

> **Este repositório é público** (verificado a 2 de janeiro de 2027). Não escrevas aqui dados de clientes, pagamentos, contactos pessoais, chaves ou caminhos do computador do Pedro. Confirma a visibilidade antes de juntar algo sensível.

## O que é e para quem

Site de marcação de eventos (aniversários, convívios, torneios) para um café snack-bar do género salão de jogos, com máquinas de setas e mesa de bilhar. O Pedro faz o site para o dono do café.

- **Quem marca:** escolhe um dia no calendário e envia um pedido.
- **O dono:** aceita ou recusa pedidos, cancela eventos, bloqueia datas, vê o histórico e os lembretes.
- **Lembrete:** quem fez um evento é avisado quando se aproxima um ano da data do último, para voltar a marcar.

**Estado:** é uma **demonstração** para apresentar ao dono, não o sistema final. Não há servidor, início de sessão nem envio de mensagens. O nome do café ainda não é conhecido.

- Online: https://pedro-santos-dev-alt.github.io/nome-do-cafe/
- Regras do negócio e o que é exemplo: [docs/regras-e-dados.md](docs/regras-e-dados.md)
- Decisões e porquê: [docs/decisoes.md](docs/decisoes.md)
- Design: [docs/design.md](docs/design.md)

## Tecnologias e pastas

React 18, TypeScript 5 (`strict`), Vite 6, Tailwind CSS 4, `lucide-react`, Poppins via `@fontsource`. Sem router, sem biblioteca de estado e sem GSAP no site.

| Caminho | Conteúdo |
|---|---|
| `src/App.tsx` | Troca entre o site e a área do dono (`#gestao`) |
| `src/components/` | `Site` (página pública), `Marcar` (calendário e formulário), `Mesa` (bilhar jogável), `Gestao` (área do dono), `Barra`, `BarraDemo`, `Dialogo`, `Bola`, `Ilustracoes` |
| `src/data/local.ts` | Nome, contactos, horários, zonas, lotações, pacotes, preços e regras. **Tudo provisório** |
| `src/data/textos.ts` | Secções, cenas, perguntas frequentes e privacidade |
| `src/data/exemplos.ts` | Clientes e reservas fictícios, com datas calculadas a partir de hoje |
| `src/hooks/` | `useDados` (dados em `localStorage`), `useRise` (animações), `useTema` |
| `src/utils/` | `reservas.ts` (conflitos, disponibilidade, lembretes), `datas.ts` |
| `src/index.css` | Cores, tema escuro e todos os estilos |
| `public/` | `_headers` (só Cloudflare), `theme-init.js`, ícones e imagem de partilha |
| `docs/` | Imagens do README e documentação |
| `.claude/skills/` | Skills e procedimentos ([lista e origem](.claude/skills/README.md)) |

## Correr, testar e publicar

```bash
npm ci
npm run dev          # desenvolvimento
npm run build        # verifica os tipos e cria dist/
npm run build:demo   # um só ficheiro, dist-demo/index.html, abre sem internet
npm run preview      # mostra o dist/
```

- Testado com Node 22. O aviso de que `theme-init.js` "can't be bundled" é esperado.
- **Não há testes automáticos nem lint.** Corre o `build` e segue a skill `verificar-site`.
- **Publicar:** o site sai da pasta `nome-do-cafe/` de outro repositório, o do portefólio. Segue a skill `publicar-demo`. Juntar código ao `main` daqui não atualiza esse endereço.
- **Cloudflare:** este repositório também está ligado ao Workers Builds da Cloudflare, que tenta publicar cada envio. Vê os problemas conhecidos antes de juntar um `wrangler.jsonc`.

## Convenções de código

- Nomes, comentários, classes CSS e textos em português; componentes em PascalCase, um por ficheiro (os pequenos podem partilhar).
- Textos e valores ficam em `src/data/`, não nos componentes.
- Datas são texto `aaaa-mm-dd` em hora local. Usa `utils/datas.ts`, não `toISOString()`.
- Dados mudam-se só com `mudarDados()`. Se mudares a forma de `Dados`, muda também a chave `demo-eventos-v1`, porque não há migração.
- Janelas usam o `Dialogo` (elemento `<dialog>` nativo).
- Sem recursos externos: fontes e imagens são locais.
- O Tailwind só lê `src/` (`source('.')` em `index.css`). Sem isso, as skills e os documentos entram no CSS do site.

## Design e tom, em resumo

- Verde de feltro `#0b6e4a`, verde-escuro `#084c35`, amarelo `#ffc629`, vermelho `#c81f31`, tinta `#10231b`. Há tema claro e escuro.
- Poppins 400, 500, 600 e 800. Títulos a 800, grandes e apertados.
- Textos por "tu", frases curtas e voz ativa. A interface diz exatamente o que acontece: se é simulado, diz que é simulado.
- Respeitar sempre `prefers-reduced-motion`.

## Problemas conhecidos

- O check "Workers Builds: site-eventos-cafe" falhou no pull request 1 (2/1/2027) e nada foi publicado na Cloudflare. Causa provável: falta um `wrangler.jsonc` a apontar para `dist/`. O `wrangler` dá esse erro também no `main`, mas o registo da Cloudflare não foi consultado. Com essa configuração, a Cloudflare passa a poder publicar o site: é uma decisão do Pedro.
- Os pedidos ficam no navegador de quem os faz: um pedido feito no telemóvel não aparece noutro computador.
- A área do dono abre sem palavra-passe. Não pôr dados reais antes de haver início de sessão.
- O GitHub Pages ignora o `_headers`, por isso os cabeçalhos de segurança não estão ativos no site online.
- O endereço da demonstração está escrito no `index.html` (`canonical`, `og:url`, `og:image`), que também tem `noindex`. Mudar ambos na versão final.
- `REGRAS.mesesParaFrente` só funciona com múltiplos de 12, e `Marcar.tsx` limita o calendário a 1 ano à parte.
- Não foi testado num telemóvel real nem no Safari.
- A 31/12/2026 havia uma publicação antiga do portefólio presa na fila do GitHub, que podia repor uma versão anterior. Estado atual por confirmar; a 2/1/2027 o site online estava certo.

## Próximos passos

1. Confirmar com o dono os dados da lista em [docs/regras-e-dados.md](docs/regras-e-dados.md#por-confirmar-com-o-dono).
2. Servidor e base de dados; início de sessão na área do dono.
3. Envio de e-mail e WhatsApp, e lembrete automático.
4. Aviso de privacidade completo.
5. Domínio e alojamento definitivos. Retirar a `BarraDemo` e os avisos de demonstração.

Nada disto tem tecnologia escolhida: pergunta ao Pedro.

## Como o Pedro gosta de trabalhar

- Respostas diretas e simples. **Perguntar quando falta contexto, não assumir nem inventar.**
- Trabalhar num ramo próprio e abrir um pull request. Não juntar ao `main` nem publicar sem ele aprovar.
- Mostrar uma pré-visualização antes de pedir aprovação e verificar no browser antes de dizer que está feito.
- Dizer claramente o que foi usado, o que falhou e o que não foi testado.
- Só factos reais no site. Dados de exemplo são aceites nesta fase, mas têm de se ver como exemplo.
- Quando pede skills ou ferramentas, instalar e usar mesmo.
- Se der um template, o template manda no visual; o conteúdo real e as funcionalidades mantêm-se.
- Se houver duas versões de um texto, dizer qual foi usada e porquê.
- Em vídeos: fazer as perguntas em falta primeiro e mostrar a folha de contacto antes do vídeo final.

O padrão completo dele para sites está na skill `criar-site`.
