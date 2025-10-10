import { createSlice } from '@reduxjs/toolkit';

const movieSlice = createSlice({
  name: 'movie',
  initialState: {
    nowPlayingMovies: null,
    trailerVideo: null,
  },
  reducers: {
    addNowPlayingMovie: (state, action) => {
      state.nowPlayingMovies = action.payload;
    },
    addTrailerVideo: (state, action) => {
      state.trailerVideo = action.payload;
    },
    removeMovieList: (state, action) => {
      state.nowPlayingMovies = null;
    },
  },
});
export default movieSlice.reducer;

export const { addNowPlayingMovie, removeMovieList, addTrailerVideo } =
  movieSlice.actions;
