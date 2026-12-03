export default function items(state = [], { type, payload }) {
  switch (type) {
    case 'items/save':
      return state.some(item => item.id === payload.id)
        ? state.map(item => item.id === payload.id ? payload : item)
        : [...state, payload];
    case 'items/delete':
      return state.filter(item => item.id !== payload);
    default:
      return state;
  }
}

