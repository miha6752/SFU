function digitAt(raw) {
  const k = Number(raw);
  if (!Number.isInteger(k) || k < 1 || k > 300) throw Error("Введите целое число от 1 до 300.");
  const offset = k - 1;
  return String(100 + Math.floor(offset / 3))[offset % 3];
}
function numbers(raw) {
  if (!raw.trim()) throw Error("Введите хотя бы одно число.");
  const values = raw.trim().split(/\s+/);
  for (let i = 0; i < values.length; i++) {
    if (!/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(values[i])) throw Error("Разделите числа пробелами.");
    values[i] = Number(values[i].replace(",", "."));
    if (!Number.isFinite(values[i]) || Math.abs(values[i]) > Number.MAX_SAFE_INTEGER) throw Error("Число выходит за допустимые пределы.");
  }
  return values;
}
function suffixSum(raw) {
  const values = numbers(raw);
  let started = false, sum = 0;
  for (const value of values) {
    if (Math.cos(value) > 0) started = true;
    if (started) sum += value;
  }
  return started ? String(sum) : "Элемента с положительным косинусом нет.";
}
function removeProgressions(raw) {
  const remaining = numbers(raw).filter(value => {
    const digits = Array.from(String(Math.abs(Math.trunc(value))), Number);
    const step = digits[1] - digits[0];
    const increasing = digits.length >= 2 && step > 0 &&
      digits.every((digit, i) => i === 0 || digit - digits[i-1] === step);
    return !increasing;
  });
  return remaining.length ? remaining.join("  ") : "Пустой массив";
}
function wordChain(raw) {
  const words = raw.trim().toLocaleLowerCase("ru").split(/\s+/u);
  if (!words.every(word => /^\p{L}+$/u.test(word))) throw Error("Введите слова, состоящие из букв.");
  return words.every((word, i) => i === 0 || word[0] === words[i-1].at(-1)) ? "Да" : "Нет";
}
const programs = [digitAt, suffixSum, removeProgressions, wordChain];
for (const form of document.querySelectorAll("form")) {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const output = form.querySelector("output");
    try { output.textContent = programs[form.dataset.task](form.querySelector("input").value); }
    catch (error) { output.textContent = error.message; }
  });
}
