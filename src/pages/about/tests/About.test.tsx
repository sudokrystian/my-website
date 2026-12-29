import { render, screen, within } from "@testing-library/react";
import { techIcons } from "../../../shared/technologies/techIcons";
import About from "../About";

it("links each About shortcut to the matching section", () => {
  render(<About />);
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
  render(<About />);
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
