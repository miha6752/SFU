import React from 'react';
import { createRoot } from 'react-dom/client';
import Shopping from './components/Shopping.jsx';
import AppComponent from './components/AppComponent.jsx';

function Menu() {
  return <>
    <h1>Покупки и публикации</h1>
    <nav>
      <a href="shopping.html">Список покупок</a>
      <a href="feed.html">Лента постов</a>
      <a href="posts.html">Журнал публикаций</a>
    </nav>
  </>;
}

const root = document.getElementById('root');
const pages = { index: <Menu />, shopping: <Shopping />, feed: <AppComponent feed />, posts: <AppComponent /> };
createRoot(root).render(pages[root.dataset.view]);
