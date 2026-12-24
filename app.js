// Находим элементы на странице по их id
const title = document.getElementById("title");
const text = document.getElementById("text");
const button = document.getElementById("magic-btn");

// Счётчик нажатий
let count = 0;

// Что произойдёт при клике на кнопку
button.addEventListener("click", () => {
  count++;

  if (count === 1) {
    title.textContent = "Работает! 🚀";
    text.textContent = "Вы только что запустили свой первый JavaScript-код.";
    button.textContent = "Нажать ещё раз";
  } else {
    title.textContent = `Кликов: ${count}`;
    text.textContent = "Сайт запоминает ваши действия и обновляется сам.";
  }
});
