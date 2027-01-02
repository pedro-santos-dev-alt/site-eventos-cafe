# Regras do negócio e dados de exemplo

## Pedido pelo dono do café

- Os clientes marcam eventos pelo site, por exemplo um aniversário.
- É um **pedido**: só fica marcado quando o dono aceita.
- O dono precisa de aceitar, cancelar, bloquear datas e ver o histórico.
- Quem já fez um evento recebe um lembrete quando se aproxima a data do último. Quem o recebe é o cliente que marcou, por e-mail e WhatsApp.

## Como a demonstração funciona

As regras estão em `src/utils/reservas.ts`.

- **Estados:** `pendente`, `aceite`, `recusada`, `cancelada`. Um evento aceite com data passada aparece como "Realizado".
- **Conflitos:** só os eventos aceites ocupam lugar. Dois eventos chocam se tiverem a mesma data, a mesma hora e a mesma zona. "Café inteiro" choca com tudo.
- **Dia livre:** há pelo menos uma zona livre numa das horas, o dia não está bloqueado nem fechado, e está dentro do prazo de marcação.
- **Bloquear um dia** não cancela os eventos já aceites.
- **Lembrete:** um por cliente, identificado pelo e-mail, contado a partir do último evento realizado. Repete-se todos os anos. Só para quem o pediu, e não é preciso se a pessoa já voltou a marcar.
- **Dados:** `localStorage`, chave `demo-eventos-v1`. O rascunho do formulário fica em `sessionStorage`. "Repor exemplo" volta ao início.

## Por confirmar com o dono

Valores inventados para a demonstração:

| Dado | Valor de exemplo |
|---|---|
| Nome, morada, telefone e e-mail | "Nome do Café"; contactos por indicar |
| Dia sem eventos | Segunda-feira |
| Horários | Tarde 15:00 às 18:00; noite 20:00 às 23:00 |
| Zonas e lotação | Setas 16; bilhar 12; café inteiro 40 |
| Tipos de evento | Aniversário, encontro de amigos, empresa, torneio, outro |
| Pacotes, por pessoa | Só o espaço 5 €; com lanche 10 €; com jantar 16 € |
| Pagamento | No café, no dia do evento |
| Prazo para marcar | De 2 dias a 12 meses antes |
| Antecedência do lembrete | 30 dias (o dono pode escolher 15, 30, 45 ou 60) |

Falta também saber: quantas mesas e máquinas há, se existem logótipo, cores e fotografias, e se são precisas outras páginas ou idiomas.
