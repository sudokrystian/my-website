import { render, screen, within } from "@testing-library/react";
import { experienceDetails } from "../../../shared/data/experienceData";
import Experience from "../Experience";

it("links each company to its own timeline entry and back to the shortcuts", () => {
  render(<Experience />);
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

it("keeps all roles, sections and technology badges in their original order", () => {
  render(<Experience />);
  const timeline = screen.getByRole("list", { name: "Career timeline" });
  const entries = timeline.querySelectorAll<HTMLLIElement>(":scope > li");
  expect(entries).toHaveLength(experienceDetails.length);
  experienceDetails.forEach((job, index) => {
    const entry = within(entries[index]);
    expect(entry.getByText(job.date)).toBeVisible();
    const card = within(entry.getByRole("article"));
    expect(card.getByRole("heading", { level: 2 })).toHaveTextContent(
      job.company,
    );
    expect(card.getByText(job.role)).toBeVisible();
    expect(
      card.getAllByRole("heading", { level: 3 }).map((h) => h.textContent),
    ).toEqual([...job.sections.map(({ title }) => title), "Technology stack"]);
    const stack = card.getByRole("list", { name: "Technology stack" });
    expect(
      within(stack)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(
      job.technologies.map(({ technology, label }) => label ?? technology),
    );
    for (const section of job.sections) {
      for (const paragraph of section.content.split("\n\n").filter(Boolean)) {
        expect(card.getByText(paragraph)).toBeVisible();
      }
    }
  });
});
