import { windStrength, type Wind } from "./physics";

type Point = { x: number; y: number };

export function bindWindAudio(
  wind: Wind,
  effects: HTMLAudioElement,
  signal: AbortSignal,
) {
  const clip = new Audio();
  clip.volume = 0.45;
  effects.addEventListener(
    "volumechange",
    () => {
      if (effects.muted) clip.pause();
    },
    { signal },
  );
  void import("../assets/sounds/neptune-wind.mp3")
    .then(({ default: url }) => {
      if (!signal.aborted) clip.src = url;
    })
    .catch(() => {});

  function inside({ x, y }: Point) {
    return windStrength(wind, Math.hypot(x, y), Math.atan2(y, x)) > 0;
  }

  return {
    silence: () => clip.pause(),
    cross(before: Point, after: Point) {
      if (effects.muted || !clip.src || !inside(after) || inside(before))
        return;
      clip.currentTime = 0;
      void clip.play().catch(() => {});
    },
  };
}
