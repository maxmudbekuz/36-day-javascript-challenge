# 📒 1-bosqich · Kirish, o'zgaruvchilar, operatorlar

**Darslar:** 1-bo'lim (Welcome) + 2-bo'lim (JavaScript Fundamentals – Part 1), *Strings and Template Literals* gacha

## 🧠 Konspekt

### Hello World va A Brief Introduction to JavaScript

❓ **Savol:** JavaScript nima uchun kerak?

💡 **Qoida:** HTML — mazmun, CSS — ko'rinish, JS — xatti-harakat. Yuqori darajali, dinamik til: brauzerda ham, serverda ham (Node.js) ishlaydi.

💻 **Misol:**

```js
console.log('Salom, dunyo!'); // natija brauzerda F12 → Console da chiqadi
```

⚠️ **Tuzoq:** Java va JavaScript — ikki xil til, nomi o'xshash xolos.

---

### Linking a JavaScript File

❓ **Savol:** JS fayl HTML'ga qanday ulanadi?

💡 **Qoida:** `<body>` oxirida: `<script src="script.js"></script>`. Shunda JS ishlaganda sahifa elementlari tayyor bo'ladi.

💻 **Misol:**

```js
// index.html:  <script src="script.js"></script>
console.log('script.js ulandi');
```

⚠️ **Tuzoq:** Yo'l yoki nom xato bo'lsa, sahifa ochiladi, lekin JS ishlamaydi. Console'da 404 ko'rinadi.

---

### Values and Variables

❓ **Savol:** Qiymatni keyin ishlatish uchun qayerda saqlayman?

💡 **Qoida:** O'zgaruvchi — nomli quti. Nom `camelCase` da va ma'noli. O'zgarmas konstantalar ko'pincha `KATTA_HARF` da.

💻 **Misol:**

```js
const firstName = 'Ali';
const PI = 3.1415;
console.log(firstName, PI); // Ali 3.1415
```

⚠️ **Tuzoq:** Nom raqam bilan boshlanmaydi (`3years` ❌), `new` va `function` kabi so'zlar ham mumkin emas.

---

### Data Types

❓ **Savol:** Qanday turlar bor va turni qanday bilaman?

💡 **Qoida:** 7 ta primitiv: `number`, `string`, `boolean`, `undefined`, `null`, `symbol`, `bigint`. Qolgani — obyekt. Tur qiymatga tegishli, o'zgaruvchiga emas.

💻 **Misol:**

```js
let value = true;
console.log(typeof value); // boolean
value = 'matn'; // tur o'zgardi — dinamik tiplash
console.log(typeof value); // string
console.log(typeof 23, typeof undefined, typeof 10n); // number undefined bigint
```

⚠️ **Tuzoq:** `typeof null` → `'object'`. Bu tuzatilmagan eski xato, `null` aslida primitiv.

---

### let, const and var

❓ **Savol:** Qaysi birini yozaman?

💡 **Qoida:** Asosiy tanlov `const`. Qiymat keyin o'zgarsa `let`. `var` — eski usul, ishlatmayman.

💻 **Misol:**

```js
let age = 25;
age = 26; // let qayta tayinlanadi
const birthYear = 2000;
// birthYear = 2001; // ❌ TypeError
console.log(age, birthYear); // 26 2000
```

⚠️ **Tuzoq:** `const job;` — SyntaxError: `const` darhol qiymat talab qiladi.

---

### Basic Operators

❓ **Savol:** Hisoblash va solishtirish qanday yoziladi?

💡 **Qoida:** Matematik `+ - * / ** %`, tayinlash `= += *= ++ --`, taqqoslash `> < >= <=`. Taqqoslash natijasi doim boolean.

💻 **Misol:**

```js
console.log(2 ** 3, 10 % 3); // 8 1
let x = 15;
x += 10; // 25
x++; // 26
console.log(x, x >= 18); // 26 true
console.log('Ali' + ' ' + 'Karimov'); // Ali Karimov
```

⚠️ **Tuzoq:** `+` satr bilan birlashtiradi: `'2' + 3` → `'23'`.

---

### Operator Precedence

❓ **Savol:** Qaysi amal oldin bajariladi?

💡 **Qoida:** `( )` → `**` → `* / %` → `+ -` → taqqoslash → `=`. Matematika chapdan o'ngga, tayinlash o'ngdan chapga.

💻 **Misol:**

```js
console.log(2 + 3 * 2 ** 2); // 14
let a, b;
a = b = 25 - 10 - 5;
console.log(a, b); // 10 10
console.log((26 + 16) / 2); // 21
```

⚠️ **Tuzoq:** O'rtacha hisoblaganda qavsni unutsam, faqat oxirgi son ikkiga bo'linadi.

---

### Strings and Template Literals

❓ **Savol:** Matn ichiga o'zgaruvchini qanday qo'yaman?

💡 **Qoida:** Backtick ichida `${ifoda}`. Ko'p qatorli matn ham ishlaydi.

💻 **Misol:**

```js
const job = 'dasturchi';
const year = 2000;
console.log(`Men ${2026 - year} yoshli ${job}man`); // Men 26 yoshli dasturchiman
```

⚠️ **Tuzoq:** Oddiy qo'shtirnoq ichida `${}` ishlamaydi, o'zi matn bo'lib chiqadi.

## 🔧 Qayerda adashdim → qanday tuzatdim
- **CHALLENGE #1:** ikki test ma'lumotini aralashtirib yubordim (John'ning bo'yi 1.95 m o'rniga 1.76 m), shuning uchun natija teskari chiqdi. Test ma'lumotini qayta tekshirib tuzatdim.
- **BONUS:** `markHigherBMI` ni unutibman. `a > b` kabi taqqoslash o'zi boolean beradi — shuni o'zgaruvchiga saqladim.
- **Mashq:** o'zgaruvchilarni yaratdim, lekin `console.log` qilmadim va `const`/`let` tanlovimni izohlamadim.
