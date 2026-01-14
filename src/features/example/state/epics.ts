import { Epic } from "redux-observable";
import { filter, map, switchMap } from "rxjs/operators";

import { RootState } from "../../../state/store";
import { actions, SliceAction } from "./slice";

import {
  CurrentUserDocument,
  CurrentUserQueryResult,
  CurrentUserQueryVariables,
} from "../../../generated/graphql";
import { EpicDependencies } from "../../../state/types";

export const exampleEpic: Epic<
  SliceAction["increment"],
  any,
  RootState,
  EpicDependencies
> = (action$, state$) =>
  action$.pipe(
    filter(actions.increment.match),
    filter(() => Boolean(state$.value.example.value % 2)),
    map(() => actions.epicSideEffect())
  );

export const exampleAsyncEpic: Epic<
  SliceAction["increment"],
  any,
  RootState,
  EpicDependencies
> = (action$, state$, { client }) =>
  action$.pipe(
    filter(actions.fetch.match),
    switchMap(async () => {
      try {
        const result = await client.query<
          CurrentUserQueryResult,
          CurrentUserQueryVariables
        >({
          query: CurrentUserDocument,
          fetchPolicy: "network-only",
        });
        return actions.loaded({ data: result.data });
      } catch (err) {
        return actions.loadError();
      }
    })
  );
