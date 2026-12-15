'use strict';

// day-10 · mashq.js yechimi. Avval mashq.js ni o'zim yechaman, keyin solishtiraman.

// 1-mashq: hoisting
console.log(me); // undefined
for (const read of [() => job, () => year]) {
  try {
    read();
  } catch (err) {
    console.log(err.name); // ReferenceError (ikki marta)
  }
}
var me = 'Ali';
let job = 'dasturchi';
const year = 2000;

// 2-mashq: this 4 holatda
const user = {
  name: 'Ali',
  method() {
    return this.name;
  },
  arrow: () => typeof this, // tashqi this: brauzerda window, Node'da module.exports
};
const plain = function () {
  return this;
};
console.log(user.method()); // Ali        — 1) metod
console.log(plain()); // undefined  — 2) oddiy funksiya (strict)
console.log(user.arrow()); // object     — 3) arrow, user emas!
if (typeof document !== 'undefined') {
  // 4) listener — this bosilgan element
  document.body.addEventListener('click', function () {
    console.log(this === document.body); // true
  });
}

// 3-mashq: metodni ko'chirish
const other = { name: 'Vali' };
other.method = user.method;
console.log(other.method()); // Vali — nuqtadan oldingi obyekt
