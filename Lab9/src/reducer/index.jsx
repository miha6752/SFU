import Redux from '../../vendor/redux-runtime.js';

import items from './items.jsx';
import posts from './posts.jsx';

export default Redux.combineReducers({ items, posts });
