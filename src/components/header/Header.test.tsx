import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Header from "./Header";
import LanguageProvider from "../../shared/language/LanguageProvider";

vi.mock("../../assets/x.svg?react", () => ({
  default: (props: React.SVGProps<SVGSVGElement>) => (
    <svg data-testid="close-icon" {...props} />
  ),
}));
vi.mock("../../assets/menu.svg?react", () => ({
  default: (props: React.SVGProps<SVGSVGElement>) => (
    <svg data-testid="menu-icon" {...props} />
  ),
}));
vi.mock("../../assets/logo/SK_LOGO-02.svg", () => ({
  default: "logo.svg",
}));

const renderHeader = (path = "/") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <LanguageProvider>
        <Header />
      </LanguageProvider>
    </MemoryRouter>,
  );

describe("Header", () => {
  it("renders all navigation links", () => {
    renderHeader();
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("About")).toBeInTheDocument();
    expect(screen.getByText("Work experience")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute(
      "href",
      "/projects",
    );
    expect(screen.getByRole("link", { name: "Games" })).toHaveAttribute(
      "href",
      "/games",
    );
    expect(screen.getByText("Contact")).toBeInTheDocument();
  });

  it("links the logo to the homepage", () => {
    renderHeader();
    expect(
      screen.getByRole("link", { name: "sudokrystian home" }),
    ).toHaveAttribute("href", "/");
  });

  it.each([
    ["/projects", "Projects"],
    ["/books", "Projects"],
    ["/project/2", "Projects"],
    ["/froggers", "Games"],
    ["/experience", "Work experience"],
  ])("highlights the current section for %s", (path, title) => {
    renderHeader(path);
    expect(screen.getByRole("link", { name: title })).toHaveClass(
      "active-link",
    );
    expect(document.querySelectorAll(".active-link")).toHaveLength(1);
  });

  it("closes on Escape and returns focus to the toggle", async () => {
    const user = userEvent.setup();
    renderHeader();
    const toggle = screen.getByLabelText("Open menu");
    // jsdom does not apply the mobile media query.
    toggle.style.display = "flex";
    await user.click(toggle);
    await user.tab();
    expect(screen.getByText("Home")).toHaveFocus();
    await user.keyboard("{Escape}");
    expect(toggle).toHaveFocus();
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  it("closes after navigation and on outside clicks", async () => {
    const user = userEvent.setup();
    renderHeader();
    const toggle = screen.getByLabelText("Open menu");
    await user.click(toggle);
    await user.click(screen.getByText("Games"));
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText("Games")).toHaveAttribute("aria-current", "page");
    await user.click(toggle);
    await user.click(document.body);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  it("toggles mobile menu on click", async () => {
    const user = userEvent.setup();
    renderHeader();
    const navOptions = document.querySelector(".nav-options");
    expect(navOptions).not.toHaveClass("active");

    const menuToggle = screen.getByLabelText("Open menu");
    await user.click(menuToggle);
    expect(document.querySelector(".nav-options")).toHaveClass("active");
    expect(menuToggle).toHaveAttribute("aria-expanded", "true");
  });
});
