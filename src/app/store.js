import { configureStore } from "@reduxjs/toolkit";
import { plug } from "../Todo/Todo.js";
const store = configureStore({
  reducer: {
    todo: plug.reducer,
  },
});
export default store;
