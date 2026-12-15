'use strict';

// day-09 · mashq.js yechimi. Avval mashq.js ni o'zim yechaman, keyin solishtiraman.

// 1-mashq: ichma-ich chaqiruvlar. console.trace() call stack'ni ko'rsatadi
const third = () => {
  // console.trace(); // third → second → first → global
  return 1;
};
const second = () => third() + 1;
const first = () => second() + 1;
console.log(first()); // 3

// 2-mashq: kim qayerda ko'rinadi?
const globalVar = 'global';
function test() {
  const funcVar = 'funksiya';
  if (true) {
    const blockVar = 'blok';
    console.log(globalVar, funcVar, blockVar); // uchalasi ham ko'rinadi
  }
  console.log(typeof blockVar); // undefined — blokdan tashqarida yo'q
}
test();
console.log(typeof funcVar); // undefined — funksiyadan tashqarida yo'q

// 3-mashq: e'londan oldin ishlatish
console.log(a); // undefined — var
console.log(declared()); // ishlaydi — function declaration
try {
  console.log(b);
} catch (err) {
  console.log(err.name); // ReferenceError — let, TDZ
}
var a = 1;
let b = 2;
function declared() {
  return 'ishlaydi';
}
