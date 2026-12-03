import React, { useRef, useState } from 'react';

const blank = { title: '', price: '', qty: '1' };
const currency = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB' });
const money = cents => currency.format(cents / 100);

export default function Shopping() {
  const [items, setItems] = useState([]);
  const [draft, setDraft] = useState(blank);
  const [editing, setEditing] = useState(null);
  const titleInput = useRef(null);
  const nextId = useRef(0);

  function reset() {
    setDraft(blank);
    setEditing(null);
    titleInput.current.setCustomValidity('');
  }

  function edit(item) {
    setDraft({ title: item.title, price: String(item.cents / 100), qty: String(item.qty) });
    setEditing(item.id);
    titleInput.current.setCustomValidity('');
    titleInput.current.focus();
  }

  function change(event) {
    const { name, value } = event.target;
    event.target.setCustomValidity('');
    setDraft(previous => ({ ...previous, [name]: value }));
  }

  function save(event) {
    event.preventDefault();
    const title = draft.title.trim();
    if (!title) {
      titleInput.current.setCustomValidity('Введите название');
      titleInput.current.reportValidity();
      return;
    }
    const item = { id: editing ?? nextId.current++, title, cents: Math.round(Number(draft.price) * 100), qty: Number(draft.qty) };
    setItems(previous => editing === null ? [...previous, item] : previous.map(row => row.id === editing ? item : row));
    reset();
  }

  function remove(id) {
    setItems(previous => previous.filter(item => item.id !== id));
    if (editing === id) reset();
  }

  const total = items.reduce((sum, item) => sum + item.cents * item.qty, 0);
  return <>
    <a href="index.html">К заданиям</a>
    <h1>Список покупок</h1>
    <form onSubmit={save}>
      <label>Название <input ref={titleInput} name="title" value={draft.title} onChange={change} required /></label>
      <label>Цена за единицу, ₽ <input type="number" name="price" min="0.01" max="100000000" step="0.01" value={draft.price} onChange={change} required /></label>
      <label>Количество <input type="number" name="qty" min="1" max="100000" step="1" value={draft.qty} onChange={change} required /></label>
      <button type="submit">{editing === null ? 'Добавить' : 'Сохранить'}</button>
      {editing !== null && <button type="button" onClick={reset}>Отмена</button>}
    </form>
    <div className="scroll"><table>
      <thead><tr><th>Покупка</th><th>Цена</th><th>Количество</th><th>Стоимость</th><th>Действия</th></tr></thead>
      <tbody>{items.map(item => <tr key={item.id} onDoubleClick={() => edit(item)}>
        <td>{item.title}</td><td>{money(item.cents)}</td><td>{item.qty}</td><td>{money(item.cents * item.qty)}</td>
        <td><button onClick={() => edit(item)}>Изменить</button><button onClick={() => remove(item.id)}>Удалить</button></td>
      </tr>)}</tbody>
    </table></div>
    <p>Итого: <output aria-live="polite">{money(total)}</output></p>
  </>;
}
