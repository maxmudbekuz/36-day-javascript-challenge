# 📒 10-bosqich · Hoisting, `this` va xotira

**Darslar:** 8-bo'lim, *Hoisting and TDZ in Practice* dan *The this Keyword in Practice* gacha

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

## ⏭ Qolgan darslar

- [ ] Regular Functions vs. Arrow Functions
- [ ] Memory Management: Primitives vs. Objects
- [ ] Object References in Practice (Shallow vs. Deep Copies)
- [ ] Memory Management: Garbage Collection
