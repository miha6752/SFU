export const saveItem = item => ({ type: 'items/save', payload: item });
export const deleteItem = id => ({ type: 'items/delete', payload: id });
export const addPost = (title, text) => ({
  type: 'posts/add',
  payload: { id: crypto.randomUUID(), title, text, date: new Date().toISOString() },
});
export const deletePost = id => ({ type: 'posts/delete', payload: id });
