import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import voyagerFallback from "../../../shared/voyager/voyager.svg";
import Home from "../Home";
import LanguageProvider from "../../../shared/language/LanguageProvider";

// jsdom has no layout engine. Test the motion model in asteroidPhysics.test.ts.
vi.mock("../motion/asteroidField", () => ({ startField: vi.fn() }));

function renderHome(language = "en") {
  render(
    <MemoryRouter initialEntries={[`/?lang=${language}`]}>
      <LanguageProvider>
        <Home />
      </LanguageProvider>
    </MemoryRouter>,
  );
}
describe("Home", () => {
  it("renders the Polish greeting, highlights and localized links", () => {
    renderHome("pl");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Siema, z tej strony Krystian — Senior Software Engineer.",
    );
    for (const phrase of ["skalowalne systemy", "wydajności", "agentów AI"]) {
      expect(
        screen.getByText(phrase, { selector: "strong" }),
      ).toBeInTheDocument();
    }
    expect(
      screen.getByText("Od czasu do czasu wysyłam kurczaki w kosmos.", {
        selector: "em",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Zagraj w Kurczakowy Odlot!" }),
    ).toHaveAttribute("href", "/thrust-away?lang=pl");
    expect(
      screen.getByRole("link", { name: "Pobierz moje CV" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Rozbij asteroidę nr 1" }),
    ).toBeInTheDocument();
  });
  it("waits for Voyager to load before flashing the record, including on fallback", () => {
    renderHome();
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
      renderHome();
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
    renderHome();
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("Krystian");
    expect(heading).toHaveTextContent("senior software engineer");
  });

  it("links the featured game to Thrust Away!", () => {
    renderHome();
    const link = screen.getByRole("link", { name: /play thrust away!/i });
    expect(link).toHaveAttribute("href", "/thrust-away");
  });

  it("renders the Download CV button", () => {
    renderHome();
    expect(screen.getByText(/Download my CV/)).toBeInTheDocument();
  });

  it("renders the profile image", () => {
    renderHome();
    expect(
      screen.getByAltText("Krystian coding with a floating robot companion"),
    ).toBeInTheDocument();
  });
});
