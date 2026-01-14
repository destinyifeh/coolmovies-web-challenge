import { Container, Typography } from "@mui/material";
import React from "react";
import ReviewForm from "../../features/example/components/reviews/ReviewForm";
import ReviewList from "../../features/example/components/reviews/ReviewList";

const ReviewsPage: React.FC = () => {
  return (
    <Container maxWidth="sm">
      <Typography variant="h4" mt={4} gutterBottom>
        Movie Reviews
      </Typography>

      <ReviewForm />
      <ReviewList />
    </Container>
  );
};

export default ReviewsPage;
