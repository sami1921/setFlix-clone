import { configureStore } from "@reduxjs/toolkit";
import movieReducer from "../features/MovieSlice";
import uiReducer from "../features/UI";
export const store = configureStore({
  reducer: {
    movie: movieReducer,
    UI: uiReducer,
  },
});
