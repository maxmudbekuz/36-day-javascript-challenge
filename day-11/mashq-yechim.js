'use strict';

// day-11 · mashq.js yechimi. Avval mashq.js ni o'zim yechaman, keyin solishtiraman.

// 1-mashq: CHALLENGE #1 → script.js da

// 2-mashq: book
const book = {
  title: 'Algorithms',
  author: ['Robert Sedgewick', 'Kevin Wayne'],
  keywords: ['computer science', 'programming', 'algorithms'],
};
const {
  title,
  author,
  keywords: [first, second],
  programmingLanguage = 'unknown',
} = book;
console.log(title, author, first, second, programmingLanguage);

// 3-mashq: istalgancha sonni qo'shish
const sum = function (...numbers) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) total += numbers[i];
  return total;
};
console.log(sum(1, 2, 3)); // 6
console.log(sum(...[4, 5])); // 9
