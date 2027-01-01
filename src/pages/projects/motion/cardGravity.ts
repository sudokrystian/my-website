import type { Body } from "../../../shared/asteroids/asteroidPhysics";

type Bounds = Pick<DOMRect, "left" | "right" | "top" | "bottom">;

// Pull towards the nearest point on the perimeter, including diagonal corner passes.
// Predict contact before the next step so even a fast swipe hits the edge.
export function cardGravity(
  body: Body,
  bounds: Bounds,
  scroll: number,
  dt: number,
  revealed = false,
) {
  const y = body.y + scroll;
  const dx = Math.max(bounds.left - body.x, Math.min(0, bounds.right - body.x));
  const dy = Math.max(bounds.top - y, Math.min(0, bounds.bottom - y));
  const distance = Math.hypot(dx, dy);
  const gap = distance - body.radius;
  const approach = body.vx * dx + body.vy * dy;
  // A freshly revealed fossil can grow across the edge in a single frame.
  if (gap < 0) return revealed && approach > 0;
  if (approach > 0 && gap * distance <= approach * dt) return true;
  if (gap < 140) {
    const pull = (10 * (1 - gap / 140) ** 2 * dt) / distance;
    body.vx += dx * pull;
    body.vy += dy * pull;
  }
  return false;
}
