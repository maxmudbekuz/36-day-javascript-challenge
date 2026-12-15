'use strict';

// day-02 · mashq.js yechimi. Avval mashq.js ni o'zim yechaman, keyin solishtiraman.

// 1-mashq: CHALLENGE #3 va #4 → script.js da

// 2-mashq: yosh toifasi
const age = 15;
let group;
if (age < 13) group = 'bola';
else if (age < 18) group = "o'smir";
else group = 'katta';
console.log(group); // o'smir

const group2 = age < 13 ? 'bola' : age < 18 ? "o'smir" : 'katta';
console.log(group2); // o'smir

// 3-mashq: coercion
console.log('5' * '2'); // 10  — * ikkalasini songa aylantiradi
console.log('5' + 2); // '52' — + sonni satrga aylantiradi
console.log(true + 1); // 2    — true → 1
console.log(null + 1); // 1    — null → 0
console.log(undefined + 1); // NaN  — undefined → NaN
