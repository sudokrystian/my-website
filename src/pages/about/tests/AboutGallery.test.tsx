import { I18nextProvider } from "react-i18next";
import { createI18n } from "../../../i18n";
import { act, fireEvent, render, screen } from "@testing-library/react";
import AboutGallery from "../components/AboutGallery";

function renderGallery() {
  const { container } = render(
    <I18nextProvider i18n={createI18n("en")}>
      <AboutGallery />
    </I18nextProvider>,
  );
  const track = container.querySelector<HTMLElement>(".gallery-track")!;
  Object.defineProperty(track, "clientWidth", { value: 320 });
  track.scrollTo = vi.fn(({ left }: ScrollToOptions) => {
    fireEvent.scroll(track, { target: { scrollLeft: left } });
  }) as typeof track.scrollTo;
  return {
    track,
    images: () => Array.from(container.querySelectorAll("img")),
  };
}

it("only watches for the hunt after Kluska loads and disconnects on swipe", async () => {
  const observe = vi.fn();
  const disconnect = vi.fn();
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe = observe;
      disconnect = disconnect;
    },
  );
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
  const context = vi
    .spyOn(HTMLCanvasElement.prototype, "getContext")
    .mockReturnValue({
      setTransform: vi.fn(),
      clearRect: vi.fn(),
    } as unknown as CanvasRenderingContext2D);
  try {
    const { images, track } = renderGallery();
    expect(observe).not.toHaveBeenCalled();
    const [first] = images();
    first.decode = () => Promise.resolve();
    await act(async () => {
      fireEvent.load(first);
    });
    expect(observe).toHaveBeenCalledWith(
      document.querySelector(".kluska-hunt"),
    );
    fireEvent.scroll(track, { target: { scrollLeft: 320 } });
    expect(disconnect).toHaveBeenCalled();
  } finally {
    context.mockRestore();
    vi.unstubAllGlobals();
  }
});

it("waits for the first decode, then requests one neighbor at a time", async () => {
  const { images } = renderGallery();
  expect(images()).toHaveLength(1);
  const [first] = images();
  let finish!: () => void;
  first.decode = () =>
    new Promise<void>((resolve) => {
      finish = resolve;
    });
  fireEvent.load(first);
  expect(images()).toHaveLength(1);
  await act(async () => finish());
  expect(images()).toHaveLength(2);
  const second = images()[1];
  second.decode = () => Promise.resolve();
  await act(async () => {
    fireEvent.load(second);
  });
  expect(images()).toHaveLength(3);
  expect(images()[2].alt).toMatch(/cave/);
});

it("prioritizes an early swipe once the first photo has finished", async () => {
  const { track, images } = renderGallery();
  const [first] = images();
  fireEvent.scroll(track, { target: { scrollLeft: 635 } });
  expect(images()).toHaveLength(1);
  expect(screen.getByLabelText("Show photo 3")).toHaveAttribute(
    "aria-current",
    "true",
  );
  first.decode = () => Promise.resolve();
  await act(async () => {
    fireEvent.load(first);
  });
  expect(images()).toHaveLength(2);
  expect(screen.getByRole("img")).toHaveAccessibleName(/barrel/);
});

it("allows wrapping, keyboard navigation and direct selection after a failed first request", () => {
  renderGallery();
  fireEvent.error(screen.getByRole("img"));
  expect(screen.getByText("Photo unavailable")).toBeVisible();
  const previous = screen.getByLabelText("Previous picture");
  fireEvent.click(previous);
  expect(screen.getByRole("img")).toHaveAccessibleName(/cave/);
  fireEvent.keyDown(previous, { key: "ArrowRight" });
  expect(screen.getByLabelText("Show photo 1")).toHaveAttribute(
    "aria-current",
    "true",
  );
  fireEvent.click(screen.getByLabelText("Show photo 4"));
  expect(screen.getByRole("img")).toHaveAccessibleName(/Iceland/);
});
