import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { MemoryRouter } from "react-router-dom";
import { createI18n, type Language } from "../../../../i18n";
import Periapsis from "../Periapsis";
import { fly, type FlightOutcome } from "../game/flight";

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
  expect(screen.getByRole("heading", { name: "Thrust Away!" })).toBeVisible();
  expect(screen.getByRole("link", { name: "Wyjdź" })).toHaveAttribute(
    "href",
    "/games?lang=pl",
  );
  fireEvent.click(screen.getByText("Kosmici atakują!"));
  const flight = vi.mocked(fly).mock.lastCall!;
  expect(flight[4].warnings.drag).toBe("⚠ Opór atmosfery");
  finish("victory", 460);
  expect(vi.mocked(fly).mock.lastCall).toBe(flight);
  expect(screen.getByText("1 poziom")).toBeVisible();
  fireEvent.click(screen.getByText("Dalej · Orbita Marsa →"));
  expect(screen.getByLabelText("Statek na orbicie Marsa")).toBeVisible();
  expect(screen.getByText("1,10×")).toBeVisible();
  finish("planet");
  expect(screen.getByText(/zderzenia z Marsem/)).toBeVisible();
  finish(null);
  finish("victory", 620);
  expect(screen.getByText("2 poziomy")).toBeVisible();
  expect(screen.getByRole("note")).toHaveTextContent("Jowisza");
  game.unmount();
  openGame("en");
  expect(screen.getByText("2 levels")).toBeVisible();
  expect(screen.getByText("0:10.80")).toBeVisible();
});

it("uses the Polish plural for five completed levels", () => {
  const i18n = createI18n("pl");
  expect(i18n.t("scores.levels", { ns: "periapsis", count: 5 })).toBe(
    "5 poziomów",
  );
});
