# 📒 1-kun · Konspekt

**Darslar:** 1-bo'lim (Welcome) + 2-bo'lim (JavaScript Fundamentals – Part 1), *Strings and Template Literals* darsigacha

## 🧠 Asosiy g'oyalar

### JavaScript nima?
- Yuqori darajali, dinamik til: brauzerda ham, serverda ham (Node.js) ishlaydi.
- HTML — mazmun, CSS — ko'rinish, JS — xatti-harakat.
- HTML'ga `<body>` oxirida `<script src="script.js"></script>` bilan ulanadi.

### Qiymatlar va o'zgaruvchilar
- **Qiymat** — ma'lumot bo'lagi; **o'zgaruvchi** — uni saqlaydigan nomli quti.
- Nomlash: `camelCase`, raqam bilan boshlanmaydi, kalit so'zlar (`new`, `function`…) mumkin emas.
- Hech qachon o'zgarmaydigan konstantalar ko'pincha KATTA_HARFDA yoziladi (`PI`).

### let, const va var
| Kalit so'z | Qayta tayinlash | Scope    | Qachon ishlataman              |
| ---------- | :-------------: | -------- | ------------------------------ |
| `const`    |       ❌        | block    | asosiy tanlov                  |
| `let`      |       ✅        | block    | qiymat keyin o'zgaradigan bo'lsa |
| `var`      |       ✅        | function | faqat eski kodda — ishlatmayman |

### Ma'lumot turlari
- 7 ta primitiv tur: `number`, `string`, `boolean`, `undefined`, `null`, `symbol`, `bigint`.
- Massivlar, obyektlar va funksiyalar — **obyekt**.
- `typeof null` → `'object'` — JS'dagi tarixiy xato.
- **Dinamik tiplash:** tur qiymatga tegishli, o'zgaruvchiga emas — o'zgaruvchi hozir son, keyin satr saqlashi mumkin.

### Operatorlar
- Matematik: `+ - * / ** %` (`%` — bo'lishdagi qoldiq).
- Tayinlash: `= += -= *= /= ++ --`.
- Taqqoslash: `> < >= <=` → doim `true` yoki `false` qaytaradi.
- `+` satrlarni ham birlashtiradi.

### Operatorlar ustuvorligi
- Tartib: `( )` → `**` → `* / %` → `+ -` → taqqoslash → `=`.
- Matematika chapdan o'ngga, tayinlash o'ngdan chapga bajariladi (`a = b = 10`).
- Ikkilansam — qavs qo'yaman yoki MDN'dagi precedence jadvaliga qarayman.

### Satrlar va template literal'lar
- Template literal backtick bilan yoziladi: `` `Men ${firstName}` ``.
- `${}` ichiga istalgan ifoda yozish mumkin.
- Ko'p qatorli matn `\n` siz ishlaydi.
- Oddiy matn uchun qo'shtirnoq, `${}` kerak bo'lsa — backtick.

## 🔧 Qayerda adashdim → qanday tuzatdim
- **CHALLENGE #1:** ikki test ma'lumotini aralashtirib yubordim (John'ning bo'yi 1.95 m o'rniga 1.76 m), shuning uchun natija teskari chiqdi. Test ma'lumotini qayta tekshirib tuzatdim.
- **BONUS:** `markHigherBMI` ni unutibman. `a > b` kabi taqqoslash o'zi boolean beradi — shuni o'zgaruvchiga saqladim.
- **Mashq:** o'zgaruvchilarni yaratdim, lekin `console.log` qilmadim va `const`/`let` tanlovimni izohlamadim.
