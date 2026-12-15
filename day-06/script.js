'use strict';

// day-06 · Dasturchi ko'nikmalari va debugging
// Har dars alohida { } blokda: o'zgaruvchi nomlari bir-biriga xalaqit bermaydi.
// Ishga tushirish: node day-06/script.js yoki index.html → F12 → Console

// ===== Prettier, VS Code, Node.js va Live Server =====
// ❓ Formatlash va brauzerni yangilashga vaqt ketmasligi uchun nima qilaman?
{
  // .prettierrc:  { "singleQuote": true, "arrowParens": "avoid" }
  // terminalda:   node script.js
  console.log('Muhit tayyor');
}

// ===== Learning How to Code =====
// ❓ Video ko'rsam-u, o'zim yoza olmasam, sabab nima?
{
  // Dars tugagach, yangi faylda videoga qaramasdan:
  const reverse = text => text.split('').reverse().join('');
  console.log(reverse('salom')); // molas
}

// ===== How to Think Like a Developer =====
// ❓ Masalani ko'rib qotib qolsam, nimadan boshlayman?
{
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
}

// ===== Using Google, StackOverflow and MDN =====
// ❓ Kerakli metodni bilmasam, qayerdan topaman?
{
  const all = [3, 5].concat([1, 9]);
  console.log(all); // [ 3, 5, 1, 9 ]
}

// ===== Debugging with the Console and Breakpoints =====
// ❓ Kod ishlaydi-yu, natija noto'g'ri. Xatoni qanday topaman?
{
  const m = { unit: 'celsius', value: Number('10') }; // input satr beradi
  console.table(m);
  console.log(m.value + 273); // 283, Number() bo'lmasa '10273' chiqardi
}

// ===== AI vositalari =====
// ❓ AI'dan foydalanib, o'zim ham o'rganishim uchun nima qilaman?
{
  // Yaxshi savol: "Bu kod nega NaN qaytaryapti? Yechimni yozma, yo'l ko'rsat."
  console.log(Number('12 kg')); // NaN
}

// ===== CHALLENGE #1: ob-havo prognozi =====
// Tushunish: massiv → bitta satr. Bo'lish: sikl, har elementga matn, satrga qo'shish.
{
  const printForecast = function (temps) {
    let text = '... ';
    for (let i = 0; i < temps.length; i++) {
      text += `${temps[i]}ºC in ${i + 1} days ... `;
    }
    return text;
  };
  console.log(printForecast([17, 21, 23])); // ... 17ºC in 1 days ... 21ºC in 2 days ... 23ºC in 3 days ...
  console.log(printForecast([12, 5, -5, 0, 4]));
}

// ===== CHALLENGE #2: ish haftasi tahlili (o'z variantim) =====
{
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
}
