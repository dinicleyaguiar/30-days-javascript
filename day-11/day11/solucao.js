function somaNumerosPares(arr) {
  // Filtra números pares
  const pares = arr.filter(num => num % 2 === 0);
  // Calcula soma usando reduce
  const soma = pares.reduce((total, num) => total + num, 0);
  return soma;
}

// Teste
console.log(somaNumerosPares([1, 2, 3, 4, 5, 6])); // Deve retornar 12