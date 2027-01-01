import {
  advance,
  firstFlight,
  fowlWeather,
  lordOfTheWings,
  martianOrbit,
  theGoldenGoose,
} from "../game/course";
import { hitsVoyager } from "../game/voyager";
import {
  dt,
  fullThrust,
  launch,
  radius,
  step,
  warningRadius,
} from "../game/physics";
import {
  chickenPosition,
  crossing,
  divePosition,
  createChicken,
} from "../game/chicken";

it("closes the production campaign on Neptune", async () => {
  vi.stubEnv("DEV", false);
  try {
    vi.resetModules();
    const { courses: campaign } = await import("../game/course");
    expect(campaign.map(({ body }) => body)).toEqual([
      "the Moon",
      "Mars",
      "Jupiter",
      "Saturn",
      "Uranus",
      "Neptune",
    ]);
  } finally {
    vi.unstubAllEnvs();
    vi.resetModules();
  }
});

describe("Fowl Weather", () => {
  function flyNeptune(burns: [number, number][]) {
    const ship = launch(
      fowlWeather.gravityScale,
      fowlWeather.insertionSpeed,
      undefined,
      fowlWeather.wind,
    );
    const squawk = new Audio();
    squawk.muted = true;
    squawk.pause = vi.fn();
    const captain = createChicken(squawk, squawk, fowlWeather.chickens);
    let gate = 0;
    for (let tick = 0; tick < 50 / dt && gate < 10; tick++) {
      const before = { ...ship };
      // Positive durations thrust along the velocity vector, negative ones brake.
      const burn = burns.find(
        ([start, duration]) =>
          tick >= start && tick < start + Math.abs(duration),
      );
      const acceleration = burn
        ? (Math.sign(burn[1]) * fullThrust) / Math.hypot(ship.vx, ship.vy)
        : 0;
      step(ship, ship.vx * acceleration, ship.vy * acceleration);
      if (ship.crashed || Math.hypot(ship.x, ship.y) >= warningRadius) {
        throw new Error(`Unsafe Neptune route at tick ${tick}`);
      }
      if (
        hitsVoyager(before, ship, tick) ||
        captain.hits(before, ship, 320) ||
        captain.spitHits(before, ship)
      )
        return gate;
      captain.tick(ship);
      gate = advance(fowlWeather, gate, before, ship);
    }
    return gate;
  }

  it("requires a maneuver after the first gate", () => {
    expect(flyNeptune([])).toBe(1);
  });

  it("intercepts a pilot who brakes too long before the climb after gate eight", () => {
    expect(fowlWeather.gates).toHaveLength(10);
    expect(
      flyNeptune([
        [192, 20],
        [1420, -26],
        [1720, -57],
        [2710, -30],
        [3010, 20],
      ]),
    ).toBe(8);
  });

  it("can dodge the shots and patrol without entering the warning zone", () => {
    expect(
      flyNeptune([
        [192, 20],
        [1420, -26],
        [1720, -57],
        [2710, -24],
        [3010, 20],
      ]),
    ).toBe(10);
  });
});

it("coasts through only the first Mars gate and climbs back out", () => {
  const ship = launch(martianOrbit.gravityScale, martianOrbit.insertionSpeed);
  let lowest = Infinity;
  let rebound = 0;
  let index = 0;
  for (let i = 0; i < 1500; i++) {
    const before = { ...ship };
    step(ship);
    const altitude = Math.hypot(ship.x, ship.y) - radius;
    lowest = Math.min(lowest, altitude);
    if (lowest < 140) rebound = Math.max(rebound, altitude);
    index = advance(martianOrbit, index, before, ship);
  }
  expect(lowest).toBeCloseTo(132.66, 2);
  expect(rebound).toBeCloseTo(160, 2);
  expect(index).toBe(1);
});

it("misses the final Mars gate when coasting after a short upward thrust", () => {
  const ship = launch(martianOrbit.gravityScale, martianOrbit.insertionSpeed);
  let gate = 0;
  for (let tick = 0; tick < 1200; tick++) {
    const before = { ...ship };
    step(ship, 0, tick >= 300 && tick < 318 ? -95 : 0);
    gate = advance(martianOrbit, gate, before, ship);
  }
  expect(ship.crashed).toBe(false);
  expect(gate).toBe(2);
});

it.each(["keyboard", "pointer"])(
  "clears Mars with a short %s thrust after gate one and braking after gate two",
  (control) => {
    const ship = launch(martianOrbit.gravityScale, martianOrbit.insertionSpeed);
    const target = martianOrbit.gates[1];
    let gate = 0;
    for (
      let tick = 0;
      tick < 1200 && gate < martianOrbit.gates.length;
      tick++
    ) {
      const before = { ...ship };
      // Hold W at the starting heading or aim directly at the second gate.
      const keyboard = control === "keyboard";
      const angle = keyboard
        ? -Math.PI / 2
        : Math.atan2(target.y - ship.y, target.x - ship.x);
      const thrust = tick >= 300 && tick < 318 ? 95 : 0;
      const brake =
        tick >= 600 && tick < (keyboard ? 618 : 640)
          ? -95 / Math.hypot(ship.vx, ship.vy)
          : 0;
      step(
        ship,
        thrust * Math.cos(angle) + brake * ship.vx,
        thrust * Math.sin(angle) + brake * ship.vy,
      );
      gate = advance(martianOrbit, gate, before, ship);
    }
    expect(ship.crashed).toBe(false);
    expect(gate).toBe(3);
  },
);

// Keep the original layout for comparing flight times across gravity settings.
const originalMars = {
  ...martianOrbit,
  gates: [martianOrbit.gates[0], { x: -188, y: 0 }, { x: 0, y: 195 }],
};
it.each([
  { scale: 1, speed: 1, expected: [297, 614, 818] },
  { scale: martianOrbit.gravityScale, speed: 1, expected: [283, 588, 786] },
  {
    scale: martianOrbit.gravityScale,
    speed: martianOrbit.insertionSpeed,
    expected: [282, 537, 721],
  },
])(
  "replays the original Mars route at $scale× gravity and $speed× circular speed",
  ({ scale, speed, expected }) => {
    const ship = launch(scale, speed);
    let index = 0;
    const gateTicks: number[] = [];
    for (let i = 0; i < 1200; i++) {
      const before = { ...ship };
      step(ship, i >= 324 && i < 341 ? 95 : 0);
      const next = advance(originalMars, index, before, ship);
      if (next !== index) gateTicks.push(i + 1);
      index = next;
    }
    expect(ship.crashed).toBe(false);
    expect(gateTicks).toEqual(expected);
  },
);

it("coasts through two Saturn gates before meeting the crossing chicken", () => {
  const ship = launch(
    lordOfTheWings.gravityScale,
    lordOfTheWings.insertionSpeed,
  );
  const flock = createChicken(
    new Audio(),
    new Audio(),
    lordOfTheWings.chickens,
  );
  let gate = 0;
  for (let tick = 0; tick < 480; tick++) {
    const before = { ...ship };
    step(ship);
    if (flock.hits(before, ship, 780, tick)) {
      expect(tick + 1).toBe(390);
      expect(gate).toBe(2);
      return;
    }
    gate = advance(lordOfTheWings, gate, before, ship);
  }
  throw new Error("Expected the first crossing chicken to intercept the ship");
});

it.each([55, 60, 65])(
  "clears all five Saturn gates with a %i-tick downward thrust near gate 2",
  (ticks) => {
    const ship = launch(
      lordOfTheWings.gravityScale,
      lordOfTheWings.insertionSpeed,
    );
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
      // Dive past the chicken, line up with the left rings and brake before gate 4.
      const down = tick >= 240 && tick < 240 + ticks ? 95 : 0;
      const left = tick >= 385 && tick < 405 ? -95 : 0;
      const braking = tick >= 520 && tick < 540;
      const brake = braking ? -95 / Math.hypot(ship.vx, ship.vy) : 0;
      step(ship, ship.vx * brake + left, ship.vy * brake + down);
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
    if (ticks === 60) {
      expect(gateTicks).toEqual([141, 291, 449, 577, 1106]);
      expect(closest).toBeCloseTo(52.3, 2);
    }
  },
);
describe("The Golden Goose", () => {
  function flyRoute(brake: number, climb: number, correction: number) {
    const squawk = new Audio();
    const impact = new Audio();
    squawk.pause = impact.pause = vi.fn();
    squawk.muted = true;
    const captain = createChicken(squawk, impact, theGoldenGoose.chickens);
    const ship = launch(
      theGoldenGoose.gravityScale,
      theGoldenGoose.insertionSpeed,
    );
    const gates: number[] = [];
    let peak = 0;
    for (let tick = 0; tick < 25 / dt && gates.length < 8; tick++) {
      const before = { ...ship };
      // Brake into the inner pass, thrust right on the climb, then left near gate 4.
      const braking =
        tick >= 150 && tick < 150 + brake
          ? -fullThrust / Math.hypot(ship.vx, ship.vy)
          : 0;
      const right = tick >= 670 && tick < 670 + climb ? fullThrust : 0;
      const left = tick >= 1110 && tick < 1110 + correction ? fullThrust : 0;
      step(ship, ship.vx * braking + right - left, ship.vy * braking);
      if (captain.hits(before, ship, 320) || captain.spitHits(before, ship))
        break;
      captain.tick(ship);
      peak = Math.max(peak, Math.hypot(ship.x, ship.y));
      if (advance(theGoldenGoose, gates.length, before, ship) > gates.length)
        gates.push(tick + 1);
    }
    expect(ship.crashed).toBe(false);
    expect(peak).toBeLessThan(warningRadius);
    return gates;
  }

  it("needs a dive after gate 1 and a correction at gate 4", () => {
    expect(flyRoute(0, 0, 0)).toHaveLength(1);
    expect(flyRoute(24, 24, 0)).toHaveLength(4);
  });

  it("clears both orbits with three short burns and no booster", () => {
    expect(flyRoute(24, 24, 24)).toEqual([
      94, 462, 582, 1138, 1416, 1651, 1873, 2201,
    ]);
  });
});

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
