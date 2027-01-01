import { dt, hitsMovingBody, type Point } from "./physics";

export const signalTick = Math.round(13 / dt);
const entry = signalTick - Math.round(5 / dt);
const duration = Math.round(19 / dt);
export const probeWidth = 104;

// Cache the pass on first use so the six-second forecast only reads positions.
function makePass() {
  return Array.from({ length: duration + 1 }, (_, i) => {
    const progress = i / duration;
    return { x: 1000 * (progress - 0.5), y: -244 - 66 * progress, progress };
  });
}
let pass: ReturnType<typeof makePass> | undefined;

export function voyagerPosition(tick: number) {
  if (tick < entry || tick > entry + duration) return null;
  pass ??= makePass();
  return pass[tick - entry];
}

export function hitsVoyager(from: Point, to: Point, tick: number) {
  const start = voyagerPosition(tick);
  const end = voyagerPosition(tick + 1);
  // Only the dish and bus are solid. Leave the fading ends of the pass safe.
  if (!start || !end || start.progress < 0.08 || end.progress > 0.92)
    return false;
  return hitsMovingBody(from, to, start, end, probeWidth * 0.22 + 10);
}
