# 📒 9-bosqich · Parda ortida: engine, scope, call stack

**Darslar:** 8-bo'lim (How JavaScript Works Behind the Scenes), boshidan *Variable Environment: Hoisting and The TDZ* gacha

## 🧠 Konspekt

### An High-Level Overview of JavaScript

❓ **Savol:** JS qanday til?

💡 **Qoida:** Yuqori darajali, dinamik tipli, bir oqimli (single-threaded). Xotirani o'zi tozalaydi (garbage collection), funksiya oddiy qiymatdek uzatiladi (first-class).

💻 **Misol:**

```js
let x = 23;
x = 'matn'; // dinamik tip
const run = fn => fn(); // funksiya argument bo'ladi
console.log(run(() => x)); // matn
```

⚠️ **Tuzoq:** Bir oqimli degani: og'ir hisob-kitob butun sahifani qotiradi.

---

### The JavaScript Engine and Runtime

❓ **Savol:** Engine va runtime farqi nima?

💡 **Qoida:** Engine (V8) = call stack + heap, kodni JIT bilan kompilyatsiya qilib bajaradi. Runtime = engine + Web API'lar + callback queue + event loop.

💻 **Misol:**

```js
setTimeout(() => console.log('2'), 0); // navbatda kutadi
console.log('1'); // avval shu chiqadi
```

⚠️ **Tuzoq:** DOM va `setTimeout` engine'da emas, uni runtime beradi.

---

### Execution Contexts and The Call Stack

❓ **Savol:** JS qaysi funksiya ichida ekanini qanday biladi?

💡 **Qoida:** Har bir chaqiruvga execution context yaratiladi va stack ustiga qo'yiladi. `return` bo'lgach olinadi, pastdagisi davom etadi.

💻 **Misol:**

```js
const first = () => {
  const a = second();
  return a + 1;
};
const second = () => 2;
console.log(first()); // 3 — stack: global → first → second
```

⚠️ **Tuzoq:** Funksiya o'zini to'xtovsiz chaqirsa, stack to'ladi: `Maximum call stack size exceeded`.

---

### Scope and The Scope Chain

❓ **Savol:** O'zgaruvchi qayerda ko'rinadi?

💡 **Qoida:** Global, funksiya va blok scope bor. Ichki scope tashqini ko'radi, tashqi ichkini ko'rmaydi. Hammasi funksiya qayerda yozilganiga bog'liq (lexical).

💻 **Misol:**

```js
const name1 = 'Ali';
function outer() {
  const age = 26;
  function inner() {
    return `${name1}, ${age}`;
  }
  return inner();
}
console.log(outer()); // Ali, 26
```

⚠️ **Tuzoq:** Scope chain chaqirish tartibiga emas, yozilgan joyga bog'liq.

---

### Scoping in Practice

❓ **Savol:** Ichki blokda xuddi shu nomli o'zgaruvchi bo'lsa-chi?

💡 **Qoida:** Eng yaqini olinadi. `let`/`const` blokda qoladi, `var` blokdan chiqib ketadi.

💻 **Misol:**

```js
const city = 'Xiva';
if (true) {
  const city = 'Urganch'; // boshqa o'zgaruvchi
  var leaked = 'var tashqarida ham bor';
  console.log(city); // Urganch
}
console.log(city, '|', leaked); // Xiva | var tashqarida ham bor
```

⚠️ **Tuzoq:** Blok ichida `const` siz `city = ...` yozsam, tashqi o'zgaruvchini o'zgartiraman.

---

### Variable Environment: Hoisting and The TDZ

❓ **Savol:** E'londan oldin ishlatsam nima bo'ladi?

💡 **Qoida:** Function declaration ishlaydi. `var` `undefined` beradi. `let`/`const` TDZ'da bo'ladi va ReferenceError beradi.

💻 **Misol:**

```js
console.log(sum(2, 3)); // 5
console.log(v); // undefined
function sum(a, b) {
  return a + b;
}
var v = 10;
```

⚠️ **Tuzoq:** `var` ning `undefined` i xato chiqarmaydi, shuning uchun xatoni topish qiyin.
