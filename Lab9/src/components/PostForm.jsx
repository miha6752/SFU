import React from 'react';
import { store } from '../store.jsx';
import { addPost } from '../actions/actions.jsx';

export default function PostForm({ onSaved }) {
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const { title, body } = form.elements;
    for (const field of [title, body]) {
      if (!field.value.trim()) {
        field.setCustomValidity('Введите текст');
        field.reportValidity();
        return;
      }
    }
    store.dispatch(addPost(title.value.trim(), body.value.trim()));
    form.reset();
    onSaved?.();
  }
  return <form onSubmit={submit} onInput={event => event.target.setCustomValidity('')}>
    <label>Название <input name="title" required /></label>
    <label>Текст <textarea name="body" required /></label>
    <button type="submit">Опубликовать</button>
  </form>;
}
