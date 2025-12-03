// redux/store.js 
import { configureStore } from '@reduxjs/toolkit'; 
import todoreducer from './TodoSlice'; 

const store = configureStore({ 
  reducer: { 
    todos: todoreducer, 
  } 
}); 
 
export default store;