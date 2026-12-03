document.querySelector("form").addEventListener("submit", event => {
  event.preventDefault();
  document.querySelector("#result").textContent = "Учебная форма заполнена.";
});
