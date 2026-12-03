import React, { useState } from "react";

function PostForm({ onSave }) {
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const { title, body } = form.elements;
    for (const field of [title, body]) {
      if (!field.value.trim()) {
        field.setCustomValidity("Введите текст.");
        field.reportValidity();
        return;
      }
    }
    onSave(title.value.trim(), body.value.trim());
    form.reset();
  }
  return <form onSubmit={submit} onInput={e => e.target.setCustomValidity("")}>
    <label>Название <input name="title" required /></label>
    <label>Текст <textarea name="body" required /></label>
    <button type="submit">Опубликовать</button>
  </form>;
}

function Post({ post, linked, onRemove }) {
  return <article>
    <h2>{linked ? <a href={"posts.html?id=" + encodeURIComponent(post.id)}>{post.title}</a> : post.title}</h2>
    <p>{post.text}</p>
    <time dateTime={post.date}>{new Date(post.date).toLocaleString("ru-RU")}</time>
    <button onClick={() => onRemove(post.id)}>Удалить</button>
  </article>;
}

function PostList({ posts, linked, onRemove }) {
  return posts.length ? posts.map(post => <Post key={post.id} post={post} linked={linked} onRemove={onRemove} />)
    : <p>Публикаций пока нет.</p>;
}

export default function AppComponent({ feed }) {
  const key = feed ? "sfu77-lab8-feed" : "sfu77-lab8-journal";
  const [posts,setPosts] = useState(() => {
    try {
      const data = JSON.parse(localStorage.getItem(key));
      return Array.isArray(data) ? data : [];
    } catch { return []; }
  });
  const [error,setError] = useState("");
  const params = new URLSearchParams(location.search);
  function update(next) {
    try { localStorage.setItem(key, JSON.stringify(next)); }
    catch {
      setError("Браузер не смог сохранить публикации.");
      return;
    }
    setPosts(next);
    if (!feed && location.search) location.assign("posts.html");
  }
  function save(title,text) {
    update([{id: crypto.randomUUID(), title, text, date: new Date().toISOString()}, ...posts]);
  }
  function remove(id) { update(posts.filter(post => post.id !== id)); }
  const id = params.get("id");
  let content;
  if (feed) content = <><PostForm onSave={save}/><PostList posts={posts} onRemove={remove}/></>;
  else if (params.get("page") === "new") content = <PostForm onSave={save}/>;
  else if (id !== null) {
    const post = posts.find(entry => entry.id === id);
    content = post ? <Post post={post} onRemove={remove}/> : <p>Публикация не найдена.</p>;
  } else content = <PostList posts={posts} linked onRemove={remove}/>;
  return <><a href="index.html">К заданиям</a><h1>{feed ? "Лента постов" : "Журнал публикаций"}</h1>
    {!feed && <nav><a href="posts.html">Все публикации</a><a href="posts.html?page=new">Добавить</a></nav>}
    {error && <p role="alert">{error}</p>}{content}</>;
}
