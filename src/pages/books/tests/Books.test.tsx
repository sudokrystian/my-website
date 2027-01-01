import { render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { MemoryRouter } from "react-router-dom";
import { createI18n } from "../../../i18n";
import Books from "../Books";

afterEach(() => vi.unstubAllGlobals());

it("keeps the Polish synopsis and gallery link while identifying English downloads", () => {
  vi.stubGlobal("scrollTo", vi.fn());
  render(
    <MemoryRouter>
      <I18nextProvider i18n={createI18n("pl")}>
        <Books />
      </I18nextProvider>
    </MemoryRouter>,
  );

  expect(screen.getByText(/^Świat dzieli się/)).toBeVisible();
  expect(
    screen.getByRole("link", { name: "Wróć do projektów" }),
  ).toHaveAttribute("href", "/projects?lang=pl#books");
  for (const format of ["PDF", "EPUB"]) {
    const link = screen.getByTitle(`Pobierz ${format} po angielsku`);
    expect(link).toHaveTextContent(`Pobierz ${format} (EN)`);
    expect(link.getAttribute("href")).toMatch(
      new RegExp(`\\.${format.toLowerCase()}$`),
    );
  }
});
