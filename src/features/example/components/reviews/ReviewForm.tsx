import {
  Button,
  Box as FormContainer,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Rating,
  Select,
  Snackbar,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  AllMovieReviewsQuery,
  useAllMovieReviewsQuery,
  useCreateMovieReviewMutation,
  useCurrentUserQuery,
} from "../../../../generated/graphql";
import { RootState } from "../../../../state";
import { MoviesActions } from "../../state/movies";
import { reviewsActions } from "../../state/reviews";

interface Props {
  onReviewAdded?: () => void;
}

type ReviewNode = NonNullable<
  AllMovieReviewsQuery["allMovieReviews"]
>["nodes"][number];

const ReviewForm: React.FC<Props> = () => {
  const [movieId, setMovieId] = useState<string>("");
  const [title, setTitle] = useState<string>("");
  const [text, setText] = useState<string>("");
  const [rating, setRating] = useState<number | null>(null);
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);
  const dispatch = useDispatch();
  const [ratingError, setRatingError] = useState<string | null>(null);
  const [textError, setTextError] = useState<string | null>(null);
  const [movieError, setMovieError] = useState<string | null>(null);

  const {
    movies: moviesData,
    loading: moviesLoading,
    error: movieErr,
  } = useSelector((state: RootState) => state.movies);
  const { data: currentUserData } = useCurrentUserQuery();
  const currentUserId = currentUserData?.currentUser?.id;
  const currentUserName = currentUserData?.currentUser?.name;

  //const { data: moviesData, loading: moviesLoading } = useAllMoviesQuery();
  const { refetch } = useAllMovieReviewsQuery();
  const [createReview, { loading }] = useCreateMovieReviewMutation();

  useEffect(() => {
    dispatch(MoviesActions.fetchMovies());
  }, [dispatch]);

  const handleSubmit = async () => {
    let hasError = false;
    setError(false);
    if (!rating) {
      setRatingError("Rating is required");
      hasError = true;
    }

    if (!movieId) {
      setMovieError("Please select a movie");
      hasError = false;
    }

    if (!text.trim()) {
      setTextError("Review text is required");
      hasError = true;
    }

    if (!currentUserId || hasError) return;

    try {
      const result = await createReview({
        variables: {
          input: {
            movieReview: {
              title:
                title ||
                `Review for ${
                  moviesData?.find((m) => m?.id === movieId)?.title
                }`,
              body: text,
              rating,
              movieId,
              userReviewerId: currentUserId,
            },
          },
        },
      });

      const newReviewFromMutation = result.data?.createMovieReview?.movieReview;

      if (newReviewFromMutation) {
        const newReview: ReviewNode = {
          ...newReviewFromMutation,
          nodeId: `temp-${Date.now()}`,
          commentsByMovieReviewId: {
            __typename: "CommentsConnection",
            nodes: [],

            pageInfo: {
              hasNextPage: false,
              hasPreviousPage: false,
              __typename: "PageInfo",
            },
            totalCount: 0,
          },
          movieId,
          userReviewerId: currentUserId!,
          userByUserReviewerId: {
            name: currentUserName as string,
            id: currentUserId,
          },
        };

        dispatch(reviewsActions.addReview(newReview));
      }
      setSuccess(true);
      // await refetch();
      setMovieId("");
      setText("");
      setTitle("");
      setRating(null);
      //   onReviewAdded?.();
    } catch (err) {
      console.error(err);
      setError(true);
    }
  };

  return (
    <FormContainer mb={4}>
      <Typography variant="h6">Add Review</Typography>

      <TextField
        label="Title (optional)"
        placeholder="Enter a title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        fullWidth
        margin="normal"
      />

      <FormControl
        fullWidth
        margin="normal"
        required
        error={Boolean(movieError)}
      >
        <InputLabel id="movie-select-label">Select Movie</InputLabel>

        <Select
          id="movie-select"
          labelId="movie-select-label"
          value={movieId}
          label="Select Movie"
          onChange={(e) => {
            setMovieId(e.target.value);
            setMovieError(null);
          }}
          SelectDisplayProps={{
            "aria-controls": "movie-menu-list",
          }}
          MenuProps={{
            id: "movie-menu-list",
            MenuListProps: {
              id: "movie-menu-list-inner",
            },
          }}
        >
          {moviesData?.map(
            (movie) =>
              movie && (
                <MenuItem key={movie.id} value={movie.id}>
                  {movie.title}
                </MenuItem>
              )
          )}
        </Select>

        <div
          id="movie-menu-list"
          aria-hidden="true"
          style={{ display: "none" }}
        />

        {movieError && (
          <FormHelperText id="movie-error-text">{movieError}</FormHelperText>
        )}
      </FormControl>

      <FormControl error={Boolean(ratingError)} margin="normal">
        <Typography
          component="legend"
          color={ratingError ? "error" : "textSecondary"}
        >
          Rating *
        </Typography>

        <Rating
          value={rating}
          onChange={(_, value) => {
            setRating(value);
            setRatingError(null);
          }}
        />

        {ratingError && <FormHelperText>{ratingError}</FormHelperText>}
      </FormControl>
      <TextField
        label="Review"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setTextError(null);
        }}
        fullWidth
        multiline
        minRows={3}
        margin="normal"
        required
        error={Boolean(textError)}
        helperText={textError}
      />

      {error && <Typography color="error">Failed to submit review</Typography>}

      <Button
        variant="contained"
        onClick={handleSubmit}
        disabled={loading}
        sx={{ mt: 2 }}
      >
        Submit Review
      </Button>
      <Snackbar
        open={success}
        autoHideDuration={3000}
        onClose={() => setSuccess(false)}
        message="Review added successfully!"
      />
    </FormContainer>
  );
};

export default ReviewForm;
