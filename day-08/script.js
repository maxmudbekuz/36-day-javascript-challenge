'use strict';

// day-08 · Modal oyna (Pig Game: pig-game/ papkasida)

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.close-modal');
const btnsOpenModal = document.querySelectorAll('.show-modal'); // hammasi — NodeList

const openModal = function () {
  modal.classList.remove('hidden'); // klass nomi nuqtasiz
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

// Har bir tugmaga listener. Funksiya qavssiz beriladi, uni brauzer chaqiradi
for (let i = 0; i < btnsOpenModal.length; i++) {
  btnsOpenModal[i].addEventListener('click', openModal);
}

btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

// Klaviatura hodisasi global, shuning uchun document ga ulanadi
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});
