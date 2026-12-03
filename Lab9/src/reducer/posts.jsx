export default function posts(state = [], { type, payload }) {
  switch (type) {
    case 'posts/add': return [payload, ...state];
    case 'posts/delete': return state.filter(post => post.id !== payload);
    default: return state;
  }
}

