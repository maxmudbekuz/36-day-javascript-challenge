'use strict';

// day-04 · Obyektlar va sikllar
// Har dars alohida { } blokda: o'zgaruvchi nomlari bir-biriga xalaqit bermaydi.
// Ishga tushirish: node day-04/script.js yoki index.html → F12 → Console

// ===== Introduction to Objects =====
// ❓ Qiymatlarga raqam emas, nom bilan murojaat qilsam-chi?
{
  const ali = { firstName: 'Ali', job: 'dasturchi', friends: ['Vali', 'Hasan'] };
  console.log(ali.friends.length); // 2
}

// ===== Dot vs. Bracket Notation =====
// ❓ Kalit nomi o'zgaruvchida bo'lsa, qanday olaman?
{
  const ali = { firstName: 'Ali', lastName: 'Karimov' };
  const key = 'Name';
  console.log(ali['first' + key], ali['last' + key]); // Ali Karimov
  ali.city = 'Urganch';
  console.log(ali.city); // Urganch
}

// ===== Object Methods =====
// ❓ Obyekt o'z ma'lumoti bilan o'zi ishlay oladimi?
{
  const ali = {
    birthYear: 2000,
    calcAge: function () {
      this.age = 2026 - this.birthYear; // bir marta hisoblab saqlaymiz
      return this.age;
    },
  };
  console.log(ali.calcAge(), ali.age); // 26 26
}

// ===== Iteration: The for Loop =====
// ❓ Bir ishni 10 marta qanday takrorlayman?
{
  for (let rep = 1; rep <= 3; rep++) {
    console.log(`${rep}-takror`); // 1-takror, 2-takror, 3-takror
  }
}

// ===== Looping Arrays, Breaking and Continuing =====
// ❓ Massivning hamma elementini qanday aylanaman?
{
  const data = ['Ali', 26, 'dasturchi', true];
  const texts = [];
  for (let i = 0; i < data.length; i++) {
    if (typeof data[i] !== 'string') continue;
    texts.push(data[i]);
  }
  console.log(texts); // [ 'Ali', 'dasturchi' ]
}

// ===== Looping Backwards and Loops in Loops =====
// ❓ Massivni oxiridan qanday aylanaman?
{
  const a = ['bir', 'ikki', 'uch'];
  for (let i = a.length - 1; i >= 0; i--) console.log(i, a[i]); // 2 uch, 1 ikki, 0 bir
  for (let ex = 1; ex <= 2; ex++)
    for (let rep = 1; rep <= 2; rep++) console.log(`${ex}-mashq, ${rep}-takror`);
}

// ===== The while Loop =====
// ❓ Takrorlar soni oldindan noma'lum bo'lsa-chi?
{
  let dice = Math.trunc(Math.random() * 6) + 1;
  while (dice !== 6) {
    console.log(`Zar: ${dice}`);
    dice = Math.trunc(Math.random() * 6) + 1;
  }
  console.log('6 tushdi!');
}

// ===== CHALLENGE #3: BMI (obyekt va metod bilan) =====
{
  const calcBMI = function () {
    this.bmi = this.mass / this.height ** 2;
    return this.bmi;
  };
  const mark = { fullName: 'Mark Miller', mass: 78, height: 1.69, calcBMI };
  const john = { fullName: 'John Smith', mass: 92, height: 1.95, calcBMI };

  mark.calcBMI();
  john.calcBMI();
  const [high, low] = mark.bmi > john.bmi ? [mark, john] : [john, mark];
  console.log(
    `${high.fullName} (${high.bmi.toFixed(1)}) > ${low.fullName} (${low.bmi.toFixed(1)})`,
  ); // Mark Miller (27.3) > John Smith (24.2)
}

// ===== CHALLENGE #4: choy puli (sikl bilan) =====
{
  const calcTip = bill => (bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2);
  const bills = [22, 295, 176, 440, 37, 105, 10, 1100, 86, 52];
  const tips = [];
  const totals = [];

  for (let i = 0; i < bills.length; i++) {
    const tip = calcTip(bills[i]);
    tips.push(tip);
    totals.push(bills[i] + tip);
  }

  const calcAverage = function (arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) sum += arr[i];
    return sum / arr.length;
  };
  console.log(tips.length, totals.length); // 10 10
  console.log(calcAverage(totals).toFixed(2)); // 275.19
}
