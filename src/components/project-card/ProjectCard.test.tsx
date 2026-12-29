import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ProjectCard from "./ProjectCard";
import projects from "../../shared/data/projectData";

describe("ProjectCard", () => {
  it("renders the project title", () => {
    render(
      <MemoryRouter>
        <ProjectCard project={projects[0]} />
      </MemoryRouter>,
    );
    expect(screen.getByText(projects[0].projectTitle)).toBeInTheDocument();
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
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/project/42");
  });

  it("renders SkillBox components for project technologies", () => {
    render(
      <MemoryRouter>
        <ProjectCard project={projects[0]} />
      </MemoryRouter>,
    );
    // Project 0 is "Star Wars game" with technologies ["Java", "JavaFX"]
    expect(screen.getByText("Java")).toBeInTheDocument();
    expect(screen.getByText("JavaFX")).toBeInTheDocument();
  });
});
