'use strict';

// day-04 · mashq.js yechimi. Avval mashq.js ni o'zim yechaman, keyin solishtiraman.

// 1-mashq: CHALLENGE #3 va #4 → script.js da

// 2-mashq: davlat obyekti
const myCountry = {
  country: "O'zbekiston",
  capital: 'Toshkent',
  language: "o'zbek",
  population: 37,
  neighbours: ["Qozog'iston", "Qirg'iziston", 'Tojikiston', "Afg'oniston", 'Turkmaniston'],

  describe: function () {
    console.log(
      `${this.country}: ${this.population} mln aholi, ${this.language} tili, ` +
        `${this.neighbours.length} ta qo'shni, poytaxti ${this.capital}.`,
    );
  },
  checkIsland: function () {
    this.isIsland = this.neighbours.length === 0;
    return this.isIsland;
  },
};
myCountry.describe();
console.log(myCountry.checkIsland()); // false

// 3-mashq: 3 ga bo'linadiganlarini o'tkazish, 40 dan keyin to'xtash
const result = [];
for (let i = 1; i <= 50; i++) {
  if (i > 40) break;
  if (i % 3 === 0) continue;
  result.push(i);
}
console.log(result.join(' ')); // 1 2 4 5 7 ... 38 40
