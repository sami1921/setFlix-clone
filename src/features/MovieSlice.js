import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  movies: { popular: [], topRated: [], upcoming: [], nowPlaying: [] },
  loading: false,
  error: null,
};
const movieSlice = createSlice({
  name: "movie",
  initialState,
  reducers: {
    fetchStart(state) {
      state.loading = true;
    },
    fetchSuccess(state, action) {
      state.loading = false;
      state.movies = action.payload || [];
    },
    fetchFail(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
  },
});
export const { fetchFail, fetchStart, fetchSuccess } = movieSlice.actions;
export default movieSlice.reducer;
