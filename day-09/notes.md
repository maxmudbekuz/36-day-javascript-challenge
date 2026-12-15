# 📒 9-bosqich · Parda ortida: engine, scope, call stack

**Darslar:** 8-bo'lim (How JavaScript Works Behind the Scenes), boshidan *Variable Environment: Hoisting and The TDZ* gacha

## 🧠 Asosiy g'oyalar

### Engine va runtime
- Engine (Chrome'da V8) = call stack + heap. Kod kompilyatsiya qilinib, darhol bajariladi (JIT).
- Runtime = engine + Web API'lar + callback queue + event loop.
- JS bir oqimli: bir vaqtda bitta ish bajaradi.

### Execution context va call stack
- Global kod va har bir funksiya chaqiruvi uchun alohida execution context yaratiladi.
- Uning ichida: variable environment, scope chain va `this`.
- Call stack qaysi kontekst hozir ishlayotganini saqlaydi.

### Scope va scope chain
- Uch xil scope: global, funksiya va blok (`let` / `const`).
- `var` blokka bo'ysunmaydi, faqat funksiyaga bo'ysunadi.
- Ichki scope tashqi o'zgaruvchini ko'radi, aksincha emas.
- Scope funksiya qayerda **yozilgani** bilan aniqlanadi, qayerda chaqirilgani bilan emas.

### Hoisting va TDZ
- Function declaration e'londan oldin ham ishlaydi.
- `var` e'londan oldin `undefined` beradi.
- `let` / `const` e'londan oldin `ReferenceError` beradi. Shu oraliq TDZ deyiladi.
