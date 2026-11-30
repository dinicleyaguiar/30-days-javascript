const numeroAleatorio = Math.floor(Math.random() * 100) + 1;

const palpite = parseInt(prompt('Adivinhe o número entre 1 e 100:'));

if (palpite < numeroAleatorio) {
  alert('O número é maior!');
} else if (palpite > numeroAleatorio) {
  alert('O número é menor!');
} else {
  alert('Parabéns! Você acertou!');
}