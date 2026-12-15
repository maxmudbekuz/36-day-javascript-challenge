// =====================================================
// 1-kun · JavaScript asoslari – 1-qism
// Qiymatlar, o'zgaruvchilar, ma'lumot turlari, operatorlar, satrlar
// =====================================================

// ===== Qiymatlar va o'zgaruvchilar =====
// O'zgaruvchi — qiymat saqlanadigan nomli quti.
// Nomlash qoidalari: camelCase, raqam bilan boshlanmaydi,
// kalit so'zlar (new, function, ...) mumkin emas, faqat harf, raqam, $ va _
const greeting = 'Salom';
const pi = 3.14;
console.log(greeting, pi);

// ===== let, const va var =====
// const → qayta tayinlab bo'lmaydi (asosiy tanlov)
// let   → qiymat keyin o'zgaradigan bo'lsa
// var   → eski usul (function scope) — ishlatmayman
let currentAge = 25;
currentAge = 26; // ✅ let qayta tayinlanadi

const birthYear = 2000;
// birthYear = 2001; // ❌ TypeError: Assignment to constant variable.
// const job;        // ❌ SyntaxError: const darhol qiymat talab qiladi

var oldStyle = "ishlaydi, lekin let/const ishlatgan ma'qul";
console.log(currentAge, birthYear, oldStyle);

// ===== Ma'lumot turlari =====
// 7 ta primitiv tur: number, string, boolean, undefined, null, symbol, bigint
// Qolgan hamma narsa — object (massivlar va funksiyalar ham)
const firstName = 'Ali';
console.log(firstName, typeof firstName); // string

const age = 26;
console.log(age, typeof age); // number

const isStudent = true;
console.log(isStudent, typeof isStudent); // boolean

let undefinedVariable; // e'lon qilingan, lekin hali qiymati yo'q
console.log(undefinedVariable, typeof undefinedVariable); // undefined

const nullVariable = null;
console.log(nullVariable, typeof nullVariable); // object ← JS'dagi mashhur xato, null aslida primitiv

const symbolVariable = Symbol('symbol');
console.log(symbolVariable, typeof symbolVariable); // symbol

const bigIntVariable = 1234567890123456789012345678901234567890n;
console.log(bigIntVariable, typeof bigIntVariable); // bigint

// Primitiv emas:
const hobbies = ['kitob', 'sayohat', 'dasturlash'];
console.log(hobbies, typeof hobbies); // object (massivlar — obyekt)

const person = { name: 'Ali', age: 26 };
console.log(person, typeof person); // object

const functionVariable = function () {
  return 'Salom';
};
console.log(functionVariable, typeof functionVariable); // function

// Dinamik tiplash: tur qiymatga tegishli, o'zgaruvchiga emas
let javascriptIsFun = true;
console.log(typeof javascriptIsFun); // boolean
javascriptIsFun = 'HA!';
console.log(typeof javascriptIsFun); // string

// ===== Asosiy operatorlar =====
// Matematik operatorlar: + - * / ** %
const now = 2026;
const ageAli = now - 2000;
const ageVali = now - 2010;
console.log(ageAli, ageVali); // 26 16
console.log(ageAli * 2, ageAli / 10, 2 ** 3); // 52 2.6 8
console.log(10 % 3); // 1 → bo'lishdagi qoldiq

// + satrlarni ham birlashtiradi
const lastName = 'Karimov';
console.log(firstName + ' ' + lastName); // Ali Karimov

// Tayinlash operatorlari: = += -= *= /= ++ --
let x = 10 + 5; // 15
x += 10; // x = x + 10 → 25
x *= 4; // x = x * 4 → 100
x++; // 101
x--; // 100
x--; // 99
console.log(x); // 99

// Taqqoslash operatorlari: > < >= <= → doim boolean qaytaradi
console.log(ageAli > ageVali); // true
console.log(ageVali >= 18); // false
const isFullAge = ageVali >= 18;
console.log(isFullAge); // false

// ===== Operatorlar ustuvorligi =====
// Tartib: ( ) → ** → * / % → + - → > < >= <= → =
// Matematika chapdan → o'ngga, tayinlash o'ngdan → chapga bajariladi
console.log(now - 2000 > now - 2010); // avval matematika, keyin taqqoslash → true

let a, b;
a = b = 25 - 10 - 5; // avval b = 10, keyin a = b
console.log(a, b); // 10 10

const averageAge = (ageAli + ageVali) / 2; // ( ) bo'lishdan oldin bajariladi
console.log(averageAge); // 21

console.log(2 + 3 * 2 ** 2); // 2 ** 2 = 4 → 3 * 4 = 12 → 2 + 12 = 14

// ===== CHALLENGE #1 =====
// BMI = mass / height ** 2  (massa kg'da, bo'y metrda)

// 1-test ma'lumoti: Mark 78 kg, 1.69 m · John 92 kg, 1.95 m
let massMark = 78;
let heightMark = 1.69;
let massJohn = 92;
let heightJohn = 1.95;

let BMIMark = massMark / heightMark ** 2;
let BMIJohn = massJohn / heightJohn ** 2;
let markHigherBMI = BMIMark > BMIJohn; // BONUS
console.log(BMIMark, BMIJohn, markHigherBMI); // 27.3… 24.2… true

// 2-test ma'lumoti: Mark 95 kg, 1.88 m · John 85 kg, 1.76 m
massMark = 95;
heightMark = 1.88;
massJohn = 85;
heightJohn = 1.76;

BMIMark = massMark / heightMark ** 2;
BMIJohn = massJohn / heightJohn ** 2;
markHigherBMI = BMIMark > BMIJohn;
console.log(BMIMark, BMIJohn, markHigherBMI); // 26.9… 27.4… false

// ===== Satrlar va template literal'lar =====
const job = 'dasturchi';

// Eski usul: + bilan birlashtirish
const aliOld = 'Men ' + firstName + ', ' + ageAli + ' yoshli ' + job + 'man!';
console.log(aliOld);

// Yangi usul: backtick + ${ifoda}
const aliNew = `Men ${firstName}, ${now - 2000} yoshli ${job}man!`;
console.log(aliNew);

// Ko'p qatorli matn — backtick ichida shunchaki Enter bosiladi
console.log(`Bir
necha
qatorli
matn`);

// ===== Mashq (Notion) =====
// country, continent, language o'zgarmaydi → const
// population vaqt o'tishi bilan o'zgaradi → let
const country = "O'zbekiston";
const continent = 'Osiyo';
let population = 37000000;
const language = "o'zbek tili";

console.log(country, continent, population, language);
console.log(
  `${country} ${continent} qit'asida joylashgan, aholisi ${population} kishi, tili — ${language}.`,
);
