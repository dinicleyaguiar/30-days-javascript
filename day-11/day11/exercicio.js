function somaNumerosPares(arr) {
  return arr.filter(num => num % 2 === 0).reduce((total, num) => total + num, 0);
}

// Teste
console.log(somaNumerosPares([1, 2, 3, 4, 5, 6])); // Deve retornar 12