import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { MemoryRouter } from "react-router-dom";
import { createI18n, type Language } from "../../../../i18n";
import Periapsis from "../Periapsis";
import { fly, type FlightOutcome } from "../game/flight";
import { loadScores } from "../game/scores";

vi.mock("../game/flight", () => ({ fly: vi.fn() }));

function openGame(language: Language) {
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
  return render(
    <MemoryRouter>
      <I18nextProvider i18n={createI18n(language)}>
        <Periapsis />
      </I18nextProvider>
    </MemoryRouter>,
  );
}

function finish(...outcome: FlightOutcome) {
  const callback = vi.mocked(fly).mock.lastCall![5];
  act(() => callback(...outcome));
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.clearAllMocks();
  localStorage.removeItem("periapsis.scores.v1");
  localStorage.removeItem("periapsis.muted");
});

it("keeps Polish instructions, planet names and scores through the campaign", () => {
  const game = openGame("pl");
  expect(
    screen.getByRole("heading", { name: "Kurczakowy Odlot!" }),
  ).toBeVisible();
  expect(screen.getByRole("link", { name: "Wyjdź" })).toHaveAttribute(
    "href",
    "/games?lang=pl",
  );
  fireEvent.click(screen.getByText("Kosmiczne kurczaki atakują!"));
  expect(screen.getByRole("heading", { name: "Księżyc" })).toBeVisible();
  const flight = vi.mocked(fly).mock.lastCall!;
  expect(flight[4].warnings.drag).toBe("⚠ Opór atmosfery");
  finish("victory", 460);
  expect(vi.mocked(fly).mock.lastCall).toBe(flight);
  expect(screen.getByText("1 poziom")).toBeVisible();
  expect(screen.queryByText(/Świetny lot/)).not.toBeInTheDocument();
  fireEvent.click(screen.getByText("Lecimy dalej · Orbita Marsa →"));
  expect(screen.getByRole("heading", { name: "Mars" })).toBeVisible();
  expect(screen.getByLabelText("Statek na orbicie Marsa")).toBeVisible();
  expect(screen.getByText("1,10×")).toBeVisible();
  finish("planet");
  expect(screen.getByText("Misja nie powiodła się!")).toBeVisible();
  expect(
    screen.getByText(/polisa nie obejmuje zderzenia z Marsem/),
  ).toBeVisible();
  finish(null);
  finish("victory", 620);
  expect(screen.getByText("2 poziomy")).toBeVisible();
  expect(screen.getByRole("note")).toHaveTextContent("Jowisza");
  expect(screen.getByText("Lecimy dalej · Pierwszy kontakt →")).toBeVisible();
  game.unmount();
  openGame("en");
  expect(screen.getByRole("heading", { name: "Thrust Away!" })).toBeVisible();
  expect(screen.getByText("2 levels")).toBeVisible();
  expect(screen.getByText("0:10.80")).toBeVisible();
});

it("briefs pilots on Uranus and ranks all six levels after Neptune", () => {
  openGame("en");
  fireEvent.keyDown(window, { key: "Enter" });
  for (const time of [460, 620, 1040]) {
    finish("victory", time);
    fireEvent.click(screen.getByText(/^Onward to/));
  }
  finish("victory", 922);
  expect(screen.getByRole("note")).toHaveTextContent("chickens’ home planet");
  expect(screen.getByRole("note")).toHaveTextContent("failed experiments");
  fireEvent.click(screen.getByText("Onward to GMO Chickens →"));
  expect(screen.getByRole("heading", { name: "Uranus" })).toBeVisible();
  finish("victory", 1834);
  expect(screen.getByRole("note")).toHaveTextContent("Voyager 2");
  expect(screen.getByRole("note")).toHaveTextContent("clucking");
  expect(screen.queryByText("Escape the Solar System…")).toBeNull();
  expect(screen.getByText("5 levels")).toBeVisible();
  fireEvent.click(screen.getByText("Onward to Fowl Weather →"));
  finish("voyager");
  expect(screen.getByText(/You crashed into Voyager 2!/)).toHaveTextContent(
    "NASA",
  );
  expect(loadScores()[0].times).toHaveLength(5);
  finish(null);
  finish("victory", 3720);
  expect(screen.getByText("Fowl Weather").nextElementSibling).toHaveTextContent(
    "0:37.20",
  );
  expect(screen.getByText("Total time").nextElementSibling).toHaveTextContent(
    "1:25.96",
  );
  expect(screen.getByText("6 levels")).toBeVisible();
  expect(loadScores()[0].times).toEqual([460, 620, 1040, 922, 1834, 3720]);
  expect(screen.queryByTitle("Escape the Solar System…")).toBeNull();
  fireEvent.click(screen.getByText("Escape the Solar System…"));
  expect(screen.getByTitle("Escape the Solar System…")).toHaveAttribute(
    "src",
    "/cinematics/ending.html?autoplay&lang=en&muted=0",
  );
  const film = screen.getByTitle<HTMLIFrameElement>("Escape the Solar System…");
  function endFilm(source: Window | null) {
    fireEvent(
      window,
      new MessageEvent("message", {
        origin: location.origin,
        source,
        data: "periapsis:ending-complete",
      }),
    );
  }
  endFilm(window);
  expect(film).toBeInTheDocument();
  endFilm(film.contentWindow);
  expect(screen.getByText("The chickens will remember this…")).toBeVisible();
  expect(screen.getByText("Final time").nextElementSibling).toHaveTextContent(
    "1:25.96",
  );
  expect(
    screen.getByText("Personal best").nextElementSibling,
  ).toHaveTextContent("1:25.96");
  fireEvent.click(screen.getByText("Replay ending"));
  expect(screen.getByTitle("Escape the Solar System…")).not.toBe(film);
  fireEvent.click(screen.getByText("Skip ending"));
  expect(screen.getAllByText("1:25.96")).toHaveLength(2);
  expect(loadScores()).toHaveLength(1);
  fireEvent.click(screen.getByText("Play again"));
  expect(screen.queryByTitle("Escape the Solar System…")).toBeNull();
  expect(screen.getByRole("heading", { name: "Moon" })).toBeVisible();
  finish("victory", 450);
  expect(
    screen.getByText("First Flight · 0:04.50 · Total 0:04.50"),
  ).toBeVisible();
});

it("shows the Polish Uranus briefing and keeps practice unranked", async () => {
  openGame("pl");
  fireEvent.click(await screen.findByRole("button", { name: /^04 / }));
  finish("victory", 922);
  expect(screen.getByRole("note")).toHaveTextContent(
    "nieudanych eksperymentów",
  );
  expect(screen.getByText(/Świetny lot, pilocie!/)).toBeVisible();
  expect(screen.getByText(/Łącznie 0:09.22/)).toBeVisible();
  expect(screen.getByRole("note")).toHaveTextContent("Kurczaki GMO");
  fireEvent.click(screen.getByText("Lecimy dalej · Kurczaki GMO →"));
  finish("victory", 1834);
  expect(screen.getByRole("note")).toHaveTextContent("Voyager 2");
  expect(screen.getByRole("note")).toHaveTextContent("gdacze");
  fireEvent.click(screen.getByText("Lecimy dalej · Zawiało kurczakiem →"));
  finish("voyager");
  expect(screen.getByText(/Zderzenie z sondą Voyager 2!/)).toHaveTextContent(
    "NASA",
  );
  finish(null);
  finish("victory", 3720);
  expect(
    screen.getByText("Zawiało kurczakiem").nextElementSibling,
  ).toHaveTextContent("0:37.20");
  expect(screen.getByText("Łączny czas").nextElementSibling).toHaveTextContent(
    "1:04.76",
  );
  expect(localStorage.getItem("periapsis.scores.v1")).toBeNull();
});

it("times a direct Uranus launch without ranking it", async () => {
  openGame("en");
  fireEvent.click(await screen.findByRole("button", { name: /GMO Chickens/ }));
  finish("victory", 1834);
  expect(screen.getByText(/Nice flying, pilot!/)).toBeVisible();
  expect(
    screen.getByText("GMO Chickens · 0:18.34 · Total 0:18.34"),
  ).toBeVisible();
  expect(localStorage.getItem("periapsis.scores.v1")).toBeNull();
});

it.each([
  ["en", "Fowl Weather", "Neptune"],
  ["pl", "Zawiało kurczakiem", "Neptun"],
] as const)(
  "keeps direct Neptune launches unranked in %s",
  async (language, name, body) => {
    openGame(language);
    fireEvent.click(await screen.findByRole("button", { name: "06 " + name }));
    expect(screen.getByRole("heading", { name: body })).toBeVisible();
    expect(vi.mocked(fly).mock.lastCall![3]).toMatchObject({
      id: "neptune",
      gravityScale: 1.32,
      insertionSpeed: 0.93,
    });
    expect(screen.getByText("0 / 10")).toBeVisible();
    finish("victory", 3720);
    expect(screen.getAllByText("0:37.20")).toHaveLength(2);
    if (language === "pl") {
      fireEvent.click(screen.getByRole("button", { name: "Wycisz" }));
      const escape = "Ucieknij z Układu Słonecznego…";
      fireEvent.click(screen.getByText(escape));
      expect(screen.getByTitle(escape)).toHaveAttribute(
        "src",
        "/cinematics/ending.html?autoplay&lang=pl&muted=1",
      );
      fireEvent.click(screen.getByText("Pomiń zakończenie"));
      expect(screen.getByText("Kurczaki ci tego nie zapomną…")).toBeVisible();
      expect(
        screen.getByText("Ten lot zajął ci").nextElementSibling,
      ).toHaveTextContent("0:37.20");
      expect(screen.queryByText("Twój rekord")).toBeNull();
      expect(screen.getByText("Wróć do gier")).toHaveAttribute(
        "href",
        "/games?lang=pl",
      );
      fireEvent.click(screen.getByText("Obejrzyj zakończenie ponownie"));
      fireEvent.click(screen.getByText("Pomiń zakończenie"));
      fireEvent.click(screen.getByText("Zagraj ponownie"));
      expect(screen.getByRole("heading", { name: "Księżyc" })).toBeVisible();
    }
    expect(localStorage.getItem("periapsis.scores.v1")).toBeNull();
  },
);

it("uses the Polish plural for five completed levels", () => {
  const i18n = createI18n("pl");
  expect(i18n.t("scores.levels", { ns: "periapsis", count: 5 })).toBe(
    "5 poziomów",
  );
});
