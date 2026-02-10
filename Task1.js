let numbers = [2, 5, 8, 11, 14];

// 1.map
let double = numbers.map(n => n * 2);

// 2.filter
let even = numbers.filter(n => n % 2 === 0);

// 3.reduce
let sum = numbers.reduce((a, b) => a + b, 0);

// 4.number greater than 10
let greaterthan10 = numbers.find(n => n > 10);

// 5.includes a value
let specific = numbers.includes(5);

console.log(double);
console.log(even);
console.log(sum);
console.log(greaterthan10);
console.log(specific);
