'use strict';

// day-09 · Engine, scope, call stack
// Har dars alohida { } blokda: o'zgaruvchi nomlari bir-biriga xalaqit bermaydi.
// Ishga tushirish: node day-09/script.js yoki index.html → F12 → Console

// ===== An High-Level Overview of JavaScript =====
// ❓ JS qanday til?
{
  let x = 23;
  x = 'matn'; // dinamik tip
  const run = fn => fn(); // funksiya argument bo'ladi
  console.log(run(() => x)); // matn
}

// ===== The JavaScript Engine and Runtime =====
// ❓ Engine va runtime farqi nima?
{
  setTimeout(() => console.log('2'), 0); // navbatda kutadi
  console.log('1'); // avval shu chiqadi
}

// ===== Execution Contexts and The Call Stack =====
// ❓ JS qaysi funksiya ichida ekanini qanday biladi?
{
  const first = () => {
    const a = second();
    return a + 1;
  };
  const second = () => 2;
  console.log(first()); // 3 — stack: global → first → second
}

// ===== Scope and The Scope Chain =====
// ❓ O'zgaruvchi qayerda ko'rinadi?
{
  const name1 = 'Ali';
  function outer() {
    const age = 26;
    function inner() {
      return `${name1}, ${age}`;
    }
    return inner();
  }
  console.log(outer()); // Ali, 26
}

// ===== Scoping in Practice =====
// ❓ Ichki blokda xuddi shu nomli o'zgaruvchi bo'lsa-chi?
{
  const city = 'Xiva';
  if (true) {
    const city = 'Urganch'; // boshqa o'zgaruvchi
    var leaked = 'var tashqarida ham bor';
    console.log(city); // Urganch
  }
  console.log(city, '|', leaked); // Xiva | var tashqarida ham bor
}

// ===== Variable Environment: Hoisting and The TDZ =====
// ❓ E'londan oldin ishlatsam nima bo'ladi?
{
  console.log(sum(2, 3)); // 5
  console.log(v); // undefined
  function sum(a, b) {
    return a + b;
  }
  var v = 10;
}
