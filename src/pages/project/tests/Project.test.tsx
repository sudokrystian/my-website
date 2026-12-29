import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Project from "../Project";

vi.mock("../../../shared/data/projectData", async (importOriginal) => {
  const { default: projects } =
    await importOriginal<typeof import("../../../shared/data/projectData")>();
  return { default: [...projects].reverse() };
});

beforeEach(() => vi.stubGlobal("scrollTo", vi.fn()));
afterEach(() => vi.unstubAllGlobals());

function renderProject(id: string) {
  render(
    <MemoryRouter initialEntries={["/project/" + id]}>
      <Routes>
        <Route path="/project/:id" element={<Project />} />
      </Routes>
    </MemoryRouter>,
  );
}

it("links directly to the gallery and shows the project stack and repository", () => {
  renderProject("1");
  expect(
    screen.getByRole("link", { name: "Back to projects" }),
  ).toHaveAttribute("href", "/projects");
  expect(screen.getByText("Angular")).toBeVisible();
  expect(screen.getByText("Azure Cloud")).toBeVisible();
  expect(
    screen.getByRole("link", { name: "View source on GitHub" }),
  ).toHaveAttribute("href", "https://github.com/sudokrystian/SEP6-frontend");
});

it("keeps the project image static", () => {
  renderProject("1");
  const image = screen.getByRole("img", { name: "MovieToo" });
  expect(image.closest("a, button")).toBeNull();
  expect(screen.queryByRole("dialog", { hidden: true })).toBeNull();
});

it("preserves bookmarked projects and cycles in display order after reordering", async () => {
  const user = userEvent.setup();
  renderProject("0");
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Star Wars game",
  );
  await user.click(screen.getByRole("link", { name: "Previous" }));
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "MovieToo",
  );
  const next = screen.getByRole("link", { name: "Next" });
  await user.click(next);
  expect(next).toHaveFocus();
  await user.keyboard("{Enter}");
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Unity 2D game",
  );
});

it("handles an unknown project ID", () => {
  renderProject("1.5");
  expect(
    screen.getByRole("link", { name: "Back to projects" }),
  ).toHaveAttribute("href", "/projects");
  expect(screen.getByText("Project not found.")).toBeInTheDocument();
});
