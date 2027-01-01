import { wispPosition } from "../motion/wisps";

it("keeps the drifting lights around the island", () => {
  for (let i = 0; i < 7; i++) {
    for (let t = 0; t < 60; t++) {
      const { x, y } = wispPosition(i, t);
      expect(x).toBeGreaterThan(300);
      expect(x).toBeLessThan(880);
      expect(y).toBeGreaterThan(60);
      expect(y).toBeLessThan(385);
    }
  }
});

it("draws nearby lights into a small orbit and leaves distant ones alone", () => {
  const target = { x: 750, y: 222 };
  const nearby = wispPosition(0, 0, target);
  expect(Math.hypot(nearby.x - target.x, nearby.y - target.y)).toBeCloseTo(30);
  expect(wispPosition(0, 0, { x: 330, y: 222 })).toEqual(wispPosition(0, 0));
});
