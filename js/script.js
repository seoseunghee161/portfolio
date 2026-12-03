/* AOS 실행하는 방법 공부해서 추가하기! UX프로토 참고,, (12/3~) */

AOS.init({
  duration: 700,
  once: true
});

const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
const navLinks = document.querySelectorAll('.nav a');

menuBtn.addEventListener('click', function () {
  nav.classList.toggle('is-open');
  menuBtn.classList.toggle('is-open');
});

navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    nav.classList.remove('is-open');
    menuBtn.classList.remove('is-open');
  });
});

const searchBox = document.querySelector('.search-box');
const searchInput = document.querySelector('.search-input');
const sendBtn = document.querySelector('.send-btn');
const suggestItem = document.querySelector('.suggest-item');
const suggestText = document.querySelector('.suggest-text');

const homeView = document.querySelector('.home-view');
const chatView = document.querySelector('.chat-view');
const userBubble = document.querySelector('.user-bubble');
const chatAnswer = document.querySelector('.chat-answer');
const answerText = document.querySelector('.answer-text');
const answerMore = document.querySelector('.answer-more');
const newChatBtn = document.querySelector('.new-chat');

const answer = '축하합니다🥳 원하던 서비스 기획자를 찾으셨네요 :)';
let typingTimer;

searchBox.addEventListener('mouseenter', function () {
  searchBox.classList.add('show-suggest');
});

searchBox.addEventListener('mouseleave', function () {
  searchBox.classList.remove('show-suggest');
});

searchInput.addEventListener('focus', function () {
  searchBox.classList.add('show-suggest');
});

searchInput.addEventListener('blur', function () {
  setTimeout(function () {
    searchBox.classList.remove('show-suggest');
  }, 200);
});

suggestItem.addEventListener('click', function () {
  startChat(suggestText.textContent);
});

if (sendBtn) {
  sendBtn.addEventListener('click', function () {
    sendQuestion();
  });
}

searchInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    sendQuestion();
  }
});

function sendQuestion() {
  const text = searchInput.value.trim();

  if (text === '') {
    searchBox.classList.add('show-suggest');
    return;
  }
  startChat(text);
}

function startChat(question) {
  searchBox.classList.remove('show-suggest');

  homeView.classList.add('is-hidden');
  chatView.classList.remove('is-hidden');

  userBubble.textContent = question;
  answerText.textContent = '';
  answerMore.classList.remove('is-shown');

  chatAnswer.classList.add('is-thinking');

  setTimeout(function () {
    chatAnswer.classList.remove('is-thinking');
    typeAnswer();
  }, 1200);
}

function typeAnswer() {
  const letters = Array.from(answer);
  let i = 0;

  clearInterval(typingTimer);

  typingTimer = setInterval(function () {
    answerText.textContent += letters[i];
    i++;

    if (i === letters.length) {
      clearInterval(typingTimer);
      answerMore.classList.add('is-shown');
    }
  }, 60);
}

if (newChatBtn) {
  newChatBtn.addEventListener('click', function () {
    clearInterval(typingTimer);
    chatView.classList.add('is-hidden');
    homeView.classList.remove('is-hidden');
    searchInput.value = '';
  });
}

const openBtns = document.querySelectorAll('.open-modal');
const closeBtns = document.querySelectorAll('.close-modal');
const modals = document.querySelectorAll('.modal');

openBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    const targetId = btn.getAttribute('data-target');
    const modal = document.getElementById(targetId);

    modal.classList.add('is-open');
    document.body.classList.add('no-scroll');
  });
});

function closeModals() {
  modals.forEach(function (modal) {
    modal.classList.remove('is-open');
  });
  document.body.classList.remove('no-scroll');
}

closeBtns.forEach(function (btn) {
  btn.addEventListener('click', closeModals);
});

modals.forEach(function (modal) {
  modal.addEventListener('click', function (e) {
    if (e.target === modal) {
      closeModals();
    }
  });
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    closeModals();
  }
});

const swiper = new Swiper('.swiper', {
  observer: true,
  observeParents: true,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev'
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true
  }
});