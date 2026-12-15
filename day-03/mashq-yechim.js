'use strict';

// day-03 · mashq.js yechimi. Avval mashq.js ni o'zim yechaman, keyin solishtiraman.

// 1-mashq: CHALLENGE #1 va #2 → script.js da

// 2-mashq: dunyo aholisidagi ulush (8 mlrd), 3 xil yozuv
function percentageOfWorld1(population) {
  return (population / 8_000_000_000) * 100;
}
const percentageOfWorld2 = function (population) {
  return (population / 8_000_000_000) * 100;
};
const percentageOfWorld3 = population => (population / 8_000_000_000) * 100;
console.log(percentageOfWorld1(80_000_000)); // 1
console.log(percentageOfWorld2(37_000_000).toFixed(2)); // 0.46
console.log(percentageOfWorld3(8_000_000_000)); // 100

// 3-mashq: qo'shnilar
const neighbours = ["Qozog'iston", "Qirg'iziston", 'Tojikiston', "Afg'oniston", 'Turkmaniston'];
neighbours.push('Utopiya');
console.log(neighbours.length); // 6
neighbours.pop();
console.log(neighbours.length); // 5
if (!neighbours.includes('Germaniya')) console.log("Germaniya qo'shni emas");
