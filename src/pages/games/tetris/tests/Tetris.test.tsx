import { I18nextProvider } from "react-i18next";
import { createI18n, type Language } from "../../../../i18n";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Tetris from "../Tetris";
import { randomTetromino, TETROMINOS } from "../tetrisHelpers";

vi.mock("../../../../components/page-meta/PageMeta", () => ({
  default: () => null,
}));
vi.mock("../tetrisHelpers", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../tetrisHelpers")>()),
  randomTetromino: vi.fn(),
}));

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.mocked(randomTetromino).mockReset();
});

function renderTetris(language: Language = "en") {
  return render(
    <MemoryRouter>
      <I18nextProvider i18n={createI18n(language)}>
        <Tetris />
      </I18nextProvider>
    </MemoryRouter>,
  );
}

it("localizes the preview, controls and pause state in Polish", () => {
  vi.useFakeTimers();
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  vi.mocked(randomTetromino).mockReturnValue(TETROMINOS[1]);
  renderTetris("pl");
  expect(screen.getByRole("img", { name: "Następny klocek: O" })).toBeVisible();
  expect(screen.getByRole("button", { name: "Zrzuć" })).toHaveTextContent(
    "Spacja",
  );
  fireEvent.click(screen.getByRole("button", { name: "Pauza" }));
  expect(screen.getByRole("status")).toHaveTextContent("Pauza");
  expect(screen.getByTitle("Wznów (P)")).toBeEnabled();
});

function dropAt(offset: number) {
  for (let i = 0; i < Math.abs(offset); i++) {
    fireEvent.keyDown(window, {
      key: offset < 0 ? "ArrowLeft" : "ArrowRight",
    });
  }
  fireEvent.click(screen.getByRole("button", { name: "Hard drop" }));
  act(() => vi.advanceTimersByTime(0));
}

it("plays the previewed pieces, counts cleared lines and resets on restart", () => {
  vi.useFakeTimers();
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  const [bar, square, tee] = TETROMINOS;
  vi.mocked(randomTetromino)
    .mockReturnValueOnce(bar)
    .mockReturnValueOnce(bar)
    .mockReturnValue(square);

  renderTetris();

  // Two bars and a square fill the bottom row.
  expect(screen.getByRole("img", { name: "Next piece: I" })).toBeVisible();
  dropAt(-3);
  expect(screen.getByRole("img", { name: "Next piece: O" })).toBeVisible();
  dropAt(1);
  dropAt(5);
  const counters = screen.getByRole("group", { name: "Game stats" });
  expect(counters).toHaveTextContent(/Score\s*100\s*Lines\s*1\s*Level\s*1/);

  for (let i = 0; i < 10; i++) dropAt(0);
  vi.mocked(randomTetromino).mockReturnValue(tee);
  fireEvent.click(screen.getByRole("button", { name: "Restart" }));
  expect(counters).toHaveTextContent(/Score\s*0\s*Lines\s*0\s*Level\s*1/);
  expect(screen.getByRole("img", { name: "Next piece: T" })).toBeVisible();
});

it("speeds up after ten lines and restores the original speed on restart", () => {
  vi.useFakeTimers();
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  vi.mocked(randomTetromino).mockReturnValue(TETROMINOS[1]);
  const { container } = renderTetris();
  const counters = screen.getByRole("group", { name: "Game stats" });

  // Five squares fill two rows at a time.
  for (let pair = 0; pair < 5; pair++) {
    for (const offset of [-3, -1, 1, 3, 5]) dropAt(offset);
  }
  expect(counters).toHaveTextContent(/Score\s*1000\s*Lines\s*10\s*Level\s*2/);

  function expectFirstDropAfter(ms: number) {
    const firstRow = () =>
      container.querySelector(".tetris-board .block:nth-child(-n+10)");
    act(() => vi.advanceTimersByTime(ms - 1));
    expect(firstRow()).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1));
    expect(firstRow()).toBeNull();
  }
  expectFirstDropAfter(450);
  for (let i = 0; i < 10; i++) dropAt(0);
  fireEvent.click(screen.getByRole("button", { name: "Restart" }));
  expect(counters).toHaveTextContent(/Score\s*0\s*Lines\s*0\s*Level\s*1/);
  expectFirstDropAfter(500);
});

it("freezes the board during a break and resumes without catching up", () => {
  vi.useFakeTimers();
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  vi.mocked(randomTetromino).mockReturnValue(TETROMINOS[2]);
  const { container } = renderTetris();
  const blocks = () =>
    Array.from(container.querySelectorAll(".tetris-board > div")).flatMap(
      (cell, index) => (cell.classList.contains("block") ? [index] : []),
    );
  act(() => vi.advanceTimersByTime(500));
  const before = blocks();
  fireEvent.keyDown(window, { key: "p" });
  fireEvent.keyDown(window, { key: "p", repeat: true });
  expect(screen.getByText("Paused")).toBeVisible();
  expect(screen.getByRole("button", { name: "Hard drop" })).toBeDisabled();
  for (const key of ["ArrowRight", "ArrowUp", "ArrowDown", " "]) {
    fireEvent.keyDown(window, { key });
  }
  act(() => vi.advanceTimersByTime(600000));
  expect(blocks()).toEqual(before);
  fireEvent.click(screen.getByText("Resume", { selector: "button" }));
  act(() => vi.advanceTimersByTime(499));
  expect(blocks()).toEqual(before);
  act(() => vi.advanceTimersByTime(1));
  expect(blocks()).toEqual(before.map((index) => index + 10));
  fireEvent.click(screen.getByRole("button", { name: "Pause" }));
  fireEvent.keyDown(window, { key: "P" });
  expect(screen.queryByText("Paused")).toBeNull();
});
