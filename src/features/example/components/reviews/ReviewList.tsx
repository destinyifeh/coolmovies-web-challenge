import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Typography } from "@mui/material";
import { RootState } from "../../../../state";
import { reviewsActions } from "../../state/reviews";
import ReviewItem from "./ReviewItem";

const ReviewList: React.FC = () => {
  const dispatch = useDispatch();
  const { reviews, loading, error } = useSelector(
    (state: RootState) => state.reviews
  );

  //const { data, loading, error } = useAllMovieReviewsQuery();

  useEffect(() => {
    dispatch(reviewsActions.fetchReviews());
  }, [dispatch]);

  if (loading)
    return (
      <Typography textAlign="center" color="info">
        Loading reviews...
      </Typography>
    );
  if (error) return <Typography color="error">{error}</Typography>;

  return (
    <>
      {reviews.map(
        (review) => review && <ReviewItem key={review.nodeId} review={review} />
      )}
    </>
  );
};

export default ReviewList;
