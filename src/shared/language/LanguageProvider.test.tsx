import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "../../components/header/Header";
import LanguageProvider from "./LanguageProvider";
import { useLanguage } from "./language";

function CurrentPage() {
  const { pathname, search, hash } = useLocation();
  const { url } = useLanguage();
  const { t } = useTranslation("common");
  return (
    <>
      <p>{t("loading")}</p>
      <output>
        {pathname}
        {search}
        {hash}
      </output>
      <a href={url("/projects#books")}>Gallery</a>
    </>
  );
}

function visit(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <LanguageProvider>
        <Header />
        <CurrentPage />
      </LanguageProvider>
    </MemoryRouter>,
  );
}

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.removeItem("portfolio.language");
  document.documentElement.lang = "en";
});

it("keeps the page, query and section and remembers the selection", async () => {
  const user = userEvent.setup();
  const view = visit("/about?ref=cv#skills-div");
  expect(screen.getByText("Loading...")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "English" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await user.click(screen.getByRole("button", { name: "Polski" }));
  expect(screen.getByRole("status")).toHaveTextContent(
    "/about?ref=cv&lang=pl#skills-div",
  );
  expect(document.documentElement.lang).toBe("pl");
  expect(screen.getByText("Wczytywanie…")).toBeInTheDocument();
  expect(screen.getByText("Gallery")).toHaveAttribute(
    "href",
    "/projects?lang=pl#books",
  );
  view.unmount();
  visit("/");
  expect(screen.getByText("Wczytywanie…")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Polski" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await user.click(screen.getByRole("link", { name: "Doświadczenie" }));
  expect(screen.getByRole("status")).toHaveTextContent("/experience?lang=pl");
  await user.click(screen.getByRole("button", { name: "English" }));
  expect(document.documentElement.lang).toBe("en");
  expect(screen.getByText("Loading...")).toBeInTheDocument();
  expect(screen.getByText("Gallery")).toHaveAttribute(
    "href",
    "/projects#books",
  );
});

it("prefers an explicit language over storage and ignores unsupported codes", () => {
  localStorage.setItem("portfolio.language", "pl");
  const view = visit("/?lang=xx");
  expect(screen.getByText("Wczytywanie…")).toBeInTheDocument();
  view.unmount();
  visit("/?lang=en");
  expect(screen.getByText("Loading...")).toBeInTheDocument();
});

it("honors explicit links even when storage is disabled", async () => {
  const denied = () => {
    throw new DOMException("Storage denied", "SecurityError");
  };
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(denied);
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(denied);
  const user = userEvent.setup();
  visit("/projects?lang=pl");
  const toggle = screen.getByLabelText("Otwórz menu");
  toggle.style.display = "flex";
  await user.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  await user.click(screen.getByRole("button", { name: "English" }));
  expect(screen.getByLabelText("Open menu")).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  expect(screen.getByText("Projects")).toHaveAttribute("aria-current", "page");
});
