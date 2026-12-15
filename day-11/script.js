'use strict';

// day-11 · Destructuring, spread/rest, ??
// Har dars alohida { } blokda: o'zgaruvchi nomlari bir-biriga xalaqit bermaydi.
// Ishga tushirish: node day-11/script.js yoki index.html → F12 → Console

// ===== Destructuring Arrays =====
// ❓ Massiv elementlarini bitta qatorda o'zgaruvchilarga qanday bo'laman?
{
  const [first, , third] = ['bir', 'ikki', 'uch'];
  console.log(first, third); // bir uch
  let a = 1;
  let b = 2;
  [a, b] = [b, a]; // o'rin almashtirish
  console.log(a, b); // 2 1
  const [p = 1, q = 1] = [8];
  console.log(p, q); // 8 1
  const [x, [y, z]] = [2, [5, 6]]; // ichma-ich
  console.log(x, y, z); // 2 5 6
}

// ===== Destructuring Objects =====
// ❓ Obyektdan kerakli xossalarni qanday olaman?
{
  const cafe = { name: 'Xiva', hours: { fri: { open: 11, close: 23 } } };
  const {
    name: cafeName,
    menu = [],
    hours: {
      fri: { open, close },
    },
  } = cafe;
  console.log(cafeName, menu, open, close); // Xiva [] 11 23
  const order = ({ time = '20:00', address }) => `${address}, ${time}`;
  console.log(order({ address: 'Urganch' })); // Urganch, 20:00
}

// ===== The Spread Operator (...) =====
// ❓ Massiv yoki obyektni yoyib, yangisini qanday yasayman?
{
  const menu = ['Osh', 'Lagmon'];
  const newMenu = [...menu, 'Manti'];
  console.log(newMenu); // [ 'Osh', 'Lagmon', 'Manti' ]
  console.log(Math.max(...[3, 9, 5])); // 9
  console.log([...'Ali']); // [ 'A', 'l', 'i' ]
  const user = { name: 'Ali', age: 26 };
  console.log({ ...user, age: 27 }); // { name: 'Ali', age: 27 }
}

// ===== Rest Pattern and Parameters =====
// ❓ Qolgan elementlarni bitta massivga qanday yig'aman?
{
  const [first, ...others] = [1, 2, 3, 4];
  console.log(first, others); // 1 [ 2, 3, 4 ]
  const { name, ...info } = { name: 'Ali', age: 26, job: 'dasturchi' };
  console.log(info); // { age: 26, job: 'dasturchi' }
  const count = (...args) => args.length;
  console.log(count(5, 5, 5)); // 3
}

// ===== Short Circuiting (&& and ||) =====
// ❓ || va && faqat true/false qaytaradimi?
{
  console.log('' || 'Ali'); // Ali — default qiymat
  console.log(0 && 'Ali'); // 0
  console.log(7 && 'Ali'); // Ali
  const user = { hi: () => 'Salom' };
  console.log(user.hi && user.hi()); // Salom — metod bor bo'lsagina chaqiriladi
}

// ===== The Nullish Coalescing Operator (??) =====
// ❓ 0 ni saqlab qoladigan default qanday yoziladi?
{
  const guests = 0;
  console.log(guests || 10); // 10 — noto'g'ri
  console.log(guests ?? 10); // 0 — to'g'ri
}

// ===== Logical Assignment Operators =====
// ❓ a = a ?? 10 ni qanday qisqartiraman?
{
  const r1 = { guests: 0 };
  const r2 = { owner: 'Vali' };
  r1.guests ??= 10;
  r2.guests ??= 10;
  r2.owner &&= '<ANONIM>';
  console.log(r1, r2); // { guests: 0 } { owner: '<ANONIM>', guests: 10 }
}

// ===== CHALLENGE #1: futbol o'yini (o'z ma'lumotim bilan) =====
{
  const game = {
    team1: 'Xorazm',
    team2: 'Buxoro',
    players: [
      ['Aliyev', 'Karimov', 'Saidov', 'Rahimov', 'Yusupov'],
      ['Olimov', 'Nazarov', 'Qodirov', 'Tursunov', 'Ergashev'],
    ],
    score: '3:1',
    scored: ['Saidov', 'Yusupov', 'Saidov', 'Qodirov'],
    odds: { team1: 1.8, x: 3.2, team2: 4.5 },
  };

  // 1) Har jamoa alohida massivga
  const [players1, players2] = game.players;
  // 2) Birinchisi darvozabon, qolganlari maydonda
  const [gk, ...fieldPlayers] = players1;
  console.log(gk, fieldPlayers); // Aliyev [ 'Karimov', 'Saidov', 'Rahimov', 'Yusupov' ]
  // 3) Ikkala jamoa birga
  const allPlayers = [...players1, ...players2];
  console.log(allPlayers.length); // 10
  // 4) Zaxiradagilar qo'shildi
  const players1Final = [...players1, 'Bekov', 'Sobirov'];
  console.log(players1Final.length); // 7
  // 5) Ichma-ich destructuring
  const {
    odds: { team1, x: draw, team2 },
  } = game;
  console.log(team1, draw, team2); // 1.8 3.2 4.5
  // 6) Istalgancha ism qabul qiladigan funksiya
  const printGoals = (...players) => console.log(`${players.length} ta gol: ${players.join(', ')}`);
  printGoals(...game.scored); // 4 ta gol: Saidov, Yusupov, Saidov, Qodirov
  // 7) if va ternary'siz: koeffitsiyenti kichik jamoa yutishi ehtimoli kattaroq
  team1 < team2 && console.log(`${game.team1} yutishi ehtimoli kattaroq`);
}
