import { dt } from "./physics";
import sprite from "../assets/images/astronaut.webp";

const flightTicks = Math.round(8 / dt);
const gapTicks = Math.round(3 / dt);
const cycleTicks = flightTicks + gapTicks;
const crossingSpeed = 220;
const halfPath = (crossingSpeed * flightTicks * dt) / 2;
const courseEdge = 280;
const lanes = [-234, 178];
const size = 90;
const hitRadius = 32; // Suit and helmet only. Wings and feet are safe.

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
  if (state.tick === cycleTicks) {
    Object.assign(state, crossing(state.pass + 1));
  }
  return state.tick === state.callAt;
}

type Point = { x: number; y: number };

export function chickenPosition(
  state: ReturnType<typeof crossing>,
  halfWidth: number,
  ahead = 0,
) {
  const ticks = state.tick + ahead;
  const tick = ticks % cycleTicks;
  if (tick >= flightTicks) return null;
  const pass = state.pass + Math.floor(ticks / cycleTicks);
  const progress = tick / flightTicks;
  // Keep the crossing through the gates identical on every screen. Only
  // stretch the approach and departure to reach the edges in eight seconds.
  const x = (progress * 2 - 1) * halfPath;
  const edge = Math.max(0, Math.abs(x) - courseEdge) / (halfPath - courseEdge);
  return {
    x:
      x +
      Math.sign(x) *
        edge *
        (Math.max(courseEdge, halfWidth + size / 2) - halfPath),
    y: lanes[pass % lanes.length],
    progress,
  };
}

// Test relative motion over the tick so a fast ship cannot tunnel through.
export function hitsChicken(
  from: Point,
  to: Point,
  start: Point | null,
  end: Point | null,
) {
  if (!start || !end) return false;
  const x = from.x - start.x,
    y = from.y - start.y;
  const dx = to.x - end.x - x,
    dy = to.y - end.y - y;
  const length2 = dx * dx + dy * dy;
  const t = length2
    ? Math.max(0, Math.min(1, -(x * dx + y * dy) / length2))
    : 0;
  return Math.hypot(x + t * dx, y + t * dy) <= hitRadius;
}
export function createChicken(
  squawk: HTMLAudioElement,
  impact: HTMLAudioElement,
) {
  const image = new Image();
  image.src = sprite;
  let state = crossing();
  squawk.volume = impact.volume = 0.65;
  function silence() {
    for (const clip of [squawk, impact]) {
      clip.pause();
      clip.currentTime = 0;
    }
  }
  function play(clip: HTMLAudioElement) {
    silence();
    if (clip.muted) return;
    void clip.play().catch(() => {
      // Browser audio restrictions must not interrupt the flight.
    });
  }
  return {
    silence,
    impact: () => play(impact),
    reset() {
      silence();
      state = crossing();
    },
    position(halfWidth: number, ahead = 0) {
      return chickenPosition(state, halfWidth, ahead);
    },
    tick() {
      if (tickChicken(state)) play(squawk);
    },
    draw(c: CanvasRenderingContext2D, halfWidth: number) {
      const position = chickenPosition(state, halfWidth);
      if (!position || !image.naturalWidth) return;
      const { progress, x, y } = position;

      c.save();
      c.translate(x, y);
      c.rotate(0.28 * Math.sin(progress * Math.PI * 4));
      c.drawImage(image, -size / 2, -size / 2, size, size);
      c.restore();
    },
  };
}
