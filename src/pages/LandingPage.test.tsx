import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/preact";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { LandingPage } from "./LandingPage";

vi.mock("./postNewsPage/BlockEditor", () => ({ default: () => null }));

afterEach(cleanup);

const renderPage = () =>
  render(
    <QueryClientProvider client={new QueryClient()}>
      <LandingPage />
    </QueryClientProvider>,
  );

describe("LandingPage routing", () => {
  it("shows the humor page by default", () => {
    renderPage();
    expect(
      screen.getAllByRole("heading", { level: 2, name: /badminton/i }).length,
    ).toBeGreaterThan(0);
  });

  it("routes /post-news to the post form", () => {
    history.pushState({}, "", "/post-news");
    renderPage();
    expect(screen.getByText("Post News Story form")).toBeTruthy();
  });
});
