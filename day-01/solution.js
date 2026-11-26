const dificuldade = 10;

// Sua pontuação começa em 0
let pontuacao = 0;

// Função para atualizar a pontuação
function atualizarPontuacao() {
  pontuacao += dificuldade;
}

// Teste o comportamento
atualizarPontuacao();
console.log('Pontuação final:', pontuacao);