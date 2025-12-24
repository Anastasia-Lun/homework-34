import "./styles/main.css";

import heroImgUrl from "./assets/images/hero.jpg";
import card1Url from "./assets/images/card-1.jpg";
import card2Url from "./assets/images/card-2.jpg";

import shuffle from "lodash/shuffle";

const heroImg = document.getElementById("heroImg");
const cardImg1 = document.getElementById("cardImg1");
const cardImg2 = document.getElementById("cardImg2");

const cardsWrap = document.getElementById("cards");
const cardsCount = document.getElementById("cardsCount");

const shuffleBtn = document.getElementById("shuffleBtn");
const themeBtn = document.getElementById("themeBtn");
const themeValue = document.getElementById("themeValue");

// картинки
if (heroImg) heroImg.src = heroImgUrl;
if (cardImg1) cardImg1.src = card1Url;
if (cardImg2) cardImg2.src = card2Url;

// данные карточек
const initialCards = [
  { title: "Підключення стилів", text: "Стилі коректно застосовуються." },
  { title: "Робота з зображеннями", text: "Зображення додаються до сторінки." },
  { title: "Локальні шрифти", text: "Використовується локальний шрифт." },
  { title: "JavaScript логіка", text: "Реалізована взаємодія з елементами." },
  { title: "Збірка проєкту", text: "Проєкт зібраний за допомогою Webpack." },
];

let currentCards = [...initialCards];

// тема
function updateThemeLabel() {
  themeValue.textContent = document.body.classList.contains("theme-light")
    ? "light"
    : "dark";
}

// рендер карточек
function renderCards(list) {
  cardsWrap.innerHTML = list
    .map(
      (c) => `
      <div class="card">
        <h3 class="card__title">${c.title}</h3>
        <p class="card__text">${c.text}</p>
      </div>
    `
    )
    .join("");

  cardsCount.textContent = list.length;
}

// старт
renderCards(currentCards);
updateThemeLabel();

// кнопки
shuffleBtn.addEventListener("click", () => {
  currentCards = shuffle([...currentCards]);
  renderCards(currentCards);
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("theme-light");
  updateThemeLabel();
});
