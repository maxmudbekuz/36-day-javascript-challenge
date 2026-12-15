# 📒 7-bosqich · HTML/CSS, DOM va Guess My Number

**Darslar:** 6-bo'lim (HTML & CSS Crash Course) + 7-bo'lim, boshidan *Refactoring Our Code: The DRY Principle* gacha

## 🧠 Asosiy g'oyalar

### HTML va CSS
- `class` ko'p elementga, `id` bitta elementga beriladi.
- Box model: content → padding → border → margin.

### DOM
- HTML hujjatning daraxt ko'rinishidagi modeli. JS tilining qismi emas, brauzer beradigan Web API.
- `document.querySelector('.message')` — elementni tanlash.
- `.textContent` — matn, `.value` — input qiymati (doim satr), `.style` — inline stil.
- `addEventListener('click', funksiya)` — hodisaga javob.

### Guess My Number
- O'yin holati (`score`, `secretNumber`, `highscore`) DOM'da emas, o'zgaruvchilarda saqlanadi.
- "Again!" tugmasi holatni ham, ekranni ham boshlang'ich ko'rinishga qaytaradi.
- DRY: takrorlanadigan kod `displayMessage` kabi funksiyaga chiqariladi.
