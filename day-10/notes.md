# 📒 10-bosqich · Hoisting, `this` va xotira

**Darslar:** 8-bo'lim, *Hoisting and TDZ in Practice* dan *The this Keyword in Practice* gacha

## 🧠 Asosiy g'oyalar

### Hoisting amalda
- `const` yoki `let` ga saqlangan funksiyani (expression, arrow) e'londan oldin chaqirib bo'lmaydi.
- `var` ga saqlangani esa `undefined` bo'ladi, chaqirilsa `TypeError` chiqadi.
- O'zgaruvchilarni scope boshida e'lon qilaman, funksiyani e'londan keyin chaqiraman.

### `this`
- `this` qiymati funksiya **qanday chaqirilganiga** bog'liq.

| Chaqirish | `this` |
| --- | --- |
| Metod: `obj.method()` | metodni chaqirgan obyekt |
| Oddiy funksiya (strict mode) | `undefined` |
| Arrow funksiya | tashqi funksiyaning `this` i |
| Event listener (oddiy funksiya) | listener ulangan element |

- Metod boshqa obyektga ko'chirilsa, `this` yangi obyektni bildiradi.

## ⏭ Qolgan darslar
- [ ] Regular Functions vs. Arrow Functions
- [ ] Memory Management: Primitives vs. Objects
- [ ] Object References in Practice (Shallow vs. Deep Copies)
- [ ] Memory Management: Garbage Collection
