function processValues([a, b], { name, age }) {
  return { a, b, name, age };
}

// Teste
console.log(processValues([10, 20], { name: 'João', age: 30 }));