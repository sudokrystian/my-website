import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "./Home";

describe("Home", () => {
  it("breaks both rocks on a diagonal impact but ignores near misses and horizontal pairs", () => {
    vi.useFakeTimers();
    try {
      render(
        <MemoryRouter>
          <Home />
        </MemoryRouter>,
      );
      const buttons = screen.getAllByRole("button", { name: /Break asteroid/ });
      function place(index: number, x: number) {
        const sprite = buttons[index].querySelector<HTMLElement>(".rock")!;
        Object.defineProperty(sprite, "offsetWidth", { value: 30 });
        sprite.getBoundingClientRect = () => new DOMRect(x, 100, 30, 30);
      }

      place(0, 100);
      place(1, 110);
      place(8, 145);
      act(() => vi.advanceTimersByTime(100));
      expect(document.querySelectorAll(".fragments")).toHaveLength(0);

      place(8, 132);
      act(() => vi.advanceTimersByTime(100));
      expect(buttons[0]).toHaveAttribute("aria-disabled", "false");
      expect(buttons[1]).toHaveAttribute("aria-disabled", "true");
      expect(buttons[8]).toHaveAttribute("aria-disabled", "true");
      expect(document.querySelectorAll(".fragments span")).toHaveLength(14);

      act(() => vi.advanceTimersByTime(3500));
      expect(document.querySelectorAll(".rock")).toHaveLength(12);
    } finally {
      vi.useRealTimers();
    }
  });

  it("breaks only the selected asteroid and restores it after the burst", () => {
    vi.useFakeTimers();
    try {
      render(
        <MemoryRouter>
          <Home />
        </MemoryRouter>,
      );
      const [rock, neighbour] = screen.getAllByRole("button", {
        name: /Break asteroid/,
      });
      fireEvent.click(rock);
      expect(rock).toHaveAttribute("aria-disabled", "true");
      expect(rock.querySelectorAll(".fragments span").length).toBeGreaterThan(
        1,
      );
      expect(neighbour).toHaveAttribute("aria-disabled", "false");
      act(() => vi.advanceTimersByTime(3500));
      expect(rock).toHaveAttribute("aria-disabled", "false");
      expect(rock.querySelector(".rock")).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it("renders the heading text", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("Krystian");
    expect(heading).toHaveTextContent("software engineer");
  });

  it("links the featured game to Thrust Away!", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );
    const link = screen.getByRole("link", { name: /play thrust away!/i });
    expect(link).toHaveAttribute("href", "/thrust-away");
  });

  it("renders the Download CV button", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );
    expect(screen.getByText(/Download my CV/)).toBeInTheDocument();
  });

  it("renders the profile image", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );
    expect(screen.getByAltText("Krystian meditating")).toBeInTheDocument();
  });
});
