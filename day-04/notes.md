# 📒 4-bosqich · Obyektlar va sikllar

**Darslar:** 3-bo'lim, *Introduction to Objects* dan oxirigacha + 4-bo'lim (How to Navigate This Course)

## 🧠 Konspekt

### Introduction to Objects

❓ **Savol:** Qiymatlarga raqam emas, nom bilan murojaat qilsam-chi?

💡 **Qoida:** Obyekt — `kalit: qiymat` juftliklari. Tartib muhim bo'lsa massiv, nom muhim bo'lsa obyekt.

💻 **Misol:**

```js
const ali = { firstName: 'Ali', job: 'dasturchi', friends: ['Vali', 'Hasan'] };
console.log(ali.friends.length); // 2
```

⚠️ **Tuzoq:** Juftliklar orasidagi vergul unutilsa, SyntaxError.

---

### Dot vs. Bracket Notation

❓ **Savol:** Kalit nomi o'zgaruvchida bo'lsa, qanday olaman?

💡 **Qoida:** Nom aniq bo'lsa nuqta, hisoblanadigan bo'lsa kvadrat qavs: `obj[ifoda]`.

💻 **Misol:**

```js
const ali = { firstName: 'Ali', lastName: 'Karimov' };
const key = 'Name';
console.log(ali['first' + key], ali['last' + key]); // Ali Karimov
ali.city = 'Urganch';
console.log(ali.city); // Urganch
```

⚠️ **Tuzoq:** `ali.key` `'key'` nomli xossani qidiradi va `undefined` beradi.

---

### Object Methods

❓ **Savol:** Obyekt o'z ma'lumoti bilan o'zi ishlay oladimi?

💡 **Qoida:** Metod — xossaga saqlangan funksiya. Ichidagi `this` metodni chaqirgan obyekt.

💻 **Misol:**

```js
const ali = {
  birthYear: 2000,
  calcAge: function () {
    this.age = 2026 - this.birthYear; // bir marta hisoblab saqlaymiz
    return this.age;
  },
};
console.log(ali.calcAge(), ali.age); // 26 26
```

⚠️ **Tuzoq:** `ali.age` ni `calcAge()` dan oldin o'qisam, `undefined`.

---

### Iteration: The for Loop

❓ **Savol:** Bir ishni 10 marta qanday takrorlayman?

💡 **Qoida:** `for (boshlanish; shart; qadam)`. Shart rost ekan, sikl davom etadi.

💻 **Misol:**

```js
for (let rep = 1; rep <= 3; rep++) {
  console.log(`${rep}-takror`); // 1-takror, 2-takror, 3-takror
}
```

⚠️ **Tuzoq:** Shart hech qachon yolg'on bo'lmasa, sikl cheksiz aylanadi.

---

### Looping Arrays, Breaking and Continuing

❓ **Savol:** Massivning hamma elementini qanday aylanaman?

💡 **Qoida:** `i = 0` dan `i < arr.length` gacha. `continue` shu elementni o'tkazadi, `break` siklni to'xtatadi.

💻 **Misol:**

```js
const data = ['Ali', 26, 'dasturchi', true];
const texts = [];
for (let i = 0; i < data.length; i++) {
  if (typeof data[i] !== 'string') continue;
  texts.push(data[i]);
}
console.log(texts); // [ 'Ali', 'dasturchi' ]
```

⚠️ **Tuzoq:** `i <= arr.length` yozsam, oxirida `undefined` chiqadi.

---

### Looping Backwards and Loops in Loops

❓ **Savol:** Massivni oxiridan qanday aylanaman?

💡 **Qoida:** `i = arr.length - 1` dan boshlab `i--`. Sikl ichida sikl bo'lsa, tashqining har qadamida ichkisi to'liq aylanadi.

💻 **Misol:**

```js
const a = ['bir', 'ikki', 'uch'];
for (let i = a.length - 1; i >= 0; i--) console.log(i, a[i]); // 2 uch, 1 ikki, 0 bir
for (let ex = 1; ex <= 2; ex++)
  for (let rep = 1; rep <= 2; rep++) console.log(`${ex}-mashq, ${rep}-takror`);
```

⚠️ **Tuzoq:** `i > 0` yozsam, 0-element tushib qoladi.

---

### The while Loop

❓ **Savol:** Takrorlar soni oldindan noma'lum bo'lsa-chi?

💡 **Qoida:** `while` faqat shartga qaraydi. Son ma'lum bo'lsa `for`, noma'lum bo'lsa `while`.

💻 **Misol:**

```js
let dice = Math.trunc(Math.random() * 6) + 1;
while (dice !== 6) {
  console.log(`Zar: ${dice}`);
  dice = Math.trunc(Math.random() * 6) + 1;
}
console.log('6 tushdi!');
```

⚠️ **Tuzoq:** Sikl ichida shartdagi qiymatni yangilashni unutsam, cheksiz sikl.

## 🏆 CHALLENGE yechimlari

### CHALLENGE #3: BMI (obyekt va metod bilan)

```js
const calcBMI = function () {
  this.bmi = this.mass / this.height ** 2;
  return this.bmi;
};
const mark = { fullName: 'Mark Miller', mass: 78, height: 1.69, calcBMI };
const john = { fullName: 'John Smith', mass: 92, height: 1.95, calcBMI };

mark.calcBMI();
john.calcBMI();
const [high, low] = mark.bmi > john.bmi ? [mark, john] : [john, mark];
console.log(
  `${high.fullName} (${high.bmi.toFixed(1)}) > ${low.fullName} (${low.bmi.toFixed(1)})`,
); // Mark Miller (27.3) > John Smith (24.2)
```

### CHALLENGE #4: choy puli (sikl bilan)

```js
const calcTip = bill => (bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2);
const bills = [22, 295, 176, 440, 37, 105, 10, 1100, 86, 52];
const tips = [];
const totals = [];

for (let i = 0; i < bills.length; i++) {
  const tip = calcTip(bills[i]);
  tips.push(tip);
  totals.push(bills[i] + tip);
}

const calcAverage = function (arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) sum += arr[i];
  return sum / arr.length;
};
console.log(tips.length, totals.length); // 10 10
console.log(calcAverage(totals).toFixed(2)); // 275.19
```
