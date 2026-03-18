//  !codice scritto con cicli for, variabili con valore 0 e array vuoto! //
// let numbers = [3, 5, 10, 2, 8];
// let sum = 0;

// for (let i = 0; i < numbers.length; i++) {
//   sum += numbers[i];
// }
// console.log(sum);
// let average = sum / numbers.length;
// console.log(average);

// let lowerValues  = [];

// for (let i = 0; i < numbers.length; i++) {
//   if (numbers[i] < average) {
//     lowerValues.push(numbers[i]);
//   }
// }
// console.log(lowerValues);

// !secondo modo con reduce e filter! //
let numbers = [3, 5, 10, 2, 8];
let sum = numbers.reduce((acc, num) => acc + num);
console.log(sum);

let lowerValues = sum / numbers.length;
console.log(lowerValues);

let lowerAverageValues = numbers.filter((num) => num < lowerValues);
console.log(lowerAverageValues);
