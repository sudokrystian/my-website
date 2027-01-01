import { render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { MemoryRouter } from "react-router-dom";
import { createI18n } from "../../../i18n";
import Games from "../Games";
import FroggersRoute from "../froggers-game/FroggersRoute";

afterEach(() => vi.unstubAllGlobals());

it("keeps Polish navigation and explains Froggers support on touch devices", () => {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query.includes("hover: none"),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
  const i18n = createI18n("pl");
  function page(Page: typeof Games | typeof FroggersRoute) {
    return (
      <MemoryRouter>
        <I18nextProvider i18n={i18n}>
          <Page />
        </I18nextProvider>
      </MemoryRouter>
    );
  }
  const { rerender } = render(page(Games));
  expect(
    screen.getByRole("button", { name: "Gry – odtwórz Chicken Arcade" }),
  ).toBeVisible();
  expect(
    screen.getByRole("link", { name: /Kurczakowy Odlot!/ }),
  ).toHaveAttribute("href", "/thrust-away?lang=pl");
  expect(screen.getByRole("link", { name: /Tetris/ })).toHaveAttribute(
    "href",
    "/tetris?lang=pl",
  );
  expect(screen.getByText("Tylko komputer")).toBeVisible();
  expect(screen.queryByRole("link", { name: /Froggers/ })).toBeNull();

  rerender(page(FroggersRoute));
  expect(screen.getByText(/^Gra działa tylko na komputerze/)).toBeVisible();
  expect(screen.getByRole("link", { name: "Wróć do gier" })).toHaveAttribute(
    "href",
    "/games?lang=pl",
  );
});
