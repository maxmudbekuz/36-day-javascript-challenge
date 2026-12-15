# 📒 7-bosqich · HTML/CSS, DOM va Guess My Number

**Darslar:** 6-bo'lim (HTML & CSS Crash Course) + 7-bo'lim, boshidan *Refactoring Our Code: The DRY Principle* gacha

## 🧠 Konspekt

### HTML va CSS asoslari

❓ **Savol:** `class` va `id` ni qachon ishlataman?

💡 **Qoida:** `class` ko'p elementga, `id` sahifada bitta elementga. CSS'da `.nom` va `#nom`.

💻 **Misol:**

```js
// brauzerda ishlaydi

document.body.innerHTML = '<p class="text" id="first">Salom</p>';
console.log(document.querySelector('#first').className); // text
```

⚠️ **Tuzoq:** HTML'da `class="text"` deb nuqtasiz yoziladi, nuqta faqat selektorda.

---

### The CSS Box Model

❓ **Savol:** Element nega men bergan kenglikdan katta chiqadi?

💡 **Qoida:** Ichkaridan tashqariga: content → padding → border → margin. `box-sizing: border-box` bo'lsa, kenglikka padding va border ham kiradi.

💻 **Misol:**

```js
// brauzerda ishlaydi

document.body.style.boxSizing = 'border-box';
console.log(document.body.style.boxSizing); // border-box
```

⚠️ **Tuzoq:** `margin` elementdan tashqarida, fon rangi unga o'tmaydi.

---

### What's the DOM and DOM Manipulation

❓ **Savol:** DOM JavaScript'ning qismimi?

💡 **Qoida:** Yo'q. DOM — HTML'ning daraxt modeli, uni brauzer Web API sifatida beradi.

💻 **Misol:**

```js
// brauzerda ishlaydi

console.log(document.documentElement.tagName); // HTML
```

⚠️ **Tuzoq:** `<script>` `<head>` da tursa (`defer` siz), element hali yaratilmagan bo'ladi va `null` qaytadi.

---

### Selecting and Manipulating Elements

❓ **Savol:** Elementni qanday topib, matnini o'zgartiraman?

💡 **Qoida:** `querySelector('.klass')` — topish. Oddiy elementda `.textContent`, inputda `.value`.

💻 **Misol:**

```js
// brauzerda ishlaydi

document.querySelector('.message').textContent = "To'g'ri!";
document.querySelector('.guess').value = 15;
```

⚠️ **Tuzoq:** Nuqtani unutsam (`'message'`), `null` qaytadi va keyingi amal TypeError beradi.

---

### Handling Click Events

❓ **Savol:** Tugma bosilganda kodni qanday ishga tushiraman?

💡 **Qoida:** `addEventListener('click', funksiya)`. Funksiyani brauzer hodisa bo'lganda chaqiradi.

💻 **Misol:**

```js
// brauzerda ishlaydi

document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  console.log(guess);
});
```

⚠️ **Tuzoq:** `addEventListener('click', f())` darhol chaqirib yuboradi. Qavssiz `f` beraman.

---

### Implementing the Game Logic

❓ **Savol:** O'yin holatini qayerda saqlayman?

💡 **Qoida:** Holat o'zgaruvchilarda (`score`, `secretNumber`), DOM faqat ko'rsatadi.

💻 **Misol:**

```js
const secretNumber = Math.trunc(Math.random() * 20) + 1; // 1–20
console.log(secretNumber >= 1 && secretNumber <= 20); // true
```

⚠️ **Tuzoq:** `+ 1` bo'lmasa, 0–19 oralig'i chiqadi.

---

### Manipulating CSS Styles

❓ **Savol:** JS'dan stilni qanday o'zgartiraman?

💡 **Qoida:** `.style.backgroundColor`: nom camelCase, qiymat doim satr. Bu inline stil.

💻 **Misol:**

```js
// brauzerda ishlaydi

document.querySelector('body').style.backgroundColor = '#60b347';
document.querySelector('.number').style.width = '30rem';
```

⚠️ **Tuzoq:** `background-color` deb yozib bo'lmaydi, chiziqcha ayirish bo'lib ketadi.

---

### CHALLENGE #1 va Implementing Highscores

❓ **Savol:** "Again!" bosilganda nima tiklanadi?

💡 **Qoida:** Holat ham, ekran ham. `highscore` esa saqlanib qoladi va faqat `score > highscore` bo'lsa yangilanadi.

💻 **Misol:**

```js
let highscore = 10;
const score = 14;
if (score > highscore) highscore = score;
console.log(highscore); // 14
```

⚠️ **Tuzoq:** `secretNumber` ni qayta tayinlash uchun u `let` bo'lishi kerak.

---

### Refactoring: The DRY Principle

❓ **Savol:** Bir xil qator 5 marta takrorlansa nima qilaman?

💡 **Qoida:** Takrorni funksiyaga chiqaraman, farqini parametr qilaman.

💻 **Misol:**

```js
// brauzerda ishlaydi

const displayMessage = message => {
  document.querySelector('.message').textContent = message;
};
displayMessage('Son kiritilmadi!');
```

⚠️ **Tuzoq:** Avval kod ishlasin, refactoring keyin.

## 🎮 Loyiha: Guess My Number

To'liq kod shu papkada: `index.html`, `style.css`, `script.js`. O'ynash uchun `index.html` ni brauzerda oching.

- Holat: `secretNumber`, `score`, `highscore`
- **CHALLENGE #1:** `.again` tugmasi hammasini tiklaydi, rekord qoladi
