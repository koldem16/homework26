// 1. Написать функцию double, которая принимает число и возвращает его удвоенное значение (стрелочная функция).

const double = num => num * 2;
console.log(double(5));  // 10
console.log(double(3.5)); // 7
console.log(double(-2));  // -4

// 2. Создать функцию isAdult, принимающую возраст и возвращающую true, если возраст ≥ 18.
const isAdult = age => age >= 18;
console.log(isAdult(17));  // false
console.log(isAdult(18));  // true
console.log(isAdult(25));  // true
console.log(isAdult(16.5)); // false

// 3. Функция getLastChar, принимающая строку и возвращающая её последний символ.
const getLastChar = str => str[str.length - 1];
console.log(getLastChar("Hello"));     // "o"
console.log(getLastChar("JavaScript")); // "t"

// 4. Функция sum, принимающая два числа и возвращающая их сумму.
const sum = (a, b) => a + b;
console.log(sum(5, 3));    // 8
console.log(sum(10, -2));  // 8

// 5. Функция startsWithA, возвращает true, если строка начинается с буквы A или a.
const startsWithA = str => str.toLowerCase().startsWith('a');
console.log(startsWithA("Apple"));   // true
console.log(startsWithA("banana"));  // false