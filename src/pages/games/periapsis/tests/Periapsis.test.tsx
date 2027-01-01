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

it("briefs pilots on Saturn and ranks all five levels after Uranus", () => {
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
  expect(screen.getByText("GMO Chickens").nextElementSibling).toHaveTextContent(
    "0:18.34",
  );
  expect(screen.getByText("Total time").nextElementSibling).toHaveTextContent(
    "0:48.76",
  );
  expect(screen.getByText("5 levels")).toBeVisible();
  expect(loadScores()[0].times).toEqual([460, 620, 1040, 922, 1834]);
  fireEvent.click(screen.getByText("New run"));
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
  expect(screen.getByText("Kurczaki GMO").nextElementSibling).toHaveTextContent(
    "0:18.34",
  );
  expect(screen.getByText("Łączny czas").nextElementSibling).toHaveTextContent(
    "0:27.56",
  );
  expect(localStorage.getItem("periapsis.scores.v1")).toBeNull();
});

it("times a direct Uranus launch without ranking it", async () => {
  openGame("en");
  fireEvent.click(await screen.findByRole("button", { name: /GMO Chickens/ }));
  finish("victory", 1834);
  expect(screen.getByText(/Nice flying, pilot!/)).toBeVisible();
  expect(screen.getAllByText("0:18.34")).toHaveLength(2);
  expect(localStorage.getItem("periapsis.scores.v1")).toBeNull();
});

it("uses the Polish plural for five completed levels", () => {
  const i18n = createI18n("pl");
  expect(i18n.t("scores.levels", { ns: "periapsis", count: 5 })).toBe(
    "5 poziomów",
  );
});
