export const dt = 1 / 120;
export const radius = 85;
export const fullThrust = 95;
// Both distances are measured from the planet's centre, not its surface.
export const warningRadius = 320;
export const beltRadius = 650;
const lunarMu = 5_000_000;
const start = 245;

export type Atmosphere = Readonly<{ height: number; drag: number }>;

// Fraction of the layer below its outer edge, reaching 1 at the surface.
export function atmosphericDepth(
  atmosphere: Atmosphere | undefined,
  distance: number,
) {
  if (!atmosphere || distance >= radius + atmosphere.height) return 0;
  return 1 - (distance - radius) / atmosphere.height;
}

// Insertion speed is a fraction of the local circular speed at launch only.
export function launch(
  gravityScale: number,
  insertionSpeed = 1,
  atmosphere?: Atmosphere,
) {
  const mu = lunarMu * gravityScale;
  return {
    mu,
    atmosphere,
    x: start,
    y: 0,
    vx: 0,
    vy: -Math.sqrt(mu / start) * insertionSpeed,
    crashed: false,
  };
}
export type Ship = ReturnType<typeof launch>;

export function gravity(mu: number, distance: number) {
  return mu / (distance * distance);
}

// Velocity Verlet. Positions are in km, time in simulation seconds.
export function step(s: Ship, ax = 0, ay = 0) {
  if (s.crashed) return;
  function kick() {
    const r = Math.hypot(s.x, s.y);
    const g = gravity(s.mu, r) / r;
    // Density rises smoothly with depth. Multiplying by velocity gives
    // quadratic drag opposite the direction of travel, regardless of heading.
    const depth = atmosphericDepth(s.atmosphere, r);
    const drag =
      depth && s.atmosphere
        ? s.atmosphere.drag * depth ** 2 * Math.hypot(s.vx, s.vy)
        : 0;
    s.vx += ((ax - g * s.x - drag * s.vx) * dt) / 2;
    s.vy += ((ay - g * s.y - drag * s.vy) * dt) / 2;
  }
  kick();
  const dx = s.vx * dt,
    dy = s.vy * dt;
  const length2 = dx * dx + dy * dy;
  const closest = length2
    ? Math.max(0, Math.min(1, -(s.x * dx + s.y * dy) / length2))
    : 0;
  if (Math.hypot(s.x + dx * closest, s.y + dy * closest) <= radius) {
    const cross = s.x * dy - s.y * dx;
    const t = length2
      ? (-(s.x * dx + s.y * dy) -
          Math.sqrt(Math.max(0, radius ** 2 * length2 - cross ** 2))) /
        length2
      : 0;
    s.x += dx * Math.max(0, t);
    s.y += dy * Math.max(0, t);
    s.crashed = true;
    return "planet";
  }
  s.x += dx;
  s.y += dy;
  if (s.x * s.x + s.y * s.y >= beltRadius ** 2) {
    s.crashed = true;
    return "belt";
  }
  kick();
}
