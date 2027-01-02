---
name: verificar-site
description: Verificar o site de eventos no browser antes de o entregar, abrir um pull request ou publicar. Usar depois de qualquer alteração ao código, ao design ou aos textos.
---

# Verificar o site

Não há testes automáticos. Corre `npm run build` sem erros, depois `npm run preview`, e usa o Playwright com Chromium ou o browser disponível.

## Percurso completo

1. Entrada: a mesa de bilhar responde a "Dar a tacada" e a puxar a bola branca.
2. Em "Marcar", enviar o formulário vazio mostra os erros e leva ao primeiro campo.
3. Escolher um dia livre, hora, zona, pessoas e contactos, e enviar. Aparece "Pedido registado na demonstração".
4. Em `#gestao`, o pedido aparece com "Feito agora no site". Aceitar.
5. Um segundo pedido para a mesma data, hora e zona não pode ser aceite.
6. Cancelar um evento, bloquear e desbloquear um dia, e confirmar que o calendário do site muda.
7. Histórico: pesquisa e filtro. Lembretes: ver a mensagem e simular um envio.
8. "Repor exemplo" volta ao início.

## Em todas as vistas

- [ ] Computador (1280px) e telemóvel (360px), sem scroll horizontal.
- [ ] Modo claro e escuro.
- [ ] Com e sem movimento reduzido.
- [ ] Consola sem erros e nenhuma imagem partida.
- [ ] Teclado: foco visível, Escape fecha janelas e o foco volta ao sítio.
- [ ] Sem textos de preenchimento nem `[TODO]` à vista.
- [ ] Botões e mensagens dizem o que acontece de verdade; o que é simulado está assinalado.

No fim, diz o que **não** foi testado, por exemplo telemóvel real ou Safari.

Se "não se veem animações" no Windows, confirma primeiro em Definições > Acessibilidade > Efeitos visuais > Efeitos de animação.
