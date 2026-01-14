import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { AllMoviesQuery } from "../../../../generated/graphql";

type MoviesNode = NonNullable<AllMoviesQuery["allMovies"]>["nodes"][number];

interface MoviesState {
  movies: MoviesNode[];
  loading: boolean;
  error?: string;
}

const initialState: MoviesState = {
  movies: [],
  loading: false,
};

export const moviesSlice = createSlice({
  name: "Movies",
  initialState,
  reducers: {
    fetchMovies: (state) => {
      state.loading = true;
    },
    setMovies: (state, action: PayloadAction<MoviesNode[]>) => {
      state.movies = action.payload;
      state.loading = false;
      state.error = undefined;
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | undefined>) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

// export const { setMovies, setLoading, setError, fetchMovies } =
//   moviesSlice.actions;

export const { actions } = moviesSlice;
export type MoviesSliceAction = typeof actions;
export default moviesSlice.reducer;
