import { PropsWithChildren } from "react";
import { Provider } from "react-redux";
import { createStore } from "../state/store";

import { MockedProvider } from "@apollo/client/testing";
import {
  AllMovieReviewsDocument,
  AllMoviesDocument,
  CurrentUserDocument,
} from "../generated/graphql";

export function TestProviders({ children }: PropsWithChildren) {
  const mocks = [
    {
      request: { query: AllMovieReviewsDocument, variables: {} },
      result: {
        data: {
          allMovieReviews: {
            nodes: [
              {
                nodeId: "1",
                id: "1",
                title: "Amazing Review",
                body: "Loved the movie!",
                rating: 5,
                movieId: "m1",
                userReviewerId: "u1",
                movieByMovieId: {
                  id: "m1",
                  title: "Inception",
                  __typename: "Movie",
                },
                userByUserReviewerId: {
                  id: "u1",
                  name: "Ayla",
                  __typename: "User",
                },
                commentsByMovieReviewId: {
                  totalCount: 1,
                  pageInfo: {
                    hasNextPage: false,
                    hasPreviousPage: false,
                    __typename: "PageInfo",
                  },
                  nodes: [
                    {
                      nodeId: "c1",
                      id: "c1",
                      title: "Comment 1",
                      body: "Great review!",
                      userByUserId: {
                        id: "u2",
                        name: "Bob",
                        __typename: "User",
                      },
                      __typename: "Comment",
                    },
                  ],
                  __typename: "CommentsConnection",
                },
                __typename: "MovieReview",
              },
            ],
          },
        },
      },
    },

    {
      request: { query: CurrentUserDocument, variables: {} },
      result: {
        data: {
          currentUser: {
            id: "u1",
            name: "Ayla",
            __typename: "User",
          },
        },
      },
    },
  ];

  const mockClient = {
    query: jest.fn(({ query }) => {
      if (query === AllMoviesDocument) {
        return Promise.resolve({
          data: {
            allMovies: {
              nodes: [
                { id: "m1", title: "Inception", __typename: "Movie" },
                { id: "m2", title: "Interstellar", __typename: "Movie" },
              ],
              __typename: "MoviesConnection",
            },
          },
          loading: false,
          networkStatus: 7,
        });
      }

      if (query === AllMovieReviewsDocument) {
        return Promise.resolve({
          data: {
            allMovieReviews: {
              nodes: [
                {
                  nodeId: "1",
                  id: "1",
                  title: "Amazing Review",
                  body: "Loved the movie!",
                  rating: 5,
                  movieId: "m1",
                  userReviewerId: "u1",
                  movieByMovieId: {
                    id: "m1",
                    title: "Inception",
                    __typename: "Movie",
                  },
                  userByUserReviewerId: {
                    id: "u1",
                    name: "Ayla",
                    __typename: "User",
                  },
                  commentsByMovieReviewId: {
                    totalCount: 1,
                    pageInfo: {
                      hasNextPage: false,
                      hasPreviousPage: false,
                      __typename: "PageInfo",
                    },
                    nodes: [
                      {
                        nodeId: "c1",
                        id: "c1",
                        title: "Comment 1",
                        body: "Great review!",
                        userByUserId: {
                          id: "u2",
                          name: "Bob",
                          __typename: "User",
                        },
                        __typename: "Comment",
                      },
                    ],
                    __typename: "CommentsConnection",
                  },
                  __typename: "MovieReview",
                },
              ],
              __typename: "MovieReviewsConnection",
            },
          },
          loading: false,
          networkStatus: 7,
        });
      }

      return Promise.reject(new Error("Unhandled Query in mockClient"));
    }),

    mutate: jest.fn().mockResolvedValue({
      data: {
        createMovieReview: {
          movieReview: {
            id: "new-id",
            title: "My Review",
            body: "This movie is awesome!",
            rating: 1,
            movieByMovieId: {
              id: "m1",
              title: "Inception",
              __typename: "Movie",
            },
            userByUserReviewerId: {
              id: "u1",
              name: "Ayla",
              __typename: "User",
            },
            __typename: "MovieReview",
          },
          __typename: "CreateMovieReviewPayload",
        },
      },
    }),

    watchQuery: jest.fn().mockReturnValue({
      subscribe: () => ({ unsubscribe: () => {} }),
      getCurrentResult: () => ({ loading: false }),
    }),
  } as any;

  const store = createStore({
    epicDependencies: { client: mockClient },
  });

  return (
    <MockedProvider mocks={mocks} addTypename={false}>
      <Provider store={store}>{children}</Provider>
    </MockedProvider>
  );
}
