import { I18nextProvider } from "react-i18next";
import { createI18n, type Language } from "../../../i18n";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Project from "../Project";

beforeEach(() => vi.stubGlobal("scrollTo", vi.fn()));
afterEach(() => vi.unstubAllGlobals());

function renderProject(id: string, language: Language = "en") {
  render(
    <I18nextProvider i18n={createI18n(language)}>
      <MemoryRouter initialEntries={["/project/" + id]}>
        <Routes>
          <Route path="/project/:id" element={<Project />} />
        </Routes>
      </MemoryRouter>
    </I18nextProvider>,
  );
}

it("links directly to the gallery and shows the project stack and repository", () => {
  renderProject("1");
  expect(
    screen.getByRole("link", { name: "Back to projects" }),
  ).toHaveAttribute("href", "/projects#project-1");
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
  renderProject("3");
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "This website",
  );
  await user.click(screen.getByRole("link", { name: "Previous" }));
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Business layer for Scrum Management Tool",
  );
  const next = screen.getByRole("link", { name: "Next" });
  await user.click(next);
  expect(next).toHaveFocus();
  await user.keyboard("{Enter}");
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Unity 2D game",
  );
  expect(next).toHaveAttribute("href", "/project/4");
  expect(
    screen.getByRole("link", { name: "Back to projects" }),
  ).toHaveAttribute("href", "/projects#project-8");
});

it("handles an unknown project ID", () => {
  renderProject("1.5");
  expect(
    screen.getByRole("link", { name: "Back to projects" }),
  ).toHaveAttribute("href", "/projects");
  expect(screen.getByText("Project not found.")).toBeInTheDocument();
});

it("preserves Polish links and the gallery anchor when browsing projects", () => {
  renderProject("8", "pl");
  expect(
    screen.getByRole("heading", { level: 1, name: "Gra 2D w Unity" }),
  ).toBeVisible();
  expect(
    screen.getByRole("link", { name: "Wróć do projektów" }),
  ).toHaveAttribute("href", "/projects?lang=pl#project-8");
  expect(screen.getByRole("link", { name: "Następny" })).toHaveAttribute(
    "href",
    "/project/4?lang=pl",
  );
});
