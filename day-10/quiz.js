const perguntas = [
  { texto: 'Qual é o operador de atribuição em JavaScript?', resposta: '=' },
  { texto: 'Qual é o tipo de dado que armazena valores verdadeiros ou falsos?', resposta: 'boolean' },
  { texto: 'Qual palavra-chave é usada para definir uma função?', resposta: 'function' }
];

let pontuacao = 0;

perguntas.forEach(p => {
  const resposta = prompt(p.texto).toLowerCase();
  if (resposta === p.resposta) {
    pontuacao++;
    alert('Correto!');
  } else {
    alert('Errado!');
  }
});

alert(`Você acertou ${pontuacao} de 3 perguntas!`);