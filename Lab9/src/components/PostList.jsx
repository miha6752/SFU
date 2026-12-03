import React from 'react';
import { store } from '../store.jsx';
import { deletePost } from '../actions/actions.jsx';

export function Post({ post, linked, onDeleted }) {
  function remove() {
    store.dispatch(deletePost(post.id));
    onDeleted?.();
  }
  return <article>
    <h2>{linked ? <a href={'posts.html?id=' + encodeURIComponent(post.id)}>{post.title}</a> : post.title}</h2>
    <p>{post.text}</p>
    <time dateTime={post.date}>{new Date(post.date).toLocaleString('ru-RU')}</time>
    <button onClick={remove}>Удалить</button>
  </article>;
}

export default function PostList({ posts, linked }) {
  if (!posts.length) return <p>Публикаций пока нет.</p>;
  return posts.map(post => <Post key={post.id} post={post} linked={linked} />);
}
