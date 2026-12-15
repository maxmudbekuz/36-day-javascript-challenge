# 📒 8-bosqich · Modal oyna va Pig Game

**Darslar:** 7-bo'lim, *PROJECT #2: Modal Window* dan *Resetting the Game* gacha

## 🧠 Konspekt

### PROJECT #2: Modal Window

❓ **Savol:** Bir xil klassli 3 ta tugmaning hammasini qanday olaman?

💡 **Qoida:** `querySelectorAll` hammasini NodeList qilib qaytaradi. Sikl bilan har biriga listener qo'yaman.

💻 **Misol:**

```js
// brauzerda ishlaydi

const btns = document.querySelectorAll('.show-modal');
for (let i = 0; i < btns.length; i++)
  btns[i].addEventListener('click', () => console.log('bosildi'));
```

⚠️ **Tuzoq:** `querySelector` faqat birinchisini qaytaradi, qolgan tugmalar ishlamaydi.

---

### Working With Classes

❓ **Savol:** Ko'p stilni birdan qanday almashtiraman?

💡 **Qoida:** Stil CSS klassida turadi, JS klassni boshqaradi: `classList.add / remove / toggle / contains`.

💻 **Misol:**

```js
// brauzerda ishlaydi

const modal = document.querySelector('.modal');
const openModal = () => modal.classList.remove('hidden');
const closeModal = () => modal.classList.add('hidden');
```

⚠️ **Tuzoq:** `classList.add('.hidden')` xato, bu yerda nuqta yozilmaydi.

---

### Handling an "Esc" Keypress Event

❓ **Savol:** Klaviatura tugmasini qanday ushlayman?

💡 **Qoida:** Klaviatura hodisasi global, `document` ga ulanadi. Bosilgan tugma `e.key` da.

💻 **Misol:**

```js
// brauzerda ishlaydi

document.addEventListener('keydown', function (e) {
  const modal = document.querySelector('.modal');
  if (e.key === 'Escape' && !modal.classList.contains('hidden'))
    modal.classList.add('hidden');
});
```

⚠️ **Tuzoq:** Parametr `e` ni yozmasam, qaysi tugma bosilganini bilolmayman.

---

### PROJECT #3: Pig Game

❓ **Savol:** Katta o'yinni nimadan boshlayman?

💡 **Qoida:** Flowchart: hodisa → harakat. Keyin boshlang'ich holat: ochkolar 0, zar yashirin.

💻 **Misol:**

```js
// brauzerda ishlaydi

document.getElementById('score--0').textContent = 0; // id uchun # yozilmaydi
document.querySelector('.dice').classList.add('hidden');
```

⚠️ **Tuzoq:** `getElementById('#score--0')` `null` qaytaradi.

---

### Rolling the Dice

❓ **Savol:** Zar tushganda nima bo'ladi?

💡 **Qoida:** 1–6 oralig'ida son olaman, rasmini ko'rsataman. 1 bo'lmasa, `currentScore` ga qo'shaman.

💻 **Misol:**

```js
let currentScore = 0;
const dice = Math.trunc(Math.random() * 6) + 1;
if (dice !== 1) currentScore += dice;
console.log(dice, currentScore);
```

⚠️ **Tuzoq:** `currentScore` ni listener ichida e'lon qilsam, har bosishda 0 ga qaytadi. Tashqarida turishi kerak.

---

### Switching the Active Player

❓ **Savol:** Zar 1 tushsa, navbat qanday almashadi?

💡 **Qoida:** Joriy ochko 0 bo'ladi, `activePlayer` 0 ↔ 1 almashadi. O'yinchi raqami 0 va 1 bo'lgani uchun u massiv indeksi ham, `id` ning bir qismi ham bo'ladi.

💻 **Misol:**

```js
let activePlayer = 0;
const next = () => (activePlayer = activePlayer === 0 ? 1 : 0);
console.log(next(), next()); // 1 0
console.log(`current--${activePlayer}`); // current--0
```

⚠️ **Tuzoq:** Avval eski o'yinchining ekrandagi ochkosini 0 qilaman, keyin `activePlayer` ni almashtiraman. Teskarisi bo'lsa, boshqa o'yinchiniki o'chadi.

---

### Holding Current Score

❓ **Savol:** "Hold" bosilganda nima bo'ladi?

💡 **Qoida:** Joriy ochko umumiyga qo'shiladi. 100 ga yetsa o'yin tugaydi (`playing = false`), yetmasa navbat almashadi.

💻 **Misol:**

```js
const scores = [95, 40];
let playing = true;
const hold = function (player, current) {
  if (!playing) return;
  scores[player] += current;
  if (scores[player] >= 100) playing = false;
};
hold(0, 8);
hold(1, 20); // o'yin tugagan, hisobga olinmaydi
console.log(scores, playing); // [ 103, 40 ] false
```

⚠️ **Tuzoq:** `playing` tekshiruvi zar tugmasida ham, Hold'da ham bo'lishi kerak. Aks holda g'olibdan keyin ham o'yin davom etadi.

---

### Resetting the Game

❓ **Savol:** "New game" va sahifa ochilishi uchun kodni ikki marta yozmaslik uchun nima qilaman?

💡 **Qoida:** Boshlang'ich holatni `init()` ga yig'aman va ikkala joyda chaqiraman.

💻 **Misol:**

```js
let scores, currentScore, activePlayer, playing; // tashqarida e'lon qilinadi
const init = function () {
  scores = [0, 0];
  currentScore = 0;
  activePlayer = 0;
  playing = true;
};
init();
console.log(scores, playing); // [ 0, 0 ] true
```

⚠️ **Tuzoq:** O'zgaruvchilarni `init` ichida `let` bilan e'lon qilsam, ular faqat shu funksiyada qoladi.

## 🎮 Loyihalar

- **Modal oyna:** `index.html`, `style.css`, `script.js`
- **Pig Game:** `pig-game/` papkasi. Zar rasmi o'rniga `⚀`–`⚅` belgilari ishlatilgan
