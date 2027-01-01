import { fowlWeather } from "../game/course";
import { bindWindAudio } from "../game/windAudio";
import { launch, step } from "../game/physics";

it("plays once per live storm entry and stays silent through prediction and mute", async () => {
  const effects = new Audio();
  const events = new AbortController();
  const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
  const pause = vi
    .spyOn(HTMLMediaElement.prototype, "pause")
    .mockImplementation(() => {});
  try {
    const { wind } = fowlWeather;
    const audio = bindWindAudio(wind, effects, events.signal);
    await vi.dynamicImportSettled();
    const outside = { x: -140, y: -1 };
    const inside = { x: -140, y: 1 };
    const forecast = {
      ...launch(1.32, 0.93, undefined, wind),
      ...outside,
      vy: 200,
    };
    step(forecast);
    expect(forecast.y).toBeGreaterThan(0);
    expect(play).not.toHaveBeenCalled();
    audio.cross(outside, inside);
    audio.cross(inside, inside);
    audio.cross(inside, outside);
    expect(play).toHaveBeenCalledTimes(1);
    effects.muted = true;
    effects.dispatchEvent(new Event("volumechange"));
    expect(pause).toHaveBeenCalled();
    audio.cross(outside, inside);
    effects.muted = false;
    audio.cross(inside, inside);
    expect(play).toHaveBeenCalledTimes(1);
    audio.cross(outside, inside);
    expect(play).toHaveBeenCalledTimes(2);
  } finally {
    events.abort();
    play.mockRestore();
    pause.mockRestore();
  }
});
