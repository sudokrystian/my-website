import {
  advance,
  firstFlight,
  lordOfTheWings,
  martianOrbit,
} from "../game/course";
import { launch, step, warningRadius } from "../game/physics";
import {
  chickenPosition,
  crossing,
  divePosition,
  createChicken,
} from "../game/chicken";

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
  const ship = launch(martianOrbit.gravityScale);
  let index = 0;
  for (let i = 0; i < 1500; i++) {
    const before = { ...ship };
    step(ship);
    index = advance(martianOrbit, index, before, ship);
  }
  expect(index).toBe(1);
});
it("Martian Orbit allows a single short braking burn at gate one", () => {
  const ship = launch(martianOrbit.gravityScale);
  let index = 0;
  const gateTicks: number[] = [];
  for (let i = 0; i < 1200; i++) {
    const before = { ...ship };
    step(ship, i >= 324 && i < 341 ? 95 : 0);
    const next = advance(martianOrbit, index, before, ship);
    if (next !== index) gateTicks.push(i + 1);
    index = next;
  }
  expect(ship.crashed).toBe(false);
  expect(gateTicks).toEqual([297, 614, 818]);
});

it("Lord of the Wings lets a coasting ship clear only the opening pair", () => {
  const ship = launch(lordOfTheWings.gravityScale);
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
    const ship = launch(lordOfTheWings.gravityScale);
    const flock = createChicken(
      new Audio(),
      new Audio(),
      lordOfTheWings.chickens,
    );
    let gate = 0;
    let peak = 0,
      closest = Infinity;
    const gateTicks: number[] = [];
    const bird = crossing(0, "flock");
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
      for (const birdPosition of [
        chickenPosition(bird, 780, tick + 1),
        divePosition(tick + 1),
      ]) {
        if (birdPosition)
          closest = Math.min(
            closest,
            Math.hypot(ship.x - birdPosition.x, ship.y - birdPosition.y),
          );
      }
      const next = advance(lordOfTheWings, gate, before, ship);
      if (next !== gate) gateTicks.push(tick + 1);
      gate = next;
      peak = Math.max(peak, Math.hypot(ship.x, ship.y));
    }
    expect(ship.crashed).toBe(false);
    expect(peak).toBeLessThan(warningRadius);
    expect(gate).toBe(5);
    if (ticks === 28) {
      expect(gateTicks).toEqual([116, 321, 460, 645, 960]);
      expect(closest).toBeCloseTo(33.63, 2);
    }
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
    const ship = launch(firstFlight.gravityScale);
    let index = 0;
    let burnUntil = 0;
    const gateTicks: number[] = [];
    for (let i = 0; i < 1400 && index < 2; i++) {
      const before = { ...ship };
      const thrust = i < burnUntil ? -95 / Math.hypot(ship.vx, ship.vy) : 0;
      step(ship, ship.vx * thrust, ship.vy * thrust);
      const next = advance(firstFlight, index, before, ship);
      if (index === 0 && next === 1) burnUntil = i + 1 + ticks;
      if (ticks === 18 && index !== next) gateTicks.push(i + 1);
      index = next;
    }
    expect(ship.crashed).toBe(false);
    expect(index).toBe(ticks ? 2 : 1);
    if (ticks === 18) expect(gateTicks).toEqual([286, 592]);
  },
);
