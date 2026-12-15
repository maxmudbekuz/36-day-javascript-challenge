'use strict';

// day-10 · Hoisting, this va xotira
// Har dars alohida { } blokda: o'zgaruvchi nomlari bir-biriga xalaqit bermaydi.
// Ishga tushirish: node day-10/script.js yoki index.html → F12 → Console

// ===== Hoisting and TDZ in Practice =====
// ❓ Arrow funksiyani e'londan oldin chaqirsam-chi?
{
  try {
    addArrow(2, 3);
  } catch (err) {
    console.log(err.name); // TypeError — addArrow hali undefined
  }
  var addArrow = (a, b) => a + b;
  console.log(addArrow(2, 3)); // 5
}

// ===== The this Keyword =====
// ❓ this nimaga teng?
{
  const f = function () {
    return this;
  };
  console.log(f()); // undefined
  console.log({ f }.f() !== undefined); // true — metod sifatida chaqirildi
}

// ===== The this Keyword in Practice =====
// ❓ Metodni boshqa obyektga bersam, this o'zgaradimi?
{
  const ali = {
    year: 2000,
    calcAge() {
      return 2026 - this.year;
    },
  };
  const vali = { year: 2010 };
  vali.calcAge = ali.calcAge; // metodni qarzga olish
  console.log(ali.calcAge(), vali.calcAge()); // 26 16
}

// ===== Regular Functions vs. Arrow Functions =====
// ❓ Metodni arrow bilan yozsam nima bo'ladi?
{
  const ali = {
    year: 2000,
    isAdult() {
      const check = () => 2026 - this.year >= 18; // this = ali
      return check();
    },
  };
  console.log(ali.isAdult()); // true
}

// ===== Memory Management: Primitives vs. Objects =====
// ❓ Nega const obyektning ichi o'zgaradi?
{
  let a = 30;
  let b = a; // qiymat ko'chdi
  b = 31;
  console.log(a, b); // 30 31
  const me = { age: 30 };
  const friend = me; // havola ko'chdi
  friend.age = 31;
  console.log(me.age); // 31
}

// ===== Object References in Practice (Shallow vs. Deep Copies) =====
// ❓ Asl obyektga tegmasdan qanday nusxa olaman?
{
  const asl = { name: 'Ali', family: ['Vali'] };
  const shallow = { ...asl };
  const deep = structuredClone(asl);
  shallow.name = 'Hasan';
  shallow.family.push('Zarina'); // ichki massiv umumiy
  deep.family.push('Bek');
  console.log(asl); // { name: 'Ali', family: [ 'Vali', 'Zarina' ] }
}

// ===== Memory Management: Garbage Collection =====
// ❓ Keraksiz obyektni xotiradan kim o'chiradi?
{
  let user = { name: 'Ali' };
  user = null; // obyektga boshqa havola yo'q, engine keyin tozalaydi
  console.log(user); // null
}
