import { render, screen } from "@testing-library/react";
import TechnologyBadge from "./TechnologyBadge";

it("keeps the page-specific label and hides the decorative vector icon", () => {
  render(
    <ul>
      <TechnologyBadge technology="Gradle" label="Gradle plugins" />
    </ul>,
  );
  const badge = screen.getByRole("listitem");
  expect(badge).toHaveTextContent("Gradle plugins");
  expect(badge.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
});

it("uses the original image with a visible name for a legacy technology", () => {
  render(
    <ul>
      <TechnologyBadge technology="GWT" />
    </ul>,
  );
  const badge = screen.getByRole("listitem");
  expect(badge).toHaveTextContent("GWT");
  expect(badge.querySelector("img")).toHaveAttribute("alt", "");
});
