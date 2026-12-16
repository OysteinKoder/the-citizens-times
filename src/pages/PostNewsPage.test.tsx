import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/preact";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PostNewsPage from "./PostNewsPage";

// BlockNote is a rich editor that does not survive happy-dom
vi.mock("./postNewsPage/BlockEditor", () => ({ default: () => null }));

afterEach(cleanup);

const renderPage = () =>
  render(
    <QueryClientProvider client={new QueryClient()}>
      <PostNewsPage />
    </QueryClientProvider>,
  );

describe("PostNewsPage", () => {
  it("renders the post form", () => {
    renderPage();
    expect(screen.getByLabelText(/title/i)).toBeTruthy();
    expect(screen.getByRole("button", { name: /submit/i })).toBeTruthy();
    expect(screen.queryByLabelText(/tags/i)).toBeNull();
  });

  it("updates the title in global state and shows the counter past 44 chars", () => {
    renderPage();
    const input = screen.getByLabelText(/title/i) as HTMLInputElement;
    fireEvent.input(input, { target: { value: "x".repeat(50) } });
    expect(input.value).toBe("x".repeat(50));
    expect(screen.getByText("50 / 60")).toBeTruthy();
  });
});
