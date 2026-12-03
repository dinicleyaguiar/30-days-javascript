const carro = {
  marca: 'Ford',
  modelo: 'Mustang',
  ano: 2022,
  ligar() {
    console.log('Vrum! O carro está ligado.');
  }
};

// Teste o objeto
console.log('Marca:', carro.marca);
console.log('Modelo:', carro.modelo);
carro.ligar();