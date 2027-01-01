import { render } from "@testing-library/react";
import { StrictMode } from "react";
import { HelmetProvider } from "react-helmet-async";
import html from "../../../index.html?raw";
import PageMeta from "./PageMeta";

vi.unmock("./PageMeta");

it("replaces the static defaults once and restores them on unmount", () => {
  const template = new DOMParser().parseFromString(html, "text/html");
  const selector =
    'title, meta[name="description"], meta[property="og:title"], meta[property="og:description"]';
  const defaults = Array.from(template.head.querySelectorAll(selector));
  document.head.append(...defaults);
  const page = (title: string, description: string) => (
    <StrictMode>
      <HelmetProvider>
        <PageMeta title={title} description={description} />
      </HelmetProvider>
    </StrictMode>
  );
  try {
    const view = render(page("About", "English description"));
    expect(document.head.querySelectorAll(selector)).toHaveLength(4);
    view.rerender(page("O mnie", "Polski opis"));
    expect(document.head.querySelectorAll(selector)).toHaveLength(4);
    expect(document.title).toBe("O mnie — Krystian Gołuch");
    expect(
      document.head.querySelector('meta[property="og:title"]'),
    ).toHaveAttribute("content", document.title);
    for (const tag of [
      'meta[name="description"]',
      'meta[property="og:description"]',
    ]) {
      expect(document.head.querySelector(tag)).toHaveAttribute(
        "content",
        "Polski opis",
      );
    }
    view.unmount();
    expect(Array.from(document.head.querySelectorAll(selector))).toEqual(
      defaults,
    );
  } finally {
    defaults.forEach((element) => element.remove());
  }
});
