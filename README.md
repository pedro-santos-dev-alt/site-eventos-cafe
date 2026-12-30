# Site de eventos do café (demonstração)

Site de marcação de eventos para um café com bilhar e setas, com área de gestão e lembretes. Demonstração em React, TypeScript e Vite.

Online: https://pedro-santos-dev-alt.github.io/nome-do-cafe/

- `npm install` e `npm run dev`: abrir em desenvolvimento.
- `npm run build`: versão para alojamento, em `dist/`.
- `npm run build:demo`: um único ficheiro, em `dist-demo/index.html`, que abre com duplo clique e sem internet.

## O que é simulado
Os pedidos ficam guardados só no navegador (`localStorage`). Não há servidor, início de sessão, e-mail nem WhatsApp.

## Dados genéricos a confirmar com o cliente
- `src/data/local.ts`: nome, contactos, dia sem eventos, horários, zonas, lotações, tipos de evento, pacotes, preços e antecedência do lembrete.
- `src/data/textos.ts`: textos, perguntas frequentes e privacidade.
- `src/data/exemplos.ts`: clientes e reservas fictícios.

## Falta para a versão final
Servidor e base de dados, início de sessão do dono, envio de e-mail e WhatsApp, lembrete automático, aviso de privacidade completo, domínio e alojamento.
