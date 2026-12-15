# 📒 2-kun · Konspekt

**Darslar:** 2-bo'lim (JavaScript Fundamentals – Part 1), *Taking Decisions: if / else* darsidan bo'lim oxirigacha

## 🧠 Asosiy g'oyalar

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

### Turni aylantirish (conversion va coercion)

- Conversion — qo'lda: `Number('23')`, `String(23)`. Coercion — JS o'zi aylantiradi.
- `-`, `*`, `/` satrni songa aylantiradi, `+` esa sonni satrga: `'10' - 4` → `6`, `'10' + 4` → `'104'`.
- `Number('abc')` → `NaN`.

### Truthy va falsy

- Falsy qiymatlar: `0`, `''`, `undefined`, `null`, `NaN` va `false`. Boshqa deyarli hammasi truthy.

### == va ===

- `===` turni aylantirmaydi, `==` aylantiradi: `18 == '18'` → `true`, `18 === '18'` → `false`.
- Doim `===` ishlataman.

### Mantiqiy operatorlar

- `&&` — ikkalasi ham rost bo'lsa, `||` — kamida bittasi rost bo'lsa, `!` — teskarisi.

### switch

- Bitta qiymatni bir nechta holat bilan `===` orqali solishtiradi.
- `break` unutilsa, keyingi `case` ham bajarilib ketadi.

### Statement, expression va ternary

- Expression qiymat beradi (`3 + 4`), statement esa harakat bajaradi (`if`).
- `shart ? a : b` — expression, shuning uchun `${}` ichida ham ishlaydi.

### JavaScript versiyalari

- ES6 (2015) — eng katta yangilanish. Shundan beri har yili yangi versiya chiqadi.
