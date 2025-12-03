import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todos",
  initialState: {
    taskInput: "", 
    todos: [],     
  },
  reducers: {
    setTaskInput: (state, action) => {
      state.taskInput = action.payload;
    },
    addTodo: (state) => {
      if(state.taskInput.trim() === "") return;
      state.todos.push({ text: state.taskInput, completed: false });
      state.taskInput = ""; 
    },
    toggleTodo: (state, action) => {
      const todo = state.todos[action.payload];
      if(todo) todo.completed = !todo.completed;
    },
    deleteTodo: (state, action) => {
      state.todos = state.todos.filter((_, index) => index !== action.payload);
    },
  },
});

export const { setTaskInput, addTodo, toggleTodo, deleteTodo } = todoSlice.actions;
export default todoSlice.reducer;
