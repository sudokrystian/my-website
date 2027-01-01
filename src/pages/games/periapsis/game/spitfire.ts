import { beltRadius, dt, radius, step, type Ship } from "./physics";

type Point = { x: number; y: number };
export const puffStart = Math.round(2.4 / dt);
export const warningTicks = Math.round(1.5 / dt);
export const fireTick = puffStart + warningTicks;
export const lockTick = fireTick - Math.round(0.6 / dt);
export const spitRadius = 11;
const beak = 38;
const speed = 315;

// Commit once during the puff. A pilot who changes course after this can dodge.
export function predictTarget(from: Point, ship: Ship): Point {
  const future = { ...ship };
  for (let tick = lockTick; tick < fireTick; tick++) {
    if (step(future)) return { x: ship.x, y: ship.y };
  }
  const release = { ...future };
  // Estimate the intercept on the curved coasting path, looking at most 1 s ahead.
  let ticks = 0;
  while (
    ticks * dt < 1 &&
    Math.hypot(future.x - from.x, future.y - from.y) > beak + speed * ticks * dt
  ) {
    if (step(future)) break;
    ticks++;
  }
  // Underlead deliberately. Give point-blank shots no extra lead at all.
  const factor = Math.min(1, Math.max(0, (ticks * dt - 0.25) / 0.25));
  const lead = Math.round(ticks * 0.86 * factor);
  for (let i = 0; i < lead; i++) step(release);
  return release;
}

// Sample one straight shot at release. The forecast and live collisions share it.
export function shoot(from: Point, target: Point) {
  const angle = Math.atan2(target.y - from.y, target.x - from.x);
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  const path: Point[] = [];
  // Start at the beak. No shot can travel farther than the belt's diameter.
  for (
    let distance = beak;
    distance <= 2 * beltRadius;
    distance += speed * dt
  ) {
    const point = { x: from.x + dx * distance, y: from.y + dy * distance };
    const r = Math.hypot(point.x, point.y);
    path.push(point);
    if (r <= radius + spitRadius) return { angle, path, splash: true };
    if (r > beltRadius) break;
  }
  return { angle, path, splash: false };
}

export type Shot = ReturnType<typeof shoot>;
