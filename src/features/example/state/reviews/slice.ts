import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { AllMovieReviewsQuery } from "../../../../generated/graphql";

type ReviewNode = NonNullable<
  AllMovieReviewsQuery["allMovieReviews"]
>["nodes"][number];

interface ReviewsState {
  reviews: ReviewNode[];
  loading: boolean;
  error?: string;
}

const initialState: ReviewsState = {
  reviews: [],
  loading: false,
};

export const reviewsSlice = createSlice({
  name: "reviews",
  initialState,
  reducers: {
    fetchReviews: (state) => {
      state.loading = true;
    },
    setReviews: (state, action: PayloadAction<ReviewNode[]>) => {
      state.reviews = action.payload;
      state.loading = false;
      state.error = undefined;
    },
    addReview: (state, action: PayloadAction<ReviewNode>) => {
      state.reviews.unshift(action.payload);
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

export const { actions } = reviewsSlice;
export type ReviewSliceAction = typeof actions;
export default reviewsSlice.reducer;
