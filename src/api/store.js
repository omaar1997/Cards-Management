import { configureStore } from "@reduxjs/toolkit";
import categoriesReducer from "../redux/categoriesSlice";
import tasksReducer from "../redux/tasksSlice";

const store = configureStore({
  reducer: {
    categories: categoriesReducer,
    tasks: tasksReducer,
  },
});

export default store;
