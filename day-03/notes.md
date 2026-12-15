# 📒 3-bosqich · Funksiyalar va massivlar

**Darslar:** 3-bo'lim (JavaScript Fundamentals – Part 2), boshidan *CHALLENGE #2* gacha

## 🧠 Konspekt

### Activating Strict Mode

❓ **Savol:** Nomda xato qilsam, JS nega indamaydi?

💡 **Qoida:** Faylning birinchi qatoriga `'use strict';` yozaman. Shunda jim o'tadigan xatolar ko'rinadi.

💻 **Misol:**

```js
'use strict';
let hasLicense = false;
// hasLicens = true; // ❌ ReferenceError — strict mode'siz yangi global o'zgaruvchi yaratilardi
console.log(hasLicense); // false
```

⚠️ **Tuzoq:** Undan oldin boshqa kod tursa, strict mode yoqilmaydi.

---

### Functions

❓ **Savol:** Bir xil kodni qayta-qayta yozmaslik uchun nima qilaman?

💡 **Qoida:** Funksiya parametr oladi, ishlaydi va `return` bilan natija qaytaradi. Chaqirgandagi qiymat — argument.

💻 **Misol:**

```js
function juice(apples, oranges) {
  return `${apples} olma va ${oranges} apelsindan sharbat`;
}
console.log(juice(5, 0)); // 5 olma va 0 apelsindan sharbat
```

⚠️ **Tuzoq:** `return` bo'lmasa, natija `undefined`. `return` dan keyingi kod ishlamaydi.

---

### Function Declarations vs. Expressions

❓ **Savol:** Ikki xil yozuvning amaliy farqi nima?

💡 **Qoida:** Declaration e'londan oldin ham chaqiriladi. Expression — o'zgaruvchiga saqlangan qiymat, faqat e'londan keyin ishlaydi.

💻 **Misol:**

```js
console.log(age1(2000)); // 26
function age1(year) {
  return 2026 - year;
}
const age2 = function (year) {
  return 2026 - year;
};
console.log(age2(2000)); // 26
```

⚠️ **Tuzoq:** `age2` ni e'londan oldin chaqirsam, ReferenceError.

---

### Arrow Functions

❓ **Savol:** Bir qatorlik funksiyani qanday qisqartiraman?

💡 **Qoida:** Bitta parametr va bitta ifoda bo'lsa, qavs va `return` kerak emas. Ko'p qatorli bo'lsa, `{ }` va `return` yoziladi.

💻 **Misol:**

```js
const calcAge = year => 2026 - year;
const untilRetire = (year, name) => {
  const left = 65 - calcAge(year);
  return `${name}: ${left} yil qoldi`;
};
console.log(untilRetire(2000, 'Ali')); // Ali: 39 yil qoldi
```

⚠️ **Tuzoq:** `{ }` qo'yib `return` ni unutsam, `undefined` qaytadi. Arrow'ning o'z `this` i yo'q.

---

### Functions Calling Other Functions

❓ **Savol:** Bir funksiya natijasini boshqasida qanday ishlataman?

💡 **Qoida:** Funksiya ichidan boshqasini chaqiraman. Takroriy mantiq bitta joyda turadi (DRY).

💻 **Misol:**

```js
const cut = fruit => fruit * 4;
const mix = (a, b) => `${cut(a)} bo'lak olma, ${cut(b)} bo'lak apelsin`;
console.log(mix(2, 3)); // 8 bo'lak olma, 12 bo'lak apelsin
```

⚠️ **Tuzoq:** Har funksiyaning parametri o'ziniki. Nomi bir xil bo'lsa ham boshqa o'zgaruvchi.

---

### Introduction to Arrays

❓ **Savol:** Ko'p qiymatni bitta o'zgaruvchida qanday saqlayman?

💡 **Qoida:** Massiv — tartibli ro'yxat, indeks 0 dan. Oxirgisi: `arr[arr.length - 1]`.

💻 **Misol:**

```js
const friends = ['Ali', 'Vali', 'Hasan'];
console.log(friends[0], friends[friends.length - 1]); // Ali Hasan
friends[1] = 'Husan';
console.log(friends); // [ 'Ali', 'Husan', 'Hasan' ]
```

⚠️ **Tuzoq:** `const` massivni himoya qilmaydi: ichi o'zgaradi, faqat qayta tayinlab bo'lmaydi.

---

### Basic Array Operations (Methods)

❓ **Savol:** Elementni qanday qo'shaman, o'chiraman va qidiraman?

💡 **Qoida:** `push` oxiriga, `unshift` boshiga qo'shadi. `pop` oxiridan, `shift` boshidan o'chiradi. `indexOf` o'rnini, `includes` bor-yo'qligini aytadi.

💻 **Misol:**

```js
const a = ['Ali', 'Vali'];
console.log(a.push('Hasan')); // 3 — yangi uzunlik
console.log(a.pop()); // Hasan — o'chirilgan element
console.log(a.indexOf('Vali'), a.indexOf('Bek')); // 1 -1
console.log(a.includes('Ali')); // true
```

⚠️ **Tuzoq:** `includes` `===` bilan solishtiradi: `[23].includes('23')` → `false`.

## 🏆 CHALLENGE yechimlari

### CHALLENGE #1: jamoalar o'rtachasi (funksiya bilan)

Bu safar g'olib raqibidan kamida 2 barobar ko'p ball olishi kerak.

```js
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
```

### CHALLENGE #2: choy puli (massiv bilan)

```js
const calcTip = bill => (bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2);

const bills = [125, 555, 44];
const tips = [calcTip(bills[0]), calcTip(bills[1]), calcTip(bills[2])];
const totals = [bills[0] + tips[0], bills[1] + tips[1], bills[2] + tips[2]];
console.log(tips); // [ 18.75, 111, 8.8 ]
console.log(totals); // [ 143.75, 666, 52.8 ]
```
