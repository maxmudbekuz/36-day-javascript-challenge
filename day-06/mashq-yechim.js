'use strict';

// day-06 · mashq.js yechimi. Avval mashq.js ni o'zim yechaman, keyin solishtiraman.

// 1-mashq: printForecast → script.js da (CHALLENGE #1)

// 2-mashq: ataylab xatoli findMax
const findMaxBug = function (arr) {
  let max = 0; // ❌ hamma son manfiy bo'lsa, 0 dan kattasi topilmaydi
  for (let i = 0; i < arr.length; i++) {
    // debugger; // DevTools ochiq bo'lsa, shu yerda to'xtaydi
    if (arr[i] > max) max = arr[i];
  }
  return max;
};
console.log(findMaxBug([-5, -2, -9])); // 0 ← noto'g'ri

const findMax = function (arr) {
  let max = arr[0]; // ✅ massivning o'z elementidan boshlaymiz
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
  }
  return max;
};
console.log(findMax([-5, -2, -9])); // -2
