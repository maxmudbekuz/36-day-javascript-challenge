# 📒 10-bosqich · Hoisting, `this` va xotira

**Darslar:** 8-bo'lim, *Hoisting and TDZ in Practice* dan *Memory Management: Garbage Collection* gacha

## 🧠 Konspekt

### Hoisting and TDZ in Practice

❓ **Savol:** Arrow funksiyani e'londan oldin chaqirsam-chi?

💡 **Qoida:** Qaysi so'z bilan e'lon qilinganiga qarayman. `const`/`let` — ReferenceError. `var` — qiymat `undefined`, chaqirilsa TypeError.

💻 **Misol:**

```js
try {
  addArrow(2, 3);
} catch (err) {
  console.log(err.name); // TypeError — addArrow hali undefined
}
var addArrow = (a, b) => a + b;
console.log(addArrow(2, 3)); // 5
```

⚠️ **Tuzoq:** `if (!numProducts) deleteCart()` — `var numProducts` pastda bo'lsa, `undefined` falsy bo'lib, savat o'chib ketadi.

---

### The this Keyword

❓ **Savol:** `this` nimaga teng?

💡 **Qoida:** Funksiya **qanday chaqirilganiga** bog'liq. Metodda — chaqirgan obyekt, oddiy funksiyada (strict) — `undefined`, arrow'da — tashqi `this`, listener'da (oddiy funksiya) — element.

💻 **Misol:**

```js
'use strict';
const f = function () {
  return this;
};
console.log(f()); // undefined
console.log({ f }.f() !== undefined); // true — metod sifatida chaqirildi
```

⚠️ **Tuzoq:** `this` funksiyaning o'zini ham, uning scope'ini ham bildirmaydi.

---

### The this Keyword in Practice

❓ **Savol:** Metodni boshqa obyektga bersam, `this` o'zgaradimi?

💡 **Qoida:** Ha, `this` nuqtadan oldingi obyekt bo'ladi.

💻 **Misol:**

```js
const ali = {
  year: 2000,
  calcAge() {
    return 2026 - this.year;
  },
};
const vali = { year: 2010 };
vali.calcAge = ali.calcAge; // metodni qarzga olish
console.log(ali.calcAge(), vali.calcAge()); // 26 16
```

⚠️ **Tuzoq:** `const g = ali.calcAge; g()` — nuqta yo'q, strict mode'da `this` `undefined` va TypeError.

---

### Regular Functions vs. Arrow Functions

❓ **Savol:** Metodni arrow bilan yozsam nima bo'ladi?

💡 **Qoida:** Arrow'ning o'z `this` i yo'q, tashqaridan oladi. Shuning uchun metod oddiy funksiya bo'ladi, metod ichidagi yordamchi funksiya esa arrow.

💻 **Misol:**

```js
const ali = {
  year: 2000,
  isAdult() {
    const check = () => 2026 - this.year >= 18; // this = ali
    return check();
  },
};
console.log(ali.isAdult()); // true
```

⚠️ **Tuzoq:** Obyektning `{ }` i scope yaratmaydi. Metod arrow bo'lsa, `this` obyektni bildirmaydi. Arrow'da `arguments` ham yo'q.

---

### Memory Management: Primitives vs. Objects

❓ **Savol:** Nega `const` obyektning ichi o'zgaradi?

💡 **Qoida:** Primitiv qiymat call stack'da, obyekt heap'da saqlanadi. O'zgaruvchida obyektning o'zi emas, unga havola turadi. `const` faqat havolani qotiradi.

💻 **Misol:**

```js
let a = 30;
let b = a; // qiymat ko'chdi
b = 31;
console.log(a, b); // 30 31
const me = { age: 30 };
const friend = me; // havola ko'chdi
friend.age = 31;
console.log(me.age); // 31
```

⚠️ **Tuzoq:** `const copy = obj` nusxa emas, o'sha obyektning ikkinchi nomi.

---

### Object References in Practice (Shallow vs. Deep Copies)

❓ **Savol:** Asl obyektga tegmasdan qanday nusxa olaman?

💡 **Qoida:** Shallow: `{ ...obj }` — faqat birinchi daraja. Ichida massiv yoki obyekt bo'lsa, deep copy: `structuredClone(obj)`.

💻 **Misol:**

```js
const asl = { name: 'Ali', family: ['Vali'] };
const shallow = { ...asl };
const deep = structuredClone(asl);
shallow.name = 'Hasan';
shallow.family.push('Zarina'); // ichki massiv umumiy
deep.family.push('Bek');
console.log(asl); // { name: 'Ali', family: [ 'Vali', 'Zarina' ] }
```

⚠️ **Tuzoq:** Funksiyaga obyekt bersam, u ham havola oladi va asl obyektni o'zgartirib qo'yishi mumkin. `structuredClone` metodli obyektda xato beradi.

---

### Memory Management: Garbage Collection

❓ **Savol:** Keraksiz obyektni xotiradan kim o'chiradi?

💡 **Qoida:** Engine'ning o'zi. Mark-and-sweep: ildizlardan (global, ishlayotgan funksiya) yetib borib bo'lmaydigan obyektlar o'chiriladi.

💻 **Misol:**

```js
let user = { name: 'Ali' };
user = null; // obyektga boshqa havola yo'q, engine keyin tozalaydi
console.log(user); // null
```

⚠️ **Tuzoq:** Memory leak: keraksiz taymer yoki listener havolani ushlab turadi. Keraksiz taymerni `clearInterval`, listenerni `removeEventListener` bilan o'chiraman.
