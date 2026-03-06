import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  movieOpen: false,
  selectedMovie: null,
};
const UIslice = createSlice({
  name: UIEvent,
  initialState,
  reducers: {
    movieOpenn(state, action) {
      state.movieOpen = true;
      state.selectedMovie = action.payload;
    },
    movieClose(state) {
      state.movieOpen = false;
      state.selectedMovie = null;
    },
  },
});
export const { movieClose, movieOpenn } = UIslice.actions;
export default UIslice.reducer;
