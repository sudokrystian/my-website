import {
  advance,
  firstFlight,
  lordOfTheWings,
  martianOrbit,
} from "../game/course";
import { launch, step, warningRadius } from "../game/physics";
import { createChicken } from "../game/chicken";

it("continues from Jupiter to Saturn in the production campaign", async () => {
  vi.stubEnv("DEV", false);
  try {
    vi.resetModules();
    const { courses: campaign } = await import("../game/course");
    expect(campaign.map(({ body }) => body)).toEqual([
      "the Moon",
      "Mars",
      "Jupiter",
      "Saturn",
    ]);
  } finally {
    vi.unstubAllEnvs();
    vi.resetModules();
  }
});

it("teaches gate one by coasting but requires a maneuver to win", () => {
  const ship = launch();
  let index = 0;
  for (let i = 0; i < 1500; i++) {
    const before = { ...ship };
    step(ship);
    index = advance(martianOrbit, index, before, ship);
  }
  expect(index).toBe(1);
});
it("Martian Orbit allows a single short braking burn at gate one", () => {
  const ship = launch();
  let index = 0;
  for (let i = 0; i < 1200; i++) {
    const before = { ...ship };
    step(ship, i >= 324 && i < 341 ? 95 : 0);
    index = advance(martianOrbit, index, before, ship);
  }
  expect(ship.crashed).toBe(false);
  expect(index).toBe(3);
});

it("Lord of the Wings lets a coasting ship clear only the opening pair", () => {
  const ship = launch();
  let gate = 0;
  for (let tick = 0; tick < 1400; tick++) {
    const before = { ...ship };
    step(ship);
    gate = advance(lordOfTheWings, gate, before, ship);
  }
  expect(gate).toBe(2);
});

it.each([22, 25, 28])(
  "clears all five Saturn gates with a %i-tick opening brake and normal thrust",
  (ticks) => {
    const ship = launch();
    const flock = createChicken(
      new Audio(),
      new Audio(),
      lordOfTheWings.chickens,
    );
    let gate = 0;
    let peak = 0;
    for (let tick = 0; tick < 1200 && gate < 5; tick++) {
      const before = { ...ship };
      // Brake at gate 1, thrust left at gate 3, then brake again near gate 4.
      const braking =
        (tick >= 145 && tick < 145 + ticks) || (tick >= 680 && tick < 710);
      const brake = braking ? -95 / Math.hypot(ship.vx, ship.vy) : 0;
      const left = tick >= 470 && tick < 525 ? -95 : 0;
      step(ship, ship.vx * brake + left, ship.vy * brake);
      if (flock.hits(before, ship, 780, tick))
        throw new Error(`Chicken collision at tick ${tick}`);
      gate = advance(lordOfTheWings, gate, before, ship);
      peak = Math.max(peak, Math.hypot(ship.x, ship.y));
    }
    expect(ship.crashed).toBe(false);
    expect(peak).toBeLessThan(warningRadius);
    expect(gate).toBe(5);
  },
);
it("only counts the active gate and detects crossing between ticks", () => {
  expect(
    advance(martianOrbit, 0, martianOrbit.gates[1], martianOrbit.gates[1]),
  ).toBe(0);
  expect(
    advance(martianOrbit, 0, { x: 60, y: -245 }, { x: -60, y: -245 }),
  ).toBe(1);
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
