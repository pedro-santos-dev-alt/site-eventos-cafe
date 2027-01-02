---
name: publicar-demo
description: Publicar ou atualizar a demonstração online do site de eventos no GitHub Pages do Pedro (pasta nome-do-cafe do repositório do portefólio). Usar quando pedirem para pôr online, publicar ou atualizar o link.
---

# Publicar a demonstração

O site online (https://pedro-santos-dev-alt.github.io/nome-do-cafe/) é a pasta `nome-do-cafe/` do repositório público `pedro-santos-dev-alt/pedro-santos-dev-alt.github.io`, que também contém o portefólio do Pedro. O GitHub Pages publica o que está no `main`.

**Só com a aprovação do Pedro.** Tudo o que for para essa pasta fica público.

1. Neste repositório, no commit aprovado: `npm ci`, `npm run build` e a skill `verificar-site`.
2. No repositório do portefólio, parte do `main` mais recente e cria um ramo.
3. Substitui o conteúdo de `nome-do-cafe/` pelo de `dist/`, **sem o `_headers`**, que só serve para a Cloudflare. Apaga os ficheiros antigos de `assets/`, porque os nomes mudam a cada versão.
4. Confirma com `git status` que só mudou `nome-do-cafe/`. Não mexas no portefólio.
5. Abre o pull request e espera que o Pedro aprove.
6. Depois de publicado, compara o online com o `dist/` e abre o site e a área do dono (`#gestao`):

   ```bash
   curl -s https://pedro-santos-dev-alt.github.io/nome-do-cafe/ | diff - dist/index.html
   ```

7. Só então diz que está no ar.

## Se não aparecer

- Vê o separador Actions do repositório do portefólio. A 30/12/2026 a publicação ficou horas na fila, durante uma avaria do GitHub Actions. Consulta https://www.githubstatus.com antes de mexer no código.
- Uma publicação antiga que arranque tarde pode repor uma versão anterior. Nesse caso, volta a publicar a atual.

## Cloudflare

Este repositório está ligado ao Workers Builds da Cloudflare, mas a demonstração não é publicada por aí: falta a configuração (ver "Problemas conhecidos" no `CLAUDE.md`). Não a juntes sem o Pedro decidir.

## Se o endereço mudar

Atualiza `canonical`, `og:url` e `og:image` no `index.html`, e o link no `README.md` e no `CLAUDE.md`.

## Mostrar sem publicar

`npm run build:demo` cria `dist-demo/index.html`, um só ficheiro que abre com duplo clique e sem internet.
