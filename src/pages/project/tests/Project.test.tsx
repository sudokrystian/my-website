import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Project from "../Project";

vi.mock("../../../shared/data/projectData", async (importOriginal) => {
  const { default: projects } =
    await importOriginal<typeof import("../../../shared/data/projectData")>();
  return { default: [...projects].reverse() };
});

function renderProject(id: string) {
  render(
    <MemoryRouter initialEntries={["/project/" + id]}>
      <Routes>
        <Route path="/project/:id" element={<Project />} />
      </Routes>
    </MemoryRouter>,
  );
}

it("preserves bookmarked projects and cycles in display order after reordering", async () => {
  const user = userEvent.setup();
  renderProject("0");
  expect(screen.getByRole("heading")).toHaveTextContent("Star Wars game");
  await user.click(screen.getByRole("button", { name: "Previous" }));
  expect(screen.getByRole("heading")).toHaveTextContent("MovieToo");
  await user.click(screen.getByRole("button", { name: "Next" }));
  await user.click(screen.getByRole("button", { name: "Next" }));
  expect(screen.getByRole("heading")).toHaveTextContent("Unity 2D game");
});

it("handles an unknown project ID", () => {
  renderProject("1.5");
  expect(screen.getByText("Project not found.")).toBeInTheDocument();
});
