'use strict';

// day-02 · Shartlar, turlar va mantiq
// Har dars alohida { } blokda: o'zgaruvchi nomlari bir-biriga xalaqit bermaydi.
// Ishga tushirish: node day-02/script.js yoki index.html → F12 → Console

// ===== if / else =====
// ❓ Kod qanday qilib ikki yo'ldan birini tanlaydi? Masalan: "yoshi 18 dan katta bo'lsa — ruxsat, bo'lmasa — hali erta".
{
  const age = 16;

  if (age >= 18) {
    console.log('Guvohnoma olishing mumkin 🚗');
  } else {
    const yearsLeft = 18 - age;
    console.log(`Hali erta. Yana ${yearsLeft} yil kut`);
  }
  // → Hali erta. Yana 2 yil kut
}

// ===== Type Conversion and Coercion =====
// ❓ Satr bilan son qo'shilsa yoki ayirilsa nima bo'ladi?
{
  console.log(Number('1991') + 18); // 2009
  console.log('10' - 4); // 6
  console.log('10' + 4); // '104'
  console.log(Number('abc')); // NaN
}

// ===== Truthy and Falsy Values =====
// ❓ Shart ichiga true/false emas, oddiy qiymat yozilsa-chi?
{
  const money = 0;
  console.log(money ? 'Pul bor' : "Pul yo'q"); // Pul yo'q
  console.log(Boolean(''), Boolean('0'), Boolean({})); // false true true
}

// ===== Equality Operators: == vs. === =====
// ❓ Nega 18 == '18' rost?
{
  console.log(18 == '18'); // true
  console.log(18 === '18'); // false
  console.log(Number('18') === 18); // true
}

// ===== Boolean Logic va Logical Operators =====
// ❓ Bir nechta shart birga qanday tekshiriladi?
{
  const hasLicense = true;
  const isTired = false;
  console.log(hasLicense && !isTired); // true
  console.log(isTired || hasLicense); // true
}

// ===== The switch Statement =====
// ❓ Bitta qiymat ko'p variant bilan solishtirilsa, if / else zanjiri o'rniga nima yozaman?
{
  const day = 'seshanba';
  switch (day) {
    case 'dushanba':
      console.log('Reja');
      break;
    case 'seshanba':
    case 'chorshanba':
      console.log('Kod yozish'); // shu chiqadi
      break;
    default:
      console.log('Dam olish');
  }
}

// ===== Statements and Expressions =====
// ❓ ${} ichiga nega if yozib bo'lmaydi?
{
  console.log(`Yoshim: ${2026 - 2000}`); // Yoshim: 26
}

// ===== The Conditional (Ternary) Operator =====
// ❓ if / else ni bitta qatorda qanday yozaman?
{
  const bill = 275;
  const tip = bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2;
  console.log(`Choy puli: ${tip}`); // Choy puli: 41.25
}

// ===== JavaScript Releases: ES5, ES6+ and ESNext =====
// ❓ Eski saytlar yangi brauzerda nega buzilmaydi?
{
  const greet = name => `Salom, ${name}`; // const, arrow, template literal — hammasi ES6
  console.log(greet('Ali')); // Salom, Ali
}

// ===== CHALLENGE #2: BMI natijasini matn bilan chiqarish =====
{
  const massMark = 78;
  const heightMark = 1.69;
  const massJohn = 92;
  const heightJohn = 1.95;

  const BMIMark = massMark / (heightMark * heightMark);
  const BMIJohn = massJohn / (heightJohn * heightJohn);

  if (BMIMark > BMIJohn) {
    console.log(`Mark's BMI ${BMIMark} is higher than John's ${BMIJohn}`);
  } else {
    console.log(`John's BMI ${BMIJohn} is higher than Mark's ${BMIMark}!`);
  }
}

// ===== CHALLENGE #3: ikki jamoaning o'rtacha bali =====
// G'olib — o'rtachasi katta va kamida 100 ball olgan jamoa.
{
  const avgDolphins = (97 + 112 + 101) / 3;
  const avgKoalas = (109 + 95 + 123) / 3;
  console.log(avgDolphins.toFixed(1), avgKoalas.toFixed(1)); // 103.3 109.0

  if (avgDolphins > avgKoalas && avgDolphins >= 100) {
    console.log('Dolphins yutdi 🏆');
  } else if (avgKoalas > avgDolphins && avgKoalas >= 100) {
    console.log('Koalas yutdi 🏆'); // shu chiqadi
  } else if (avgDolphins === avgKoalas && avgDolphins >= 100) {
    console.log('Durang');
  } else {
    console.log("G'olib yo'q");
  }
}

// ===== CHALLENGE #4: choy puli (ternary bilan) =====
// Hisob 50–300 oralig'ida bo'lsa 15%, aks holda 20%.
{
  const bill = 430;
  const tip = bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2;
  console.log(`Hisob ${bill}, choy puli ${tip}, jami ${bill + tip}`); // 430, 86, 516
}
