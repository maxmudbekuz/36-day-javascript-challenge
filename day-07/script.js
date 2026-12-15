'use strict';

// day-07 · Guess My Number
// Holat (state) o'zgaruvchilarda turadi, DOM faqat ko'rsatadi.

const START_SCORE = 20;

// Elementlarni bir marta tanlab olamiz
const bodyEl = document.querySelector('body');
const numberEl = document.querySelector('.number');
const guessEl = document.querySelector('.guess');
const scoreEl = document.querySelector('.score');
const highscoreEl = document.querySelector('.highscore');
const checkBtn = document.querySelector('.check');

const createNumber = () => Math.trunc(Math.random() * 20) + 1; // 1–20

let secretNumber = createNumber();
let score = START_SCORE;
let highscore = 0;

// DRY: takrorlanadigan amallar funksiyada
const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};
const setScore = function (value) {
  score = value;
  scoreEl.textContent = score;
};

checkBtn.addEventListener('click', function () {
  const guess = Number(guessEl.value); // input qiymati doim satr

  // 1) Son kiritilmagan (bo'sh satr → 0 → falsy)
  if (!guess) {
    displayMessage('⛔️ Son kiritilmadi!');

    // 2) Topdi
  } else if (guess === secretNumber) {
    displayMessage("🎉 To'g'ri!");
    numberEl.textContent = secretNumber;
    bodyEl.style.backgroundColor = '#2f7d4f';
    checkBtn.disabled = true; // o'yin tugadi
    if (score > highscore) {
      highscore = score;
      highscoreEl.textContent = highscore;
    }

    // 3) Topolmadi, urinish bor
  } else if (score > 1) {
    displayMessage(guess > secretNumber ? '📈 Juda katta!' : '📉 Juda kichik!');
    setScore(score - 1);

    // 4) Urinish qolmadi
  } else {
    displayMessage('💥 Yutqazdingiz!');
    setScore(0);
    checkBtn.disabled = true;
  }
});

// CHALLENGE #1: "Qayta" hammasini tiklaydi, faqat rekord qoladi
document.querySelector('.again').addEventListener('click', function () {
  secretNumber = createNumber();
  setScore(START_SCORE);
  displayMessage('Taxmin qiling...');
  numberEl.textContent = '?';
  guessEl.value = '';
  bodyEl.style.backgroundColor = ''; // inline stil o'chadi, CSS'dagi rang qaytadi
  checkBtn.disabled = false;
});
