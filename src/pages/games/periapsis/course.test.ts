import { advance, gates } from "./course";
import { launch, step } from "./physics";
it("teaches gate one by coasting but requires a maneuver to win", () => {
  const ship = launch();
  let index = 0;
  for (let i = 0; i < 1500; i++) {
    const before = { ...ship };
    step(ship);
    index = advance(index, before, ship);
  }
  expect(index).toBe(1);
});
it("allows a single short braking burn at gate one to complete the mission", () => {
  const ship = launch();
  let index = 0;
  for (let i = 0; i < 1200; i++) {
    const before = { ...ship };
    step(ship, i >= 324 && i < 341 ? 95 : 0);
    index = advance(index, before, ship);
  }
  expect(ship.crashed).toBe(false);
  expect(index).toBe(gates.length);
});
it("only counts the active gate and detects crossing between ticks", () => {
  expect(advance(0, gates[1], gates[1])).toBe(0);
  expect(advance(0, { x: 60, y: -245 }, { x: -60, y: -245 })).toBe(1);
});
