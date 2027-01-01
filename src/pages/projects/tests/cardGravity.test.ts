import { cardGravity } from "../motion/cardGravity";

const card = { left: 0, top: 100, right: 200, bottom: 300 };
const rock = () => ({ x: -50, y: 50, vx: 12, vy: 0, radius: 14 });

it("curves near misses towards the closest corner and leaves distant paths alone", () => {
  const body = rock();
  expect(cardGravity(body, card, 0, 0.05)).toBe(false);
  expect(body.vx).toBeGreaterThan(12);
  expect(body.vy).toBeGreaterThan(0);
  const distant = { ...rock(), x: -300 };
  cardGravity(distant, card, 0, 0.05);
  expect(distant.vx).toBe(12);
  expect(distant.vy).toBe(0);
});

it("uses the scrolled card edge and pulls proportionally to elapsed time", () => {
  const one = rock(),
    two = rock();
  cardGravity(one, card, 100, 0.04);
  cardGravity(two, card, 100, 0.02);
  cardGravity(two, card, 100, 0.02);
  expect(one.vx).toBeCloseTo(two.vx);
  expect(one.vy).toBe(0);
});

it("only counts incoming edge contacts, not rocks behind a card or leaving it", () => {
  const body = { ...rock(), x: -14 };
  expect(cardGravity(body, card, 100, 0.01)).toBe(true);
  expect(cardGravity({ ...body, vx: -12 }, card, 100, 0.01)).toBe(false);
  expect(cardGravity({ ...body, x: 20 }, card, 100, 0.01)).toBe(false);
});

it("catches fast swipes before they pass through the edge", () => {
  const body = { ...rock(), x: -23, vx: 220 };
  expect(cardGravity(body, card, 100, 0.05)).toBe(true);
});

it("catches a growing fossil at the edge and lets it rebound", () => {
  const body = { ...rock(), x: -18, radius: 30 };
  expect(cardGravity(body, card, 100, 0.01, true)).toBe(true);
  body.vx *= -1;
  expect(cardGravity(body, card, 100, 0.01, true)).toBe(false);
});
