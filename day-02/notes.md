# 📒 2-bosqich · Shartlar, turlar va mantiq

**Darslar:** 2-bo'lim (JavaScript Fundamentals – Part 1), *Taking Decisions: if / else* darsidan bo'lim oxirigacha

## 🧠 Konspekt

### if / else

❓ **Savol:** Kod qanday qilib ikki yo'ldan birini tanlaydi? Masalan: "yoshi 18 dan katta bo'lsa — ruxsat, bo'lmasa — hali erta".

💡 **Qoida:** `if (shart)` dagi shart oxir-oqibat `true` yoki `false` ga aylanadi. `true` bo'lsa birinchi `{ }` blok ishlaydi, `false` bo'lsa — `else` bloki. Ikkalasi hech qachon birga ishlamaydi. `else` qismi majburiy emas.

💻 **Misol:**

```js
const age = 16;

if (age >= 18) {
  console.log('Guvohnoma olishing mumkin 🚗');
} else {
  const yearsLeft = 18 - age;
  console.log(`Hali erta. Yana ${yearsLeft} yil kut`);
}
// → Hali erta. Yana 2 yil kut
```

⚠️ **Tuzoq:** `{ }` ichida `let`/`const` bilan e'lon qilingan o'zgaruvchi blokdan tashqarida ko'rinmaydi (`ReferenceError: century is not defined`). Shuning uchun natijani keyin ishlatmoqchi bo'lsam, o'zgaruvchini if dan **oldin** e'lon qilaman: `let century;` → if/else ichida qiymat beraman → keyin `console.log(century)`.

---

### Type Conversion and Coercion

❓ **Savol:** Satr bilan son qo'shilsa yoki ayirilsa nima bo'ladi?

💡 **Qoida:** Conversion — turni o'zim aylantiraman: `Number()`, `String()`. Coercion — JS o'zi aylantiradi: `-`, `*`, `/` satrni songa, `+` esa sonni satrga.

💻 **Misol:**

```js
console.log(Number('1991') + 18); // 2009
console.log('10' - 4); // 6
console.log('10' + 4); // '104'
console.log(Number('abc')); // NaN
```

⚠️ **Tuzoq:** `prompt()` va input qiymati doim satr. `'1991' + 18` xato bermaydi, jimgina `'199118'` chiqaradi.

---

### Truthy and Falsy Values

❓ **Savol:** Shart ichiga `true`/`false` emas, oddiy qiymat yozilsa-chi?

💡 **Qoida:** JS uni boolean'ga aylantiradi. Falsy: `false`, `0`, `''`, `undefined`, `null`, `NaN`. Amalda qolgan hammasi truthy.

💻 **Misol:**

```js
const money = 0;
console.log(money ? "Pul bor" : "Pul yo'q"); // Pul yo'q
console.log(Boolean(''), Boolean('0'), Boolean({})); // false true true
```

⚠️ **Tuzoq:** `0` haqiqiy qiymat bo'lishi mumkin. `if (height)` balandlik 0 bo'lsa ham "berilmagan" deb o'ylaydi.

---

### Equality Operators: == vs. ===

❓ **Savol:** Nega `18 == '18'` rost?

💡 **Qoida:** `==` turlarni tenglashtirib solishtiradi, `===` esa qiymat va turni birga tekshiradi. Doim `===` va `!==` ishlataman.

💻 **Misol:**

```js
console.log(18 == '18'); // true
console.log(18 === '18'); // false
console.log(Number('18') === 18); // true
```

⚠️ **Tuzoq:** `prompt()` natijasini son bilan `===` qilsam, doim `false`. Avval `Number()` kerak.

---

### Boolean Logic va Logical Operators

❓ **Savol:** Bir nechta shart birga qanday tekshiriladi?

💡 **Qoida:** `&&` — hammasi rost bo'lsa, `||` — kamida bittasi rost bo'lsa, `!` — teskarisi.

💻 **Misol:**

```js
const hasLicense = true;
const isTired = false;
console.log(hasLicense && !isTired); // true
console.log(isTired || hasLicense); // true
```

⚠️ **Tuzoq:** `80 <= x <= 100` JS'da kutilgandek ishlamaydi. To'g'risi: `x >= 80 && x <= 100`.

---

### The switch Statement

❓ **Savol:** Bitta qiymat ko'p variant bilan solishtirilsa, `if / else` zanjiri o'rniga nima yozaman?

💡 **Qoida:** `switch` qiymatni har bir `case` bilan `===` orqali solishtiradi. `default` — hech biri mos kelmasa.

💻 **Misol:**

```js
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
```

⚠️ **Tuzoq:** `break` unutilsa, pastdagi `case` lar ham bajarilib ketadi.

---

### Statements and Expressions

❓ **Savol:** `${}` ichiga nega `if` yozib bo'lmaydi?

💡 **Qoida:** Expression qiymat beradi (`3 + 4`, `age >= 18`). Statement harakat bajaradi, qiymat bermaydi (`if`, `switch`). `${}` ichiga faqat expression yoziladi.

💻 **Misol:**

```js
console.log(`Yoshim: ${2026 - 2000}`); // Yoshim: 26
```

⚠️ **Tuzoq:** `const x = if (a) {...}` — SyntaxError.

---

### The Conditional (Ternary) Operator

❓ **Savol:** `if / else` ni bitta qatorda qanday yozaman?

💡 **Qoida:** `shart ? rost bo'lsa : yolg'on bo'lsa`. Bu expression, shuning uchun o'zgaruvchiga saqlanadi va `${}` ichida ishlaydi.

💻 **Misol:**

```js
const bill = 275;
const tip = bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2;
console.log(`Choy puli: ${tip}`); // Choy puli: 41.25
```

⚠️ **Tuzoq:** Ichma-ich ternary tez chalkashadi. Murakkab mantiq uchun `if / else` qulayroq.

---

### JavaScript Releases: ES5, ES6+ and ESNext

❓ **Savol:** Eski saytlar yangi brauzerda nega buzilmaydi?

💡 **Qoida:** JS eski kodni buzmaydi (backwards compatible). ES6 (2015) — eng katta yangilanish, shundan beri har yili yangi versiya chiqadi.

💻 **Misol:**

```js
const greet = name => `Salom, ${name}`; // const, arrow, template literal — hammasi ES6
console.log(greet('Ali')); // Salom, Ali
```

⚠️ **Tuzoq:** Yangi imkoniyat eski brauzerda ishlamasligi mumkin. Unda Babel va polyfill kerak bo'ladi.

## 🏆 CHALLENGE yechimlari

### CHALLENGE #2: BMI natijasini matn bilan chiqarish

```js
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
```

### CHALLENGE #3: ikki jamoaning o'rtacha bali

G'olib — o'rtachasi katta va kamida 100 ball olgan jamoa.

```js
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
```

### CHALLENGE #4: choy puli (ternary bilan)

Hisob 50–300 oralig'ida bo'lsa 15%, aks holda 20%.

```js
const bill = 430;
const tip = bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2;
console.log(`Hisob ${bill}, choy puli ${tip}, jami ${bill + tip}`); // 430, 86, 516
```
