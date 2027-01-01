import { I18nextProvider } from "react-i18next";
import { createI18n, resources } from "../../i18n";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ProjectCard from "./ProjectCard";
import projects from "../../shared/data/projectData";

const project = projects.find(({ key }) => key === "website")!;
const copy = resources.en.projects.items[project.key];

function renderCard() {
  render(
    <I18nextProvider i18n={createI18n("en")}>
      <MemoryRouter>
        <ProjectCard project={project} />
      </MemoryRouter>
    </I18nextProvider>,
  );
}

describe("ProjectCard", () => {
  it("shows the heading and summary without interaction", () => {
    renderCard();
    expect(screen.getByRole("heading", { name: copy.title })).toBeVisible();
    expect(screen.getByText(copy.summary)).toBeVisible();
  });

  it("renders the project image", () => {
    renderCard();
    const img = screen.getByAltText(copy.title);
    expect(img).toBeInTheDocument();
  });

  it("links using the project ID", () => {
    renderCard();
    const link = screen.getByRole("link", { name: copy.title });
    expect(link).toHaveAttribute("href", "/project/3");
  });

  it("lists each project technology", () => {
    renderCard();
    const badges = screen.getAllByRole("listitem");
    expect(badges.map((badge) => badge.textContent)).toEqual(
      project.projectTechnologies,
    );
  });
});
