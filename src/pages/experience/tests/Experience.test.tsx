import { fireEvent, render, screen, within } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { createI18n, resources, type Language } from "../../../i18n";
import { experienceDetails } from "../../../shared/data/experienceData";
import Experience from "../Experience";

function renderExperience(language: Language = "en") {
  render(
    <I18nextProvider i18n={createI18n(language)}>
      <Experience />
    </I18nextProvider>,
  );
}

it.each(["en", "pl"] as const)(
  "cycles the astronaut’s sign in %s",
  (language) => {
    renderExperience(language);
    const pl = language === "pl";
    const button = screen.getByRole("button", {
      name: pl ? "Odwróć tabliczkę astronauty" : "Flip the astronaut’s sign",
    });
    const messages = pl
      ? [
          "Ziemia →",
          "404 Nie znaleziono Ziemi",
          "git checkout ziemia",
          "Na mojej planecie działa!",
        ]
      : [
          "Earth →",
          "404 Earth not found",
          "git checkout earth",
          "It worked on my planet!",
        ];
    for (const message of [...messages, messages[0]]) {
      expect(within(button).getByText(message)).not.toHaveAttribute(
        "aria-hidden",
      );
      fireEvent.click(button);
    }
  },
);

it("links each company to its own timeline entry and back to the shortcuts", () => {
  renderExperience();
  const nav = screen.getByRole("navigation", { name: "Companies" });
  const links = within(nav).getAllByRole("link");
  expect(links).toHaveLength(experienceDetails.length);

  experienceDetails.forEach(({ id, company }, index) => {
    const shortcut = links[index];
    expect(shortcut).toHaveAccessibleName(company);
    expect(shortcut).toHaveAttribute("href", `#${id}`);
    const entry = within(document.getElementById(id)!);
    expect(
      entry.getByRole("heading", { name: company, level: 2 }),
    ).toBeVisible();
    expect(
      entry.getByRole("link", { name: "Back to companies" }),
    ).toHaveAttribute("href", `#${nav.id}`);
  });
});

it.each(["en", "pl"] as const)(
  "keeps roles, sections and badges in order in %s",
  (language) => {
    renderExperience(language);
    const copy = resources[language].experience;
    const timeline = screen.getByRole("list", { name: copy.timeline });
    const entries = timeline.querySelectorAll<HTMLLIElement>(":scope > li");
    expect(entries).toHaveLength(experienceDetails.length);
    experienceDetails.forEach((job, index) => {
      const entry = within(entries[index]);
      expect(entry.getByText(job.date ?? copy.currentPeriod)).toBeVisible();
      const card = within(entry.getByRole("article"));
      expect(card.getByRole("heading", { level: 2 })).toHaveTextContent(
        job.company,
      );
      expect(card.getByText(copy.roles[job.id])).toBeVisible();
      expect(
        card.getAllByRole("heading", { level: 3 }).map((h) => h.textContent),
      ).toEqual([
        ...job.sections.map((id) => copy.sections[id].title),
        copy.stack,
      ]);
      const stack = card.getByRole("list", { name: copy.stack });
      expect(
        within(stack)
          .getAllByRole("listitem")
          .map((item) => item.textContent),
      ).toEqual(
        job.technologies.map((item) => {
          if (item.technology === "Neural network")
            return language === "pl" ? "Sieć neuronowa" : "Neural Network";
          return "label" in item ? item.label : item.technology;
        }),
      );
      for (const id of job.sections) {
        const section = copy.sections[id];
        if ("bullets" in section) {
          const block = card
            .getByRole("heading", { name: section.title })
            .closest("section")!;
          expect(
            within(block)
              .getAllByRole("listitem")
              .map((item) => item.textContent),
          ).toEqual(section.bullets);
        }
        if (!("content" in section)) continue;
        for (const paragraph of section.content.split("\n\n").filter(Boolean)) {
          expect(card.getByText(paragraph)).toBeVisible();
        }
      }
    });
  },
);
