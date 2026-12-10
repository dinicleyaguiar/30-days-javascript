function sumNumbers(...nums) {
  return nums.reduce((total, num) => total + num, 0);
}

const array1 = [1, 2, 3];
const array2 = [4, 5];
const obj1 = { a: 10, b: 20 };
const obj2 = { c: 30 };

// Combine arrays e objetos
const combinedArray = [...array1, ...array2];
const combinedObj = { ...obj1, ...obj2 };

console.log('Soma:', sumNumbers(1, 2, 3, 4));
console.log('Array combinado:', combinedArray);
console.log('Objeto combinado:', combinedObj);