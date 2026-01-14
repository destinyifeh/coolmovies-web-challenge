import { Epic } from "redux-observable";

import { filter, switchMap } from "rxjs/operators";
import { reviewsActions } from ".";
import { AllMovieReviewsDocument } from "../../../../generated/graphql";
import { RootState } from "../../../../state";
import { EpicDependencies } from "../../../../state/types";
import { ReviewSliceAction } from "./slice";

export const fetchReviewsEpic: Epic<
  ReviewSliceAction["fetchReviews"],
  any,
  RootState,
  EpicDependencies
> = (action$, state$, { client }) =>
  action$.pipe(
    filter(reviewsActions.fetchReviews.match),
    switchMap(async () => {
      try {
        const result = await client.query({
          query: AllMovieReviewsDocument,
          fetchPolicy: "network-only",
        });

        console.log("REVIEWS:", result);
        return reviewsActions.setReviews(result.data.allMovieReviews.nodes);
      } catch (err) {
        return reviewsActions.setError(
          "Failed to load reviews. Please try again later."
        );
      }
    })
  );
