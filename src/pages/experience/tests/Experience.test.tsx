import { render, screen, within } from "@testing-library/react";
import { experienceDetails } from "../../../constants/experienceData";
import Experience from "../Experience";

it("keeps all roles, sections and technology images in their original order", () => {
  render(<Experience />);
  const cards = screen.getAllByRole("article");
  expect(cards).toHaveLength(experienceDetails.length);
  experienceDetails.forEach((job, index) => {
    const card = within(cards[index]);
    expect(card.getByRole("heading", { level: 2 })).toHaveTextContent(
      job.company,
    );
    expect(card.getByText(job.role)).toBeVisible();
    expect(card.getByText(job.date)).toBeVisible();
    expect(
      card.getAllByRole("heading", { level: 3 }).map((h) => h.textContent),
    ).toEqual(job.sections.map(({ title }) => title));
    expect(
      card.getAllByRole("img").map((image) => image.getAttribute("alt")),
    ).toEqual(job.techImages.map(({ alt }) => alt));
    for (const section of job.sections) {
      for (const paragraph of section.content.split("\n\n").filter(Boolean)) {
        expect(card.getByText(paragraph)).toBeVisible();
      }
    }
  });
});
