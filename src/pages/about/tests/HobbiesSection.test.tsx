import { I18nextProvider } from "react-i18next";
import { createI18n } from "../../../i18n";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import HobbiesSection from "../components/HobbiesSection";

it("previews without selecting and toggles with keyboard and clicks", async () => {
  const user = userEvent.setup();
  render(
    <I18nextProvider i18n={createI18n("en")}>
      <HobbiesSection />
    </I18nextProvider>,
  );
  const music = screen.getByRole("button", { name: /Music/ });
  await user.hover(music);
  await user.tab();
  expect(music).toHaveFocus();
  expect(music).toHaveAttribute("aria-pressed", "false");
  await user.keyboard(" ");
  expect(music).toHaveAttribute("aria-pressed", "true");
  await user.tab();
  await user.keyboard("{Enter}");
  expect(screen.getByRole("status")).toHaveTextContent("2 / 8");
  await user.click(music);
  expect(music).toHaveAttribute("aria-pressed", "false");
  expect(screen.getByRole("status")).toHaveTextContent("1 / 8");
});

it("celebrates all eight constellations and lets a visitor play again", async () => {
  const user = userEvent.setup();
  render(
    <I18nextProvider i18n={createI18n("en")}>
      <HobbiesSection />
    </I18nextProvider>,
  );
  const cards = screen.getAllByRole("button");
  for (const card of cards) await user.click(card);
  const progress = screen.getByRole("status");
  expect(progress).toHaveTextContent("All constellations lit!");
  await user.click(cards[0]);
  expect(progress).toHaveTextContent("7 / 8");
  await user.click(cards[0]);
  expect(progress).toHaveTextContent("All constellations lit!");
});
