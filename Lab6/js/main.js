const form = document.querySelector("#application");
form.noValidate = true;
const fields = [...form.elements].filter(field => field.name);
const day = form.elements.day;
function today() {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth()+1).padStart(2,"0"), String(d.getDate()).padStart(2,"0")].join("-");
}
day.min = today();
day.max = "9999-12-31";
function errorFor(field) {
  const value = field.value.trim();
  if (field.type === "checkbox") return field.checked ? "" : "Подтвердите данные.";
  if (field.required && !value) return "Заполните поле.";
  if (field.maxLength > 0 && value.length > field.maxLength) return "Сократите значение.";
  if (["first","second"].includes(field.name) && !/^[\p{L}]+(?:[-’'][\p{L}]+)*(?:\s+[\p{L}]+(?:[-’'][\p{L}]+)*)+$/u.test(value))
    return "Введите фамилию и имя буквами, разделив их пробелом.";
  if (field.name === "email" && (field.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) return "Введите полный адрес почты.";
  if (field.name === "phone" && !/^\+?\d{10,15}$/.test(value.replace(/[\s()-]/g,""))) return "Введите номер из 10–15 цифр.";
  if (field.name === "day" && (value < today() || value > day.max || !field.validity.valid)) return "Укажите сегодняшнюю или будущую дату.";
  if (field.name === "note" && field.value && !value) return "Введите текст пожелания или очистите поле.";
  return "";
}
function mark(field) {
  const message = errorFor(field);
  const target = document.getElementById(field.id + "-error");
  target.textContent = message;
  field.setAttribute("aria-invalid", String(Boolean(message)));
  field.setAttribute("aria-describedby", target.id);
  return !message;
}
form.addEventListener("input", event => {
  if (event.target.getAttribute("aria-invalid") === "true") mark(event.target);
});
form.addEventListener("submit", event => {
  event.preventDefault();
  const result = document.getElementById("result");
  result.replaceChildren();
  const errors = fields.filter(field => !mark(field));
  if (errors.length) { errors[0].focus(); return; }
  const title = document.createElement("h2");
  title.textContent = "Заявление заполнено";
  const list = document.createElement("dl");
  for (const field of fields) {
    const term = document.createElement("dt");
    term.textContent = field.labels[0].textContent.trim();
    const detail = document.createElement("dd");
    detail.textContent = field.type === "checkbox" ? "Да" : field.value.trim() || "—";
    list.append(term, detail);
  }
  result.append(title, list);
  form.reset();
});
