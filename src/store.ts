import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./Component/Counter-App/counterSlice";
import todoReducer from "./Component/To-Do-App/todoSlice";
import themeReducer from './Component/Theme/ThemeSlice'
import QuoteReducer from './Component/Quote-Generator/QuoteSlice'
export const store = configureStore({
  reducer: {
    counter: counterReducer,
    todos: todoReducer,
    theme:themeReducer,
    quote:QuoteReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
