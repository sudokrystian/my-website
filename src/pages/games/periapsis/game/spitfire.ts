import { beltRadius, dt, radius } from "./physics";

type Point = { x: number; y: number };
export const puffStart = Math.round(2.4 / dt);
export const warningTicks = Math.round(1.5 / dt);
export const fireTick = puffStart + warningTicks;
export const spitRadius = 11;

// Sample one straight shot at release. The forecast and live collisions share it.
export function shoot(from: Point, target: Point) {
  const angle = Math.atan2(target.y - from.y, target.x - from.x);
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  const path: Point[] = [];
  // Start at the beak. No shot can travel farther than the belt's diameter.
  for (let distance = 38; distance <= 2 * beltRadius; distance += 315 * dt) {
    const point = { x: from.x + dx * distance, y: from.y + dy * distance };
    const r = Math.hypot(point.x, point.y);
    path.push(point);
    if (r <= radius + spitRadius) return { angle, path, splash: true };
    if (r > beltRadius) break;
  }
  return { angle, path, splash: false };
}

export type Shot = ReturnType<typeof shoot>;
