import { I18nextProvider } from "react-i18next";
import { createI18n } from "../../../i18n";
import { render, screen, within } from "@testing-library/react";
import { techIcons } from "../../../shared/technologies/techIcons";
import About from "../About";

it("links each About shortcut to the matching section", () => {
  render(
    <I18nextProvider i18n={createI18n("en")}>
      <About />
    </I18nextProvider>,
  );
  const nav = screen.getByRole("navigation", { name: "About sections" });
  for (const name of ["Experience", "Skills", "Education", "Hobbies"]) {
    const link = within(nav).getByRole("link", { name });
    const id = link.getAttribute("href")!.slice(1);
    expect(document.getElementById(id)).toContainElement(
      screen.getByRole("heading", { name, level: 2 }),
    );
  }
});

it("lists every technology exactly once in the About skill groups", () => {
  render(
    <I18nextProvider i18n={createI18n("en")}>
      <About />
    </I18nextProvider>,
  );
  const skills = screen
    .getByRole("heading", { name: "Skills" })
    .closest("section")!;
  const labels = within(skills)
    .getAllByRole("listitem")
    .map((item) => item.textContent);
  expect(labels.sort()).toEqual(
    Object.values(techIcons)
      .map(({ text }) => text)
      .sort(),
  );
});

it("renders the Polish introduction, experience and education without a duplicate heading", () => {
  render(
    <I18nextProvider i18n={createI18n("pl")}>
      <About />
    </I18nextProvider>,
  );
  expect(
    screen.getByRole("heading", { level: 1, name: "O mnie" }),
  ).toBeVisible();
  expect(screen.queryByText("Kim jestem")).toBeNull();
  expect(
    screen.getByText("wykręcać maksimum wydajności z algorytmów").tagName,
  ).toBe("B");
  expect(screen.getByText("Homo sapiens").tagName).toBe("I");
  expect(screen.getByText("Inżynieria wspomagana przez AI")).toBeVisible();
  expect(screen.getByText("Inżynieria motoryzacyjna")).toBeVisible();
  expect(screen.getByText(/Zajmuję się całym stackiem/)).toBeVisible();
});
