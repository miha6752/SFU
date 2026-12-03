import React from 'react';
import PostForm from './PostForm.jsx';
import PostList, { Post } from './PostList.jsx';
import { useStore } from '../store.jsx';

export default function AppComponent({ feed }) {
  const { posts } = useStore();
  const params = new URLSearchParams(location.search);
  const showList = () => { location.assign('posts.html'); };
  let content;
  if (feed) content = <><PostForm /><PostList posts={posts} /></>;
  else if (params.get('page') === 'new') content = <PostForm onSaved={showList} />;
  else if (params.has('id')) {
    const post = posts.find(entry => entry.id === params.get('id'));
    content = post ? <Post post={post} onDeleted={showList} /> : <p>Публикация не найдена.</p>;
  } else content = <PostList posts={posts} linked />;
  return <>
    <a href="index.html">К заданиям</a>
    <h1>{feed ? 'Лента постов' : 'Журнал публикаций'}</h1>
    {!feed && <nav><a href="posts.html">Все публикации</a><a href="posts.html?page=new">Добавить</a></nav>}
    {content}
  </>;
}
