import { dt, launch, radius, step } from "./physics";
import type { Course } from "./course";
import { drawFeathers } from "../rendering/feathers";
import { captainFrame, drawCharge, drawSpit } from "../rendering/spitfire";
import { fireTick, puffStart, shoot, spitRadius, type Shot } from "./spitfire";
import {
  createChickenSprite,
  frames,
  wingbeatSeconds,
} from "../rendering/chickenSprite";

const ticksPerFrame = Math.round(wingbeatSeconds / (frames * dt));

const flightTicks = Math.round(8 / dt);
const gapTicks = Math.round(3 / dt);
const cycleTicks = flightTicks + gapTicks;
const flockTicks = Math.round(16 / dt);
const diveTicks = Math.round(3 / dt);
const diveStart = Math.round(4 / dt);
const diveInterval = flockTicks / 2;
const timeSinceImpact = (tick: number) =>
  (tick % diveInterval) - diveStart - diveTicks;
const crossingSpeed = 220;
const courseEdge = 280;
const lanes = [-234, 178];
const size = 90;
const hitRadius = 32; // Suit and helmet only. Wings and feet are safe.
const approachTicks = Math.round(2.5 / dt);

// Sample once so drawing, collision checks and the six-second forecast all
// follow exactly the same gravity and drag without re-integrating each frame.
export function jupiterDives(course: Course) {
  function fall(x: number, y: number, vx: number, vy: number) {
    const bird = {
      ...launch(course.gravityScale, course.insertionSpeed, course.atmosphere),
      x,
      y,
      vx,
      vy,
    };
    const path = [];
    let wingFrame = 0;
    for (let tick = 0; tick <= flightTicks; tick++) {
      const { x, y, vx, vy } = bird;
      path.push({ x, y, vx, vy, wingFrame });
      const clearance = Math.hypot(x, y) - radius - hitRadius;
      if (clearance <= 0) return path;
      const panic = Math.max(0, 1 - clearance / 135);
      wingFrame += (1 + 2.5 * panic) / ticksPerFrame;
      step(bird);
    }
    throw new Error("Jupiter chicken missed the planet");
  }
  return lanes.map((y) => fall(-560, y, 140, 0));
}
type Dives = ReturnType<typeof jupiterDives>;

// Squawk near the gates, where even a portrait viewport can see the bird.
export function crossing(
  pass = 0,
  pattern: Course["chickens"] = "crossing",
  dives?: Dives,
) {
  return {
    pass,
    pattern,
    dives,
    tick: 0,
    callAt: Math.round(flightTicks / 2 + (Math.random() * 2 - 1) / dt),
  };
}

export function tickChicken(state: ReturnType<typeof crossing>) {
  if (state.dives && state.pass >= state.dives.length) return false;
  state.tick++;
  if (state.tick === (state.pattern === "flock" ? flockTicks : cycleTicks)) {
    Object.assign(state, crossing(state.pass + 1, state.pattern, state.dives));
  }
  return state.pattern === "spitfire"
    ? state.tick === puffStart
    : state.tick === state.callAt;
}

type Point = { x: number; y: number };

export function chickenPosition(
  state: ReturnType<typeof crossing>,
  halfWidth: number,
  ahead = 0,
) {
  const ticks = state.tick + ahead;
  const flock = state.pattern === "flock";
  const tick = ticks % (flock ? flockTicks : cycleTicks);
  if (tick >= flightTicks) return null;
  const pass = state.pass + Math.floor(ticks / cycleTicks);
  const progress = tick / flightTicks;
  if (state.dives) {
    const path = state.dives[pass];
    if (!path) return null;
    const age = tick - approachTicks;
    if (age >= 0) {
      const point = path[age];
      return point ? { x: point.x, y: point.y, progress } : null;
    }
    // Extend the incoming tangent offscreen without changing its entry speed.
    const { x, y, vx } = path[0];
    const extra = Math.max(
      0,
      halfWidth + size / 2 + x - vx * approachTicks * dt,
    );
    return {
      x: x + vx * age * dt - extra * (age / approachTicks) ** 2,
      y,
      progress,
    };
  }
  // Narrow screens crop the flight instead of compressing its first and last
  // seconds. Extra-wide views need a smooth extension beyond the gates.
  // Keep the entire wind-up visible on narrow screens.
  const captain = state.pattern === "spitfire";
  const halfPath = ((captain ? 150 : crossingSpeed) * flightTicks * dt) / 2;
  const x = (captain ? 1 - progress * 2 : progress * 2 - 1) * halfPath;
  const edge = Math.max(0, Math.abs(x) - courseEdge) / (halfPath - courseEdge);
  const extra = Math.max(0, halfWidth + size / 2 - halfPath);
  return {
    x: x + Math.sign(x) * extra * edge ** 2,
    y: captain
      ? pass % 2
        ? 150
        : -180
      : flock
        ? -126
        : lanes[pass % lanes.length],
    progress,
  };
}

// One dive per half-cycle. The suit touches Saturn at 7s and 15s.
export function divePosition(ticks: number) {
  const tick = ticks % flockTicks;
  const age = (tick % diveInterval) - diveStart;
  if (age < 0 || age > diveTicks) return null;
  const side = tick < diveInterval ? 1 : -1;
  const progress = age / diveTicks;
  const distance = radius + hitRadius + (1 - progress) * 510;
  return { x: side * 0.8 * distance, y: -0.6 * distance, progress };
}

// Test relative motion over the tick so a fast ship cannot tunnel through.
export function hitsChicken(
  from: Point,
  to: Point,
  start: Point | null,
  end: Point | null,
  collisionRadius = hitRadius,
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
  return Math.hypot(x + t * dx, y + t * dy) <= collisionRadius;
}
export function createChicken(
  squawk: HTMLAudioElement,
  impact: HTMLAudioElement,
  pattern: Course["chickens"] = "crossing",
  dives?: Dives,
) {
  const captain = pattern === "spitfire";
  let shot: Shot | undefined;
  let aim = 0;
  const { drawSprite } = createChickenSprite(captain ? 108 : size, captain);
  let state = crossing(0, pattern, dives);
  const flock = pattern === "flock";
  function drawBird(
    c: CanvasRenderingContext2D,
    position: ReturnType<typeof chickenPosition>,
    reducedMotion: boolean,
    diving = false,
  ) {
    if (!position) return;
    const { progress, x } = position;
    const angle = diving
      ? Math.sign(x) * progress * Math.PI * 3
      : 0.28 * Math.sin(progress * Math.PI * 4);
    // Keep the diving bird half a wingbeat behind the crossing bird.
    const offset = diving ? frames / 2 : 0;
    const frame = reducedMotion
      ? 0
      : (Math.floor(state.tick / ticksPerFrame) + offset) % frames;
    drawSprite(c, position, reducedMotion ? 0 : angle, !diving || x < 0, frame);
  }
  function drawFall(
    c: CanvasRenderingContext2D,
    path: Dives[number],
    age: number,
    reducedMotion: boolean,
  ) {
    const sinceHit = (age - (path.length - 1)) * dt;
    if (sinceHit >= 0) {
      if (!reducedMotion && sinceHit < 1)
        drawFeathers(c, path[path.length - 1], sinceHit);
      return;
    }
    const point = path[age];
    const angle = Math.atan2(point.vy, point.vx);
    const offset = approachTicks / ticksPerFrame;
    drawSprite(
      c,
      point,
      reducedMotion ? 0 : angle,
      true,
      reducedMotion ? 0 : Math.floor(point.wingFrame + offset) % frames,
    );
  }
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
      state = crossing(0, pattern, dives);
      shot = undefined;
      aim = 0;
    },
    // Both the dotted trajectory and live flight check the same paths.
    hits(from: Point, to: Point, halfWidth: number, ahead = 0) {
      if (
        hitsChicken(
          from,
          to,
          chickenPosition(state, halfWidth, ahead),
          chickenPosition(state, halfWidth, ahead + 1),
        )
      )
        return true;
      const tick = state.tick + ahead;
      return (
        flock &&
        hitsChicken(from, to, divePosition(tick), divePosition(tick + 1))
      );
    },
    spitHits(from: Point, to: Point, ahead = 0) {
      if (!shot) return false;
      const age = state.tick - fireTick + ahead;
      if (age + 1 >= shot.path.length) return false;
      return hitsChicken(
        from,
        to,
        shot.path[age],
        shot.path[age + 1],
        spitRadius + 10,
      );
    },
    get charging() {
      return captain && state.tick >= puffStart && state.tick < fireTick;
    },
    tick(ship?: Point) {
      if (tickChicken(state)) play(squawk);
      if (captain) {
        if (state.tick === 0) {
          shot = undefined;
          aim = 0;
        }
        if (ship && state.tick >= puffStart && state.tick <= fireTick) {
          const point = chickenPosition(state, 0)!;
          const target = Math.atan2(point.y - ship.y, point.x - ship.x);
          const delta = target - aim;
          const turn = Math.atan2(Math.sin(delta), Math.cos(delta));
          aim += turn * (state.tick === fireTick ? 1 : 0.15);
          if (state.tick === fireTick) shot = shoot(point, ship);
        } else if (state.tick > fireTick + 12) aim *= 0.93;
        return;
      }
      if (flock && timeSinceImpact(state.tick) === 0) play(impact);
      const path = dives?.[state.pass];
      if (path && state.tick === approachTicks + path.length - 1) play(impact);
    },
    draw(
      c: CanvasRenderingContext2D,
      halfWidth: number,
      reducedMotion = false,
    ) {
      if (captain) {
        const point = chickenPosition(state, halfWidth);
        if (point) {
          drawCharge(c, point.x, point.y, state.tick);
          drawSprite(
            c,
            point,
            aim,
            false,
            captainFrame(state.tick, reducedMotion),
          );
        }
        if (shot) drawSpit(c, shot, state.tick, reducedMotion);
        return;
      }
      const path = dives?.[state.pass];
      if (path && state.tick >= approachTicks) {
        drawFall(c, path, state.tick - approachTicks, reducedMotion);
        return;
      }
      drawBird(c, chickenPosition(state, halfWidth), reducedMotion);
      if (!flock) return;
      const sinceHit = timeSinceImpact(state.tick);
      const dive = divePosition(state.tick - Math.max(0, sinceHit));
      if (!dive) return;
      if (sinceHit < 0) drawBird(c, dive, reducedMotion, true);
      else drawFeathers(c, dive, sinceHit * dt);
    },
  };
}
