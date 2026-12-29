import {
  advance,
  collide,
  resolveCollisions,
  hitsVoyager,
  swipe,
  visibility,
  type Body,
} from "../asteroidPhysics";

const area = { width: 1000, height: 800 };
function rock(props: Partial<Body> = {}): Body {
  return { x: 0, y: 0, vx: 20, vy: 0, radius: 15, ...props };
}

it("detects repeated contacts without deflecting Voyager or reversing the rocks", () => {
  const probe = Object.freeze(rock({ vx: -12, radius: 20 }));
  expect(hitsVoyager(rock({ x: 36 }), probe)).toBe(false);
  for (const x of [-35, 0, 35]) {
    expect(hitsVoyager(Object.freeze(rock({ x })), probe)).toBe(true);
  }
});

it("detects horizontal and diagonal impacts using the rock radii", () => {
  const first = rock();
  expect(collide(first, rock({ x: 31 }))).toBe(false);
  expect(collide(first, rock({ x: 30 }))).toBe(true);
  expect(collide(rock(), rock({ x: 18, y: 24, vy: -30 }))).toBe(true);
});

it("separates slow rocks before they respawn", () => {
  const a = rock();
  const b = rock({ x: 20 });
  expect(collide(a, b)).toBe(true);
  advance(a, area, 3.5);
  advance(b, area, 3.5);
  expect(collide(a, b)).toBe(false);
});

it("keeps the new velocity after the cursor leaves and the rock wraps", () => {
  const body = rock({ y: 399 });
  advance(body, area, 0.1, { x: 0, y: 390 });
  const velocity = body.vy;
  expect(velocity).toBeGreaterThan(0);
  advance(body, area, 1);
  expect(body.y).toBeLessThan(0);
  expect(body.vy).toBe(velocity);
});

it("transfers more momentum from fast swipes and moves smaller rocks more", () => {
  const small = rock(),
    slow = rock(),
    heavy = rock({ radius: 35 });
  const from = { x: 0, y: -80 },
    to = { x: 0, y: 80 };
  swipe(small, from, to, 0.08);
  swipe(slow, from, to, 0.4);
  swipe(heavy, from, to, 0.08);
  expect(small.vy).toBeGreaterThan(slow.vy);
  expect(small.vy).toBeGreaterThan(heavy.vy);
  expect(heavy.vy).toBeGreaterThan(0);
  expect(Math.hypot(small.vx, small.vy)).toBeLessThanOrEqual(240);
});

it("keeps the sky beside the portrait visible while fading over mobile text", () => {
  const text = { width: 320, height: 360 };
  expect(visibility(rock({ x: 120, y: -160 }), text, 20, 90)).toBe(1);
  expect(visibility(rock({ x: 120, y: 240 }), text, 20, 90)).toBeCloseTo(0.06);
});

it("fades every trajectory against the reading area", () => {
  expect(visibility(rock(), area)).toBeCloseTo(0.06);
  expect(visibility(rock({ x: 540 }), area)).toBeGreaterThan(0.06);
  expect(visibility(rock({ y: 490 }), area)).toBe(1);
});

it("breaks a pair once and ignores inactive rocks", () => {
  const rocks = [false, true, true, true].map((active) => ({
    active,
    body: rock(),
    shatter: vi.fn(),
  }));
  resolveCollisions(rocks);
  expect(rocks.map((r) => r.shatter.mock.calls.length)).toEqual([0, 1, 1, 0]);
});
