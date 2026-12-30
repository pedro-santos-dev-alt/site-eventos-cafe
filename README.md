# Site de eventos do café

Site de marcação de eventos para um café com bilhar e setas, com área de gestão e lembretes. Demonstração em React, TypeScript e Vite.

**Ver online:** https://pedro-santos-dev-alt.github.io/nome-do-cafe/

> Isto é uma demonstração. Os dados são de exemplo e nenhum e-mail ou WhatsApp é enviado.

![Entrada do site, com uma mesa de bilhar jogável](docs/entrada.jpg)

## O que faz

**Para quem marca**
- Calendário em que cada bola de bilhar é um dia livre e cada buraco é um dia ocupado ou bloqueado.
- Pedido com hora, zona, tipo de evento, pacote, número de pessoas e estimativa de preço.
- Escolha da resposta por e-mail, WhatsApp ou ambos.
- Lembrete opcional quando se aproxima um ano do último evento.

![Calendário e formulário de marcação](docs/marcar.jpg)

**Para o dono do café**
- Aceitar ou recusar pedidos, com aviso quando a zona já está ocupada.
- Cancelar eventos e bloquear datas.
- Consultar o histórico, com pesquisa e filtro por estado.
- Ver os lembretes agendados e escolher a antecedência.

![Área do dono, com os pedidos por responder](docs/gestao.jpg)

O site tem modo claro e escuro, adapta-se ao telemóvel e respeita a preferência de movimento reduzido.

## Tecnologias

React 18, TypeScript, Vite 6, Tailwind CSS 4, `lucide-react` e Poppins alojada no próprio site.

## Como usar

É preciso ter o [Node.js](https://nodejs.org) instalado (testado com a versão 22).

```bash
npm install
npm run dev
```

| Comando | O que faz |
|---|---|
| `npm run dev` | Abre o site em desenvolvimento |
| `npm run build` | Cria a versão para alojamento, em `dist/` |
| `npm run build:demo` | Cria um único ficheiro, `dist-demo/index.html`, que abre com duplo clique e sem internet |
| `npm run preview` | Mostra a versão criada pelo `build` |

## Onde mudar as coisas

| Ficheiro | Conteúdo |
|---|---|
| `src/data/local.ts` | Nome, contactos, horários, zonas, lotações, pacotes, preços e antecedência do lembrete |
| `src/data/textos.ts` | Secções, perguntas frequentes e privacidade |
| `src/data/exemplos.ts` | Clientes e reservas fictícios |
| `src/utils/reservas.ts` | Regras de disponibilidade e cálculo dos lembretes |
| `src/components/` | Uma secção do site por ficheiro |

## Publicação

O site online está na pasta `nome-do-cafe/` do repositório `pedro-santos-dev-alt.github.io`. Para o atualizar, corre `npm run build` e copia para lá o conteúdo de `dist/`, exceto o ficheiro `_headers`, que só serve para a Cloudflare.

## O que é simulado

Os pedidos ficam guardados no navegador de quem os faz (`localStorage`). Por isso, um pedido feito num telemóvel não aparece noutro computador. Não há servidor nem início de sessão.

## O que falta para a versão final

- [ ] Confirmar com o cliente o nome, os contactos, os horários, as lotações e os preços
- [ ] Servidor e base de dados
- [ ] Início de sessão na área do dono
- [ ] Envio de e-mail e WhatsApp
- [ ] Lembrete automático
- [ ] Aviso de privacidade completo
- [ ] Domínio e alojamento definitivos
