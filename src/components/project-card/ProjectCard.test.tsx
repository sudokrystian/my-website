import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ProjectCard from "./ProjectCard";
import projects from "../../shared/data/projectData";

describe("ProjectCard", () => {
  it("shows the heading and summary without interaction", () => {
    render(
      <MemoryRouter>
        <ProjectCard project={projects[0]} />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole("heading", { name: projects[0].projectTitle }),
    ).toBeVisible();
    expect(screen.getByText(projects[0].summary)).toBeVisible();
  });

  it("renders the project image", () => {
    render(
      <MemoryRouter>
        <ProjectCard project={projects[0]} />
      </MemoryRouter>,
    );
    const img = screen.getByAltText(projects[0].projectTitle);
    expect(img).toBeInTheDocument();
  });

  it("links using the project ID", () => {
    render(
      <MemoryRouter>
        <ProjectCard project={{ ...projects[0], id: 42 }} />
      </MemoryRouter>,
    );
    const link = screen.getByRole("link", { name: projects[0].projectTitle });
    expect(link).toHaveAttribute("href", "/project/42");
  });

  it("lists each project technology", () => {
    render(
      <MemoryRouter>
        <ProjectCard project={projects[0]} />
      </MemoryRouter>,
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("Java")).toBeInTheDocument();
    expect(screen.getByText("JavaFX")).toBeInTheDocument();
  });
});
