import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import RouterConfig from "./RouterConfig";

vi.mock("./components/particles/MyParticles", () => ({ default: () => null }));
vi.mock("./components/page-meta/PageMeta", () => ({ default: () => null }));
vi.mock("./pages/home/Home", () => ({
  default: () => <div>Home Page</div>,
}));
vi.mock("./pages/about/About", () => ({
  default: () => <div>About Page</div>,
}));
vi.mock("./pages/experience/Experience", () => ({
  default: () => <div>Experience Page</div>,
}));
vi.mock("./pages/portfolio/Portfolio", () => ({
  default: () => <div>Portfolio Page</div>,
}));
vi.mock("./pages/contact/Contact", () => ({
  default: () => <div>Contact Page</div>,
}));
vi.mock("./pages/books/Books", () => ({
  default: () => <div>Books Page</div>,
}));
vi.mock("./pages/games/tetris/Tetris", () => ({
  default: () => <div>Tetris Page</div>,
}));
vi.mock("./pages/games/Games", () => ({
  default: () => <div>Games Page</div>,
}));
vi.mock("./pages/games/froggers-game/FroggersGame", () => ({
  default: () => <div>Froggers Page</div>,
}));
vi.mock("./pages/project/Project", () => ({
  default: () => <div>Project Page</div>,
}));
vi.mock("./pages/error/Error", () => ({
  default: () => <div>Error Page</div>,
}));

const renderRoute = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <RouterConfig />
    </MemoryRouter>,
  );

describe("RouterConfig", () => {
  it("renders Home on /", async () => {
    renderRoute("/");
    expect(await screen.findByText("Home Page")).toBeInTheDocument();
  });

  it("renders About on /about", async () => {
    renderRoute("/about");
    expect(await screen.findByText("About Page")).toBeInTheDocument();
  });

  it("renders Experience on /experience", async () => {
    renderRoute("/experience");
    expect(await screen.findByText("Experience Page")).toBeInTheDocument();
  });

  it("renders Portfolio on /portfolio", async () => {
    renderRoute("/portfolio");
    expect(await screen.findByText("Portfolio Page")).toBeInTheDocument();
  });

  it("renders Contact on /contact", async () => {
    renderRoute("/contact");
    expect(await screen.findByText("Contact Page")).toBeInTheDocument();
  });

  it("links to Books from Other projects", async () => {
    renderRoute("/other-projects");
    expect(await screen.findByRole("link", { name: "Books" })).toHaveAttribute(
      "href",
      "/books",
    );
  });

  it("renders Books on /books", async () => {
    renderRoute("/books");
    expect(await screen.findByText("Books Page")).toBeInTheDocument();
  });

  it("renders Tetris on /tetris", async () => {
    renderRoute("/tetris");
    expect(await screen.findByText("Tetris Page")).toBeInTheDocument();
  });

  it("renders Games on /games", async () => {
    renderRoute("/games");
    expect(await screen.findByText("Games Page")).toBeInTheDocument();
  });

  it("renders Froggers on /froggers", async () => {
    renderRoute("/froggers");
    expect(await screen.findByText("Froggers Page")).toBeInTheDocument();
  });

  it("keeps project links available outside the prototype route", async () => {
    renderRoute("/project/example");
    expect(await screen.findByText("Project Page")).toBeInTheDocument();
  });

  it("renders Error on unknown route", async () => {
    renderRoute("/some-nonexistent-path");
    expect(await screen.findByText("Error Page")).toBeInTheDocument();
  });
});
