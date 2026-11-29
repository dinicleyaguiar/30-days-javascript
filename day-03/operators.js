/* Calcula média de 3 números e verifica se é maior que 7 */
const num1 = 8;
const num2 = 9;
const num3 = 7;

// Calcula média
const media = (num1 + num2 + num3) / 3;

// Verifica condição
if (media > 7) {
  console.log(`Média ${media.toFixed(2)} é maior que 7`);
} else {
  console.log(`Média ${media.toFixed(2)} não é maior que 7`);
}

// Exemplo de operador resto
console.log('Resto de 10 / 3:', 10 % 3);