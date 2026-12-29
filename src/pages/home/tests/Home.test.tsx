import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import voyagerFallback from "../../../shared/voyager/voyager.svg";
import Home from "../Home";

// jsdom has no layout engine. Test the motion model in asteroidPhysics.test.ts.
vi.mock("../motion/asteroidField", () => ({ startField: vi.fn() }));

describe("Home", () => {
  it("waits for Voyager to load before flashing the record, including on fallback", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );
    const probe = screen.getByAltText("Voyager carrying the Golden Record");
    expect(probe.parentElement).toHaveAttribute("data-loaded", "false");
    expect(probe.getAttribute("src")).toContain("voyager.webp");
    fireEvent.error(probe);
    expect(probe).toHaveAttribute("src", voyagerFallback);
    expect(probe.parentElement).toHaveAttribute("data-loaded", "false");
    fireEvent.load(probe);
    expect(probe.parentElement).toHaveAttribute("data-loaded", "true");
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
      expect(
        screen.getByRole("img", {
          name: /voyager carrying the golden record/i,
        }),
      ).toBeInTheDocument();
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
    expect(heading).toHaveTextContent("senior software engineer");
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
    expect(
      screen.getByAltText("Krystian coding with a floating robot companion"),
    ).toBeInTheDocument();
  });
});
