import { render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { createI18n } from "../../../i18n";
import Contact from "../Contact";

afterEach(() => vi.unstubAllGlobals());

it.each([
  [
    "en",
    "Contact me",
    "Still works when the satellites are down.",
    "Incoming transmission",
  ],
  [
    "pl",
    "Kontakt",
    "Działa nawet wtedy, gdy satelity zawodzą.",
    "Odbiór transmisji",
  ],
] as const)(
  "renders contact details in %s",
  (language, heading, caption, transmission) => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query.includes("prefers-reduced-motion"),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    render(
      <I18nextProvider i18n={createI18n(language)}>
        <Contact />
      </I18nextProvider>,
    );
    expect(screen.getByRole("heading", { name: heading })).toBeVisible();
    expect(screen.getByText(caption)).toBeVisible();
    expect(screen.getByText(transmission)).toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(3);
  },
);
