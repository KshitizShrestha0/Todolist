import { createSlice } from "@reduxjs/toolkit";
import { getData, setData } from "../local/localstorage.js";

export const plug = createSlice({
  name: "todo",
  initialState: {
    posts: getData(),
  },
  reducers: {
    addTodo: (state, action) => {
      state.posts.push(action.payload);
      setData(state.posts);
    },

    removeTodo: (state, action) => {
      state.posts = state.posts.filter((item) => item.id !== action.payload);
      setData(state.posts);
    },

    editTodo: (state, action) => {
      const index = state.posts.findIndex(
        (item) => item.id === action.payload.id,
      );

      if (index !== -1) {
        state.posts[index] = action.payload;
        setData(state.posts);
      }
    },
    completeTodo: (state, action) => {
      const todo = state.posts.find((item) => item.id === action.payload);

      if (todo) {
        todo.completed = true;
        setData(state.posts);
      }
    },
  },
});

export const { addTodo, removeTodo, editTodo, completeTodo } = plug.actions;

export default plug.reducer;
