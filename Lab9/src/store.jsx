import { useSyncExternalStore } from 'react';
import Redux from '../vendor/redux-runtime.js';
import reducer from './reducer/index.jsx';

const storageKey = location.pathname.endsWith('/feed.html') ? 'sfu77-lab9-feed' : 'sfu77-lab9-journal';
function loadPosts() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}
export const store = Redux.createStore(reducer, { posts: loadPosts() });
let previousPosts = store.getState().posts;
store.subscribe(() => {
  const { posts } = store.getState();
  if (posts === previousPosts) return;
  previousPosts = posts;
  try {
    localStorage.setItem(storageKey, JSON.stringify(posts));
  } catch {
    // The current session still works when browser storage is unavailable.
  }
});

export function useStore() {
  return useSyncExternalStore(store.subscribe, store.getState);
}
