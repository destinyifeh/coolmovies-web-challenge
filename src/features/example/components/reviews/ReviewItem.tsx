import { Card, CardContent, Rating, Typography } from "@mui/material";
import React from "react";
import { AllMovieReviewsQuery } from "../../../../generated/graphql";

interface Props {
  review: NonNullable<
    NonNullable<AllMovieReviewsQuery["allMovieReviews"]>["nodes"][number]
  >;
}

const ReviewItem: React.FC<Props> = ({ review }) => {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6" component="h3">
          {review.title}
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", mb: 0.5 }}
        >
          for {review.movieByMovieId?.title ?? "Unknown Movie"}
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", mb: 1 }}
        >
          Reviewed by {review.userByUserReviewerId?.name ?? "Anonymous"}
        </Typography>

        {review.rating != null && (
          <Rating
            value={review.rating}
            readOnly
            size="small"
            aria-label={`Rating: ${review.rating} out of 5`}
            sx={{ mb: 1 }}
          />
        )}

        <Typography variant="body2">
          {review.body || "No review text"}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default ReviewItem;
