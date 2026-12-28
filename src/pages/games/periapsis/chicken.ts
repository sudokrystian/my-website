import { dt } from "./physics";
import sprite from "./astronaut.webp";

const flightTicks = Math.round(8 / dt);
const gapTicks = Math.round(3 / dt);
const lanes = [0.32, 0.68];

// Only the call time varies. Keep it away from both screen edges.
export function crossing(pass = 0) {
  return {
    pass,
    tick: 0,
    callAt: Math.round((0.2 + Math.random() * 0.6) * flightTicks),
  };
}

export function tickChicken(state: ReturnType<typeof crossing>) {
  state.tick++;
  if (state.tick === flightTicks + gapTicks) {
    Object.assign(state, crossing(state.pass + 1));
  }
  return state.tick === state.callAt;
}

export function chickenPosition(state: ReturnType<typeof crossing>) {
  if (state.tick >= flightTicks) return null;
  return {
    progress: state.tick / flightTicks,
    lane: lanes[state.pass % lanes.length],
  };
}

export function createChicken(sound: HTMLAudioElement) {
  const image = new Image();
  image.src = sprite;
  let state = crossing();
  sound.volume = 0.65;
  function silence() {
    sound.pause();
    sound.currentTime = 0;
  }
  return {
    silence,
    reset() {
      silence();
      state = crossing();
    },
    tick() {
      if (tickChicken(state) && !sound.muted) {
        sound.currentTime = 0;
        void sound.play().catch(() => {
          // Browser audio restrictions must not interrupt the flight.
        });
      }
    },
    draw(c: CanvasRenderingContext2D, width: number, height: number) {
      const position = chickenPosition(state);
      if (!position || !image.naturalWidth) return;
      const { progress, lane } = position;
      const size = Math.max(52, Math.min(height * 0.11, 126));
      c.save();
      c.translate((progress - 0.5) * (width + size), (lane - 0.5) * height);
      c.rotate(0.28 * Math.sin(progress * Math.PI * 4));
      c.drawImage(image, -size / 2, -size / 2, size, size);
      c.restore();
    },
  };
}
