'use strict';

// day-03 · Funksiyalar va massivlar
// Har dars alohida { } blokda: o'zgaruvchi nomlari bir-biriga xalaqit bermaydi.
// Ishga tushirish: node day-03/script.js yoki index.html → F12 → Console

// ===== Activating Strict Mode =====
// ❓ Nomda xato qilsam, JS nega indamaydi?
{
  let hasLicense = false;
  // hasLicens = true; // ❌ ReferenceError — strict mode'siz yangi global o'zgaruvchi yaratilardi
  console.log(hasLicense); // false
}

// ===== Functions =====
// ❓ Bir xil kodni qayta-qayta yozmaslik uchun nima qilaman?
{
  function juice(apples, oranges) {
    return `${apples} olma va ${oranges} apelsindan sharbat`;
  }
  console.log(juice(5, 0)); // 5 olma va 0 apelsindan sharbat
}

// ===== Function Declarations vs. Expressions =====
// ❓ Ikki xil yozuvning amaliy farqi nima?
{
  console.log(age1(2000)); // 26
  function age1(year) {
    return 2026 - year;
  }
  const age2 = function (year) {
    return 2026 - year;
  };
  console.log(age2(2000)); // 26
}

// ===== Arrow Functions =====
// ❓ Bir qatorlik funksiyani qanday qisqartiraman?
{
  const calcAge = year => 2026 - year;
  const untilRetire = (year, name) => {
    const left = 65 - calcAge(year);
    return `${name}: ${left} yil qoldi`;
  };
  console.log(untilRetire(2000, 'Ali')); // Ali: 39 yil qoldi
}

// ===== Functions Calling Other Functions =====
// ❓ Bir funksiya natijasini boshqasida qanday ishlataman?
{
  const cut = fruit => fruit * 4;
  const mix = (a, b) => `${cut(a)} bo'lak olma, ${cut(b)} bo'lak apelsin`;
  console.log(mix(2, 3)); // 8 bo'lak olma, 12 bo'lak apelsin
}

// ===== Introduction to Arrays =====
// ❓ Ko'p qiymatni bitta o'zgaruvchida qanday saqlayman?
{
  const friends = ['Ali', 'Vali', 'Hasan'];
  console.log(friends[0], friends[friends.length - 1]); // Ali Hasan
  friends[1] = 'Husan';
  console.log(friends); // [ 'Ali', 'Husan', 'Hasan' ]
}

// ===== Basic Array Operations (Methods) =====
// ❓ Elementni qanday qo'shaman, o'chiraman va qidiraman?
{
  const a = ['Ali', 'Vali'];
  console.log(a.push('Hasan')); // 3 — yangi uzunlik
  console.log(a.pop()); // Hasan — o'chirilgan element
  console.log(a.indexOf('Vali'), a.indexOf('Bek')); // 1 -1
  console.log(a.includes('Ali')); // true
}

// ===== CHALLENGE #1: jamoalar o'rtachasi (funksiya bilan) =====
// Bu safar g'olib raqibidan kamida 2 barobar ko'p ball olishi kerak.
{
  const calcAverage = (a, b, c) => (a + b + c) / 3;

  const checkWinner = function (avgDolphins, avgKoalas) {
    if (avgDolphins >= 2 * avgKoalas) {
      return `Dolphins yutdi (${avgDolphins} : ${avgKoalas})`;
    }
    if (avgKoalas >= 2 * avgDolphins) {
      return `Koalas yutdi (${avgKoalas} : ${avgDolphins})`;
    }
    return "G'olib yo'q";
  };

  console.log(checkWinner(calcAverage(44, 23, 71), calcAverage(65, 54, 49))); // G'olib yo'q
  console.log(checkWinner(calcAverage(85, 54, 41), calcAverage(23, 34, 27))); // Dolphins yutdi (60 : 28)
}

// ===== CHALLENGE #2: choy puli (massiv bilan) =====
{
  const calcTip = bill => (bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2);

  const bills = [125, 555, 44];
  const tips = [calcTip(bills[0]), calcTip(bills[1]), calcTip(bills[2])];
  const totals = [bills[0] + tips[0], bills[1] + tips[1], bills[2] + tips[2]];
  console.log(tips); // [ 18.75, 111, 8.8 ]
  console.log(totals); // [ 143.75, 666, 52.8 ]
}
