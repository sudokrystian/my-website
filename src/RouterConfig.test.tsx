import { act, render, screen } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import RouterConfig from "./RouterConfig";
import LanguageProvider from "./shared/language/LanguageProvider";

vi.mock("./pages/projects/motion/projectField", () => ({
  revealFossil: vi.fn(),
  startProjectField: vi.fn(),
}));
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
vi.mock("./pages/contact/Contact", () => ({
  default: () => <div>Contact Page</div>,
}));
vi.mock("./pages/games/tetris/Tetris", () => ({
  default: () => <div>Tetris Page</div>,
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

function CurrentRoute() {
  const { pathname, hash } = useLocation();
  return (
    <output>
      {pathname}
      {hash}
    </output>
  );
}

async function renderRoute(path: string) {
  const view = render(
    <MemoryRouter initialEntries={[path]}>
      <LanguageProvider>
        <RouterConfig />
      </LanguageProvider>
      <CurrentRoute />
    </MemoryRouter>,
  );

  // Let React commit the lazy route before the query timeout starts.
  await act(async () => {
    await vi.dynamicImportSettled();
  });
  return view;
}

describe("RouterConfig", () => {
  it("renders Home on /", async () => {
    await renderRoute("/");
    expect(await screen.findByText("Home Page")).toBeInTheDocument();
  });

  it("renders About on /about", async () => {
    await renderRoute("/about");
    expect(await screen.findByText("About Page")).toBeInTheDocument();
  });

  it("renders Experience on /experience", async () => {
    await renderRoute("/experience");
    expect(await screen.findByText("Experience Page")).toBeInTheDocument();
  });

  it.each(["/projects", "/portfolio"])(
    "shows software and books from %s",
    async (path) => {
      await renderRoute(path);
      expect(
        await screen.findByRole("heading", { name: "Projects" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("status")).toHaveTextContent("/projects");
      expect(
        screen.getByRole("link", { name: "My book Island of Peace" }),
      ).toHaveAttribute("href", "/books");
      expect(screen.getByAltText("MovieToo").closest("a")).toHaveAttribute(
        "href",
        "/project/1",
      );
    },
  );

  it("renders Contact on /contact", async () => {
    await renderRoute("/contact");
    expect(await screen.findByText("Contact Page")).toBeInTheDocument();
  });

  it.each([
    ["/other-projects", "/projects#books", "My book Island of Peace"],
    ["/projects#project-0", "/projects#project-0", "Star Wars game"],
  ])("returns %s to its gallery entry", async (path, destination, name) => {
    const scroll = vi.fn();
    const original = HTMLElement.prototype.scrollIntoView;
    HTMLElement.prototype.scrollIntoView = scroll;
    try {
      await renderRoute(path);
      const entry = await screen.findByRole("link", { name });
      expect(screen.getByRole("status")).toHaveTextContent(destination);
      expect(scroll.mock.contexts).toContain(entry);
      expect(entry).toHaveFocus();
    } finally {
      HTMLElement.prototype.scrollIntoView = original;
    }
  });

  it("links the book to both formats and back to its gallery banner", async () => {
    const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    try {
      await renderRoute("/books");
      expect(
        await screen.findByRole("heading", { name: "Island of Peace" }),
      ).toBeVisible();
      expect(
        screen.getByRole("link", { name: "Back to projects" }),
      ).toHaveAttribute("href", "/projects#books");
      expect(
        screen.getByRole("link", { name: /Download PDF/ }),
      ).toHaveAttribute("href", expect.stringMatching(/\.pdf$/));
      expect(
        screen.getByRole("link", { name: /Download EPUB/ }),
      ).toHaveAttribute("href", expect.stringMatching(/\.epub$/));
    } finally {
      scroll.mockRestore();
    }
  });

  it("renders Tetris on /tetris", async () => {
    await renderRoute("/tetris");
    expect(await screen.findByText("Tetris Page")).toBeInTheDocument();
  });

  it("renders Games on /games", async () => {
    await renderRoute("/games");
    expect(await screen.findByRole("heading", { name: "Games" })).toBeVisible();
    expect(screen.getByRole("link", { name: /Thrust Away!/ })).toHaveAttribute(
      "href",
      "/thrust-away",
    );
    expect(screen.getByRole("link", { name: /Tetris/ })).toHaveAttribute(
      "href",
      "/tetris",
    );
    expect(
      screen.getByRole("link", { name: /Froggers.*Desktop only/ }),
    ).toHaveAttribute("href", "/froggers");
    expect(screen.getAllByRole("link")).toHaveLength(3);
  });

  it("renders Froggers on /froggers", async () => {
    await renderRoute("/froggers");
    expect(await screen.findByText("Froggers Page")).toBeInTheDocument();
  });

  it("explains desktop-only support on the card and direct Froggers route", async () => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query.includes("pointer: coarse"),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    try {
      const gallery = await renderRoute("/games");
      expect(await screen.findByText("Desktop only")).toBeVisible();
      expect(screen.queryByRole("link", { name: /Froggers/ })).toBeNull();
      expect(screen.getAllByText("Desktop & mobile")).toHaveLength(2);
      gallery.unmount();

      await renderRoute("/froggers");
      expect(
        await screen.findByRole("link", { name: "Back to Games" }),
      ).toHaveAttribute("href", "/games");
      expect(screen.queryByText("Froggers Page")).toBeNull();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("keeps project links available outside the prototype route", async () => {
    await renderRoute("/project/example");
    expect(await screen.findByText("Project Page")).toBeInTheDocument();
  });

  it("renders Error on unknown route", async () => {
    await renderRoute("/some-nonexistent-path");
    expect(await screen.findByText("Error Page")).toBeInTheDocument();
  });
});
