import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ReviewsPage from "../pages/reviews";
import { TestProviders } from "./TestProviders";
describe("ReviewsPage", () => {
  it("renders reviews page without crashing", async () => {
    render(
      <TestProviders>
        <ReviewsPage />
      </TestProviders>
    );

    expect(await screen.findByText(/Movie Reviews/i)).toBeInTheDocument();
    expect(await screen.findByText(/Add Review/i)).toBeInTheDocument();
  });

  it("renders a review from mocked data", async () => {
    render(
      <TestProviders>
        <ReviewsPage />
      </TestProviders>
    );

    const reviewTitle = await screen.findByText(/Amazing Review/i);
    expect(reviewTitle).toBeInTheDocument();

    const movieTitle = await screen.findByText(/Inception/i);
    expect(movieTitle).toBeInTheDocument();

    const reviewer = await screen.findByText((content, element) => {
      return content.includes("Ayla");
    });
    expect(reviewer).toBeInTheDocument();
  });
  it("shows error message when submit is clicked without filling required fields", async () => {
    render(
      <TestProviders>
        <ReviewsPage />
      </TestProviders>
    );

    const submitButton = await screen.findByRole("button", {
      name: /submit review/i,
    });
    fireEvent.click(submitButton);

    expect(
      await screen.findByText(/Review text is required/i)
    ).toBeInTheDocument();
    expect(await screen.findByText(/rating is required/i)).toBeInTheDocument();
    expect(
      await screen.findByText(/Please select a movie/i)
    ).toBeInTheDocument();
  });

  it("allows filling the form and submitting", async () => {
    render(
      <TestProviders>
        <ReviewsPage />
      </TestProviders>
    );

    const titleInput = screen.getByPlaceholderText(/Enter a title/i);
    fireEvent.change(titleInput, { target: { value: "My Review" } });

    const reviewInput = screen.getByLabelText(/Review/i);
    fireEvent.change(reviewInput, {
      target: { value: "This movie is awesome!" },
    });

    const movieSelect = screen.getByRole("combobox", { name: /Select Movie/i });
    await userEvent.click(movieSelect);
    const movieOption = await screen.findByRole("option", {
      name: /Inception/i,
    });
    await userEvent.click(movieOption);

    const firstStar = screen.getByLabelText("1 Star");
    fireEvent.click(firstStar);

    const submitButton = screen.getByRole("button", { name: /submit review/i });
    fireEvent.click(submitButton);

    expect(
      await screen.findByText(/This movie is awesome!/i)
    ).toBeInTheDocument();
  });
});
