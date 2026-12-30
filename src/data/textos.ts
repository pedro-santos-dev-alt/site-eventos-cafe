export const SECCOES = [
  { id: 'espaco', nome: 'O espaço' },
  { id: 'eventos', nome: 'Eventos' },
  { id: 'como-funciona', nome: 'Como funciona' },
  { id: 'marcar', nome: 'Marcar' },
  { id: 'perguntas', nome: 'Perguntas' },
];

export const CENAS = [
  { id: 'escolhes', tom: 'amarelo', titulo: 'Escolhes o dia', texto: 'No calendário, cada bola é um dia livre. Escolhes a hora, a zona e quantas pessoas vão.' },
  { id: 'responde', tom: 'vermelho', titulo: 'O café responde', texto: 'O pedido só fica marcado quando o café o aceita. A resposta chega por e-mail ou WhatsApp, como preferires.' },
  { id: 'lembrete', tom: 'escuro', titulo: 'Um ano depois, avisamos-te', texto: 'Quando se aproxima a data do teu último evento, recebes um lembrete para voltares a marcar. Só se quiseres.' },
] as const;

export const PERGUNTAS = [
  { p: 'A marcação fica logo confirmada?', r: 'Não. Envias um pedido e o café aceita ou recusa. Só fica marcado depois de aceite.' },
  { p: 'Tenho de pagar para fazer o pedido?', r: 'Não. Neste exemplo, o pagamento é feito no café, no dia do evento.' },
  { p: 'Como sei se o pedido foi aceite?', r: 'Recebes a resposta pelo canal que escolheres no pedido: e-mail, WhatsApp ou os dois.' },
  { p: 'O que é o lembrete?', r: 'É uma mensagem enviada antes de fazer um ano do teu último evento no café, para poderes voltar a marcar a tempo. Só a recebes se a pedires.' },
  { p: 'Posso reservar o café inteiro?', r: 'Sim. Escolhe "Café inteiro" no pedido. Só aparece disponível se não houver outro evento à mesma hora.' },
];

export const PRIVACIDADE = [
  'Esta é uma demonstração. O que escreveres no pedido fica guardado só neste navegador e não é enviado a ninguém.',
  'Na versão final, o nome, o e-mail e o telefone servem para responder ao pedido e, se o autorizares, para enviar o lembrete.',
  'Antes de publicar, falta juntar aqui o contacto do café e durante quanto tempo os dados são guardados.',
];
