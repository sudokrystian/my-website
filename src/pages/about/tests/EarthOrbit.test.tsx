import { render } from "@testing-library/react";
import EarthOrbit from "../components/EarthOrbit";
import { startEarth } from "../motion/earth";

vi.mock("../motion/earth", () => ({ startEarth: vi.fn() }));

it("loads on demand, respects reduced motion and pauses outside the viewport", () => {
  const earth = { play: vi.fn(), dispose: vi.fn() };
  vi.mocked(startEarth).mockReturnValue(earth);
  const motion = Object.assign(new EventTarget(), { matches: true });
  let visibility!: (visible: boolean) => void;
  vi.stubGlobal("matchMedia", () => motion);
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        visibility = (isIntersecting) => callback([{ isIntersecting }]);
      }
      observe() {}
      disconnect() {}
    },
  );
  try {
    const { container, unmount } = render(<EarthOrbit />);
    visibility(true);
    expect(startEarth).not.toHaveBeenCalled();
    motion.matches = false;
    motion.dispatchEvent(new Event("change"));
    expect(earth.play).toHaveBeenLastCalledWith(true);
    expect(container.querySelector(".earth-surface")).toHaveClass("in-orbit");
    visibility(false);
    expect(earth.play).toHaveBeenLastCalledWith(false);
    visibility(true);
    expect(startEarth).toHaveBeenCalledTimes(1);
    const canvas = container.querySelector("canvas")!;
    const loss = new Event("webglcontextlost", { cancelable: true });
    canvas.dispatchEvent(loss);
    expect(loss.defaultPrevented).toBe(true);
    expect(canvas).not.toBeVisible();
    expect(earth.dispose).toHaveBeenCalledOnce();
    canvas.dispatchEvent(new Event("webglcontextrestored"));
    expect(canvas).toBeVisible();
    expect(startEarth).toHaveBeenCalledTimes(2);
    unmount();
    expect(earth.dispose).toHaveBeenCalledTimes(2);
  } finally {
    vi.unstubAllGlobals();
  }
});
