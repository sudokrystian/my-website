// Positions are CSS pixels from the centre of the field, velocities px/s.
type Point = { x: number; y: number };
export type Body = Point & { vx: number; vy: number; radius: number };
export type Area = { width: number; height: number };

function accelerate(body: Body, x: number, y: number) {
  // Mass scales with the projected area. Keep even the smallest rocks catchable.
  const response = Math.min(1.6, (18 / body.radius) ** 2);
  body.vx += x * response;
  body.vy += y * response;
  const scale = Math.max(1, Math.hypot(body.vx, body.vy) / 240);
  body.vx /= scale;
  body.vy /= scale;
}

// Integrate a swipe along its segment so fast pointers can't skip small rocks.
export function swipe(body: Body, from: Point, to: Point, seconds: number) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy);
  if (!length) return;
  const along = ((body.x - from.x) * dx + (body.y - from.y) * dy) / length;
  const across =
    Math.abs((body.x - from.x) * dy - (body.y - from.y) * dx) / length;
  const reach = body.radius + 32;
  if (across >= reach) return;
  const half = Math.sqrt(reach ** 2 - across ** 2);
  const contact = Math.min(length, along + half) - Math.max(0, along - half);
  if (contact <= 0) return;
  const speed = length / Math.max(seconds, 0.004);
  const push =
    (contact / length) * Math.min(1.6, speed / 650) * (1 - across / reach);
  accelerate(body, dx * push, dy * push);
}

function wrap(position: number, span: number) {
  if (position > span / 2) return position - span;
  if (position < -span / 2) return position + span;
  return position;
}

export function advance(
  body: Body,
  area: Area,
  seconds: number,
  cursor?: Point,
) {
  if (cursor) {
    const dx = body.x - cursor.x;
    const dy = body.y - cursor.y;
    const distance = Math.hypot(dx, dy);
    const strength = Math.max(0, 1 - distance / (body.radius + 56));
    const push = (105 * seconds * strength ** 2) / Math.max(1, distance);
    accelerate(body, dx * push, dy * push);
  }
  body.x = wrap(body.x + body.vx * seconds, area.width);
  body.y = wrap(body.y + body.vy * seconds, area.height);
}

export function hitsVoyager(rock: Readonly<Body>, voyager: Readonly<Body>) {
  return (
    Math.hypot(rock.x - voyager.x, rock.y - voyager.y) <=
    rock.radius + voyager.radius
  );
}

export function collide(a: Body, b: Body) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const distance = Math.hypot(dx, dy);
  if (distance > a.radius + b.radius) return false;

  // Separate slow neighbours so they don't reappear on top of each other.
  const nx = distance ? dx / distance : 1;
  const ny = distance ? dy / distance : 0;
  const closing = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
  if (Math.abs(closing) < 30) {
    const impulse = (30 + closing) / 2;
    a.vx -= impulse * nx;
    a.vy -= impulse * ny;
    b.vx += impulse * nx;
    b.vy += impulse * ny;
  }
  return true;
}

export function visibility(
  body: Body,
  content: Area,
  fadeDistance = 54,
  centerY = 0,
  centerX = 0,
) {
  const dx = Math.max(0, Math.abs(body.x - centerX) - content.width / 2);
  const dy = Math.max(0, Math.abs(body.y - centerY) - content.height / 2);
  const gap = Math.hypot(dx, dy) - body.radius;
  return 0.06 + 0.94 * Math.max(0, Math.min(1, gap / fadeDistance));
}

export function resolveCollisions(
  rocks: { body: Body; active: boolean; shatter: () => void }[],
) {
  for (let i = 0; i < rocks.length; i++) {
    const a = rocks[i];
    if (!a.active) continue;
    for (let j = 0; j < i; j++) {
      const b = rocks[j];
      if (!b.active || !collide(a.body, b.body)) continue;
      a.active = b.active = false;
      a.shatter();
      b.shatter();
      break;
    }
  }
}
