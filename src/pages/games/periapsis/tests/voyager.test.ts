import { dt } from "../game/physics";
import { createVoyager, recordGlint } from "../rendering/voyager";
import { hitsVoyager, voyagerPosition } from "../game/voyager";

it("flashes at the signal and again across Neptune unless motion is reduced", () => {
  const glint = (seconds: number, reduced = false) =>
    recordGlint(Math.round(seconds / dt), reduced);
  expect(glint(13.5, true)).toBeGreaterThan(0.99);
  expect(glint(15.5)).toBeLessThan(0.01);
  expect(glint(17.5)).toBeGreaterThan(0.99);
  expect(glint(17.5, true)).toBeLessThan(0.01);
  expect(glint(21.5)).toBeGreaterThan(0.99);
});

it("hits the moving dish between ticks but spares the antenna tips", () => {
  const tick = Math.round(17.5 / dt);
  const { x, y } = voyagerPosition(tick)!;
  expect(hitsVoyager({ x: x - 60, y }, { x: x + 60, y }, tick)).toBe(true);
  const tip = { x: x + 45, y };
  expect(hitsVoyager(tip, tip, tick)).toBe(false);
  expect(hitsVoyager({ x, y }, { x, y }, 0)).toBe(false);
  expect(hitsVoyager({ x, y }, { x, y }, tick * 2)).toBe(false);
});

it("transmits once per flight, respects mute and stops on pause", () => {
  const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
  const pause = vi
    .spyOn(HTMLMediaElement.prototype, "pause")
    .mockImplementation(() => {});
  try {
    const voyager = createVoyager();
    const pass = () => {
      for (let tick = 1; tick <= 60 / dt; tick++) voyager.tick(tick);
    };
    voyager.mute(true);
    pass();
    expect(play).not.toHaveBeenCalled();
    voyager.mute(false);
    pass();
    expect(play).toHaveBeenCalledOnce();
    voyager.silence();
    expect(pause).toHaveBeenCalledOnce();
    pass();
    expect(play).toHaveBeenCalledTimes(2);
  } finally {
    play.mockRestore();
    pause.mockRestore();
  }
});
