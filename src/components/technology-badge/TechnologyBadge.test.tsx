import { I18nextProvider } from "react-i18next";
import { createI18n } from "../../i18n";
import { render, screen } from "@testing-library/react";
import TechnologyBadge from "./TechnologyBadge";

it("keeps the page-specific label and hides the decorative vector icon", () => {
  render(
    <I18nextProvider i18n={createI18n("en")}>
      <ul>
        <TechnologyBadge technology="Gradle" label="Gradle plugins" />
      </ul>
    </I18nextProvider>,
  );
  const badge = screen.getByRole("listitem");
  expect(badge).toHaveTextContent("Gradle plugins");
  expect(badge.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
});

it("uses the original image with a visible name for a legacy technology", () => {
  render(
    <I18nextProvider i18n={createI18n("en")}>
      <ul>
        <TechnologyBadge technology="GWT" />
      </ul>
    </I18nextProvider>,
  );
  const badge = screen.getByRole("listitem");
  expect(badge).toHaveTextContent("GWT");
  expect(badge.querySelector("img")).toHaveAttribute("alt", "");
});

it("translates descriptive badges while retaining product names in Polish", () => {
  render(
    <I18nextProvider i18n={createI18n("pl")}>
      <ul>
        <TechnologyBadge technology="Gradle" label="Gradle plugins" />
        <TechnologyBadge technology="Gradle" />
        <TechnologyBadge technology="Agent orchestration" />
        <TechnologyBadge technology="Neural network" />
      </ul>
    </I18nextProvider>,
  );
  expect(
    screen.getAllByRole("listitem").map((item) => item.textContent),
  ).toEqual([
    "Wtyczki Gradle",
    "Gradle",
    "Orkiestracja agentów",
    "Sieć neuronowa",
  ]);
});
