'use strict';

// day-08 · Pig Game
// Qoida: zar tashlab ochko yig'asan. 1 tushsa, joriy ochko kuyadi va navbat o'tadi.
// "Saqlash" joriy ochkoni umumiyga qo'shadi. 100 ga birinchi yetgan yutadi.

const WIN_SCORE = 100;
const DICE = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];

const diceEl = document.querySelector('.dice');
const player0El = document.querySelector('.player--0');
const player1El = document.querySelector('.player--1');

// init() ichida e'lon qilinsa, boshqa funksiyalar ko'rmaydi. Shuning uchun tashqarida
let scores, currentScore, activePlayer, playing;

const init = function () {
  scores = [0, 0];
  currentScore = 0;
  activePlayer = 0;
  playing = true;

  for (let i = 0; i < 2; i++) {
    document.getElementById(`score--${i}`).textContent = 0;
    document.getElementById(`current--${i}`).textContent = 0;
    document.getElementById(`name--${i}`).textContent = `${i + 1}-o'yinchi`;
  }
  diceEl.classList.add('hidden');
  player0El.classList.remove('player--winner');
  player1El.classList.remove('player--winner');
  player0El.classList.add('player--active');
  player1El.classList.remove('player--active');
};
init();

const switchPlayer = function () {
  document.getElementById(`current--${activePlayer}`).textContent = 0; // avval eskisi
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0; // keyin almashadi
  player0El.classList.toggle('player--active');
  player1El.classList.toggle('player--active');
};

document.querySelector('.btn--roll').addEventListener('click', function () {
  if (!playing) return;

  const dice = Math.trunc(Math.random() * 6) + 1; // 1–6
  diceEl.textContent = DICE[dice - 1]; // indeks 0 dan boshlanadi
  diceEl.classList.remove('hidden');

  if (dice !== 1) {
    currentScore += dice;
    document.getElementById(`current--${activePlayer}`).textContent = currentScore;
  } else {
    switchPlayer();
  }
});

document.querySelector('.btn--hold').addEventListener('click', function () {
  if (!playing) return;

  scores[activePlayer] += currentScore;
  document.getElementById(`score--${activePlayer}`).textContent = scores[activePlayer];
  currentScore = 0;
  document.getElementById(`current--${activePlayer}`).textContent = 0;

  if (scores[activePlayer] >= WIN_SCORE) {
    playing = false;
    diceEl.classList.add('hidden');
    document.getElementById(`name--${activePlayer}`).textContent = "🏆 G'olib!";
    document.querySelector(`.player--${activePlayer}`).classList.add('player--winner');
  } else {
    switchPlayer();
  }
});

document.querySelector('.btn--new').addEventListener('click', init);
