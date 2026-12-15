# 📒 6-bosqich · Dasturchi ko'nikmalari va debugging

**Darslar:** 5-bo'lim (Developer Skills & Editor Setup)

## 🧠 Konspekt

### Prettier, VS Code, Node.js va Live Server

❓ **Savol:** Formatlash va brauzerni yangilashga vaqt ketmasligi uchun nima qilaman?

💡 **Qoida:** Prettier saqlaganda kodni formatlaydi. Live Server saqlaganda sahifani yangilaydi. Node.js JS'ni brauzersiz ishga tushiradi.

💻 **Misol:**

```js
// .prettierrc:  { "singleQuote": true, "arrowParens": "avoid" }
// terminalda:   node script.js
console.log('Muhit tayyor');
```

⚠️ **Tuzoq:** Node.js'da `document` yo'q. DOM kodini faqat brauzerda tekshiraman.

---

### Learning How to Code

❓ **Savol:** Video ko'rsam-u, o'zim yoza olmasam, sabab nima?

💡 **Qoida:** Kod yozib o'rganiladi: video bilan birga yozaman, keyin qaramasdan qayta yozaman, kichik loyiha qilaman.

💻 **Misol:**

```js
// Dars tugagach, yangi faylda videoga qaramasdan:
const reverse = text => text.split('').reverse().join('');
console.log(reverse('salom')); // molas
```

⚠️ **Tuzoq:** Kodni mukammal qilishga urinish ham to'xtatib qo'yadi. Avval ishlasin, keyin tozalanadi.

---

### How to Think Like a Developer

❓ **Savol:** Masalani ko'rib qotib qolsam, nimadan boshlayman?

💡 **Qoida:** 4 qadam: 1) tushunish, 2) kichik qismlarga bo'lish, 3) qidirish, 4) psevdokod, keyin kod.

💻 **Misol:**

```js
// Masala: haroratlar amplitudasi. Bo'laklar: max topish → min topish → ayirish
const amplitude = function (temps) {
  let max = temps[0];
  let min = temps[0];
  for (let i = 1; i < temps.length; i++) {
    if (temps[i] > max) max = temps[i];
    if (temps[i] < min) min = temps[i];
  }
  return max - min;
};
console.log(amplitude([3, -2, 17, 9])); // 19
```

⚠️ **Tuzoq:** Savolni aniqlashtirmasdan kod yozsam, boshqa masalani yechib qo'yaman.

---

### Using Google, StackOverflow and MDN

❓ **Savol:** Kerakli metodni bilmasam, qayerdan topaman?

💡 **Qoida:** Inglizcha, aniq qidiraman: `javascript merge two arrays`. Metodning qoidasini MDN'dan o'qiyman.

💻 **Misol:**

```js
const all = [3, 5].concat([1, 9]);
console.log(all); // [ 3, 5, 1, 9 ]
```

⚠️ **Tuzoq:** Javobni tushunmasdan ko'chirmayman, sanasiga ham qarayman.

---

### Debugging with the Console and Breakpoints

❓ **Savol:** Kod ishlaydi-yu, natija noto'g'ri. Xatoni qanday topaman?

💡 **Qoida:** Aniqlash → topish → tuzatish → oldini olish. `console.table` obyektni jadval qiladi, `debugger;` kodni shu qatorda to'xtatadi.

💻 **Misol:**

```js
const m = { unit: 'celsius', value: Number('10') }; // input satr beradi
console.table(m);
console.log(m.value + 273); // 283, Number() bo'lmasa '10273' chiqardi
```

⚠️ **Tuzoq:** `max = 0` dan boshlasam, hammasi manfiy bo'lgan massivda javob noto'g'ri chiqadi.

---

### AI vositalari

❓ **Savol:** AI'dan foydalanib, o'zim ham o'rganishim uchun nima qilaman?

💡 **Qoida:** Avval o'zim urinaman. AI'dan tushuntirish va xato sababini so'rayman, javobni o'zim tekshiraman.

💻 **Misol:**

```js
// Yaxshi savol: "Bu kod nega NaN qaytaryapti? Yechimni yozma, yo'l ko'rsat."
console.log(Number('12 kg')); // NaN
```

⚠️ **Tuzoq:** Tayyor yechim olsam, masala yechiladi, lekin ko'nikma qolmaydi.

## 🏆 CHALLENGE yechimlari

### CHALLENGE #1: ob-havo prognozi

Tushunish: massiv → bitta satr. Bo'lish: sikl, har elementga matn, satrga qo'shish.

```js
const printForecast = function (temps) {
  let text = '... ';
  for (let i = 0; i < temps.length; i++) {
    text += `${temps[i]}ºC in ${i + 1} days ... `;
  }
  return text;
};
console.log(printForecast([17, 21, 23])); // ... 17ºC in 1 days ... 21ºC in 2 days ... 23ºC in 3 days ...
console.log(printForecast([12, 5, -5, 0, 4]));
```

### CHALLENGE #2: ish haftasi tahlili (o'z variantim)

```js
const days = ['Du', 'Se', 'Cho', 'Pa', 'Ju', 'Sha', 'Yak'];
const analyzeWeek = function (hours) {
  let total = 0;
  let daysWorked = 0;
  let maxIndex = 0;
  for (let i = 0; i < hours.length; i++) {
    total += hours[i];
    if (hours[i] > 0) daysWorked++;
    if (hours[i] > hours[maxIndex]) maxIndex = i;
  }
  return {
    total,
    average: Number((total / hours.length).toFixed(1)),
    busiestDay: days[maxIndex],
    daysWorked,
    isFullTime: total >= 35,
  };
};
console.log(analyzeWeek([7.5, 8, 6.5, 0, 8.5, 4, 0]));
// { total: 34.5, average: 4.9, busiestDay: 'Ju', daysWorked: 5, isFullTime: false }
```

## ⏭ Qolgan mashqlar

- [ ] Help Mike Learn How to Code
- [ ] Help Sofia Think Like a Developer
