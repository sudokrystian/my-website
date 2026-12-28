import { advance, firstFlight, lunarOrbit } from "./course";
import { launch, step } from "./physics";
it("teaches gate one by coasting but requires a maneuver to win", () => {
  const ship = launch();
  let index = 0;
  for (let i = 0; i < 1500; i++) {
    const before = { ...ship };
    step(ship);
    index = advance(lunarOrbit, index, before, ship);
  }
  expect(index).toBe(1);
});
it("allows a single short braking burn at gate one to complete the mission", () => {
  const ship = launch();
  let index = 0;
  for (let i = 0; i < 1200; i++) {
    const before = { ...ship };
    step(ship, i >= 324 && i < 341 ? 95 : 0);
    index = advance(lunarOrbit, index, before, ship);
  }
  expect(ship.crashed).toBe(false);
  expect(index).toBe(lunarOrbit.gates.length);
});
it("only counts the active gate and detects crossing between ticks", () => {
  expect(advance(lunarOrbit, 0, lunarOrbit.gates[1], lunarOrbit.gates[1])).toBe(
    0,
  );
  expect(advance(lunarOrbit, 0, { x: 60, y: -245 }, { x: -60, y: -245 })).toBe(
    1,
  );
});

it.each([0, 8, 18, 30])(
  "First Flight after %i ticks of braking at gate one",
  (ticks) => {
    const ship = launch();
    let index = 0;
    let burnUntil = 0;
    for (let i = 0; i < 1400 && index < 2; i++) {
      const before = { ...ship };
      const thrust = i < burnUntil ? -95 / Math.hypot(ship.vx, ship.vy) : 0;
      step(ship, ship.vx * thrust, ship.vy * thrust);
      const next = advance(firstFlight, index, before, ship);
      if (index === 0 && next === 1) burnUntil = i + 1 + ticks;
      index = next;
    }
    expect(ship.crashed).toBe(false);
    expect(index).toBe(ticks ? 2 : 1);
  },
);
