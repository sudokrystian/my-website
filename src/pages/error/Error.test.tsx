import { render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { createI18n } from "../../i18n";
import Error from "./Error";

it.each([
  ["en", "Error, website doesn't exist"],
  ["pl", "Nie znaleziono strony."],
] as const)("renders the %s not-found heading", (language, message) => {
  render(
    <I18nextProvider i18n={createI18n(language)}>
      <Error />
    </I18nextProvider>,
  );
  expect(
    screen.getByRole("heading", { level: 1, name: message }),
  ).toBeVisible();
});
