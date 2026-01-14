import { Epic } from "redux-observable";

import { filter, switchMap } from "rxjs/operators";
import { MoviesActions } from ".";
import { AllMoviesDocument } from "../../../../generated/graphql";
import { RootState } from "../../../../state";
import { EpicDependencies } from "../../../../state/types";
import { MoviesSliceAction } from "./slice";

export const fetchMoviesEpic: Epic<
  MoviesSliceAction["fetchMovies"],
  any,
  RootState,
  EpicDependencies
> = (action$, state$, { client }) =>
  action$.pipe(
    filter(MoviesActions.fetchMovies.match),
    switchMap(async () => {
      try {
        const result = await client.query({
          query: AllMoviesDocument,
          fetchPolicy: "network-only",
        });

        return MoviesActions.setMovies(result.data.allMovies.nodes);
      } catch (err) {
        return MoviesActions.setError("Failed to load movies.");
      }
    })
  );
