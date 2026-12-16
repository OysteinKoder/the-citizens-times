import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/preact";
import HeadlineNewsCard from "./HeadlineNewsCard";

afterEach(cleanup);

describe("HeadlineNewsCard", () => {
  it("renders the first two mock headlines", () => {
    render(<HeadlineNewsCard />);
    const headings = screen.getAllByRole("heading", { level: 2 });
    expect(headings).toHaveLength(2);
    expect(headings[0].textContent).toMatch(/badminton/i);
    expect(headings[1].textContent).toMatch(/Dog Scientist/i);
  });
});
