const title = document.getElementById("title");
const button = document.getElementById("btn");

button.addEventListener("click", () => {
  title.textContent = "Текст змінено!";
  title.style.color = "blue";
  title.style.fontSize = "40px";
});

const username = document.getElementById("username");
const button1 = document.getElementById("btn1");
const button2 = document.getElementById("btn2");
const result = document.getElementById("result");

button1.addEventListener("click", () => {
  const name = username.value.trim();

  if (name === "") {
    result.textContent = "Помилка: введіть ваше ім'я!";
    result.style.color = "red";
  } else {
    result.textContent = `Привіт, ${name}!`;
    result.style.color = "green";
  }
});

button2.addEventListener("click", () => {
  username.value = "";
  result.textContent = "";
});
