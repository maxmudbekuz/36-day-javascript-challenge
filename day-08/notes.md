# 📒 8-bosqich · Modal oyna va Pig Game

**Darslar:** 7-bo'lim, *PROJECT #2: Modal Window* dan *Rolling the Dice* gacha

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

## ⏭ Qolgan darslar

- [ ] Switching the Active Player
- [ ] Holding Current Score
- [ ] Resetting the Game
