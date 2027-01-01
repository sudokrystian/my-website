import { fowlWeather, poultryInMotion } from "../game/course";
import {
  atmosphericDepth,
  beltRadius,
  dt,
  gravity,
  launch,
  radius,
  step,
  warningRadius,
  windStrength,
} from "../game/physics";

describe("Great Dark Spot", () => {
  const { gravityScale, insertionSpeed, wind } = fowlWeather;
  const middle = (radius + wind.outerRadius) / 2;

  it("tapers to zero outside the storm and leaves the launch orbit alone", () => {
    expect(windStrength(wind, middle, wind.angle)).toBeCloseTo(1);
    expect(windStrength(wind, radius, wind.angle)).toBe(0);
    expect(windStrength(wind, wind.outerRadius, wind.angle)).toBe(0);
    expect(windStrength(wind, middle, wind.angle + wind.halfArc)).toBe(0);
    expect(windStrength(wind, middle, wind.angle - Math.PI)).toBe(0);
    const ship = launch(gravityScale, insertionSpeed, undefined, wind);
    const calm = launch(gravityScale, insertionSpeed);
    for (let i = 0; i < 10 / dt; i++) {
      step(ship);
      step(calm);
    }
    expect(ship).toEqual({ ...calm, wind });
  });

  it("adds speed with the flow and resists reverse flight", () => {
    for (const direction of [1, -1]) {
      const speed = 200 * direction;
      const ship = {
        ...launch(gravityScale, insertionSpeed, undefined, wind),
        x: middle * Math.cos(wind.angle),
        y: middle * Math.sin(wind.angle),
        vx: speed * Math.sin(wind.angle),
        vy: -speed * Math.cos(wind.angle),
      };
      const calm = { ...ship, wind: undefined };
      step(ship);
      step(calm);
      const gain = Math.hypot(ship.vx, ship.vy) - Math.hypot(calm.vx, calm.vy);
      expect(gain / (wind.acceleration * dt)).toBeCloseTo(direction, 3);
      // Check the accumulated effect over a quarter-second in the core.
      for (let i = 1; i < 0.25 / dt; i++) {
        step(ship);
        step(calm);
      }
      const change =
        Math.hypot(ship.vx, ship.vy) - Math.hypot(calm.vx, calm.vy);
      expect(direction * change).toBeGreaterThan(30);
    }
  });

  it.each([
    [middle, true],
    [170, false],
  ] as const)(
    "predicts the six-second coast from radius %i",
    (distance, reachesBelt) => {
      const ship = launch(gravityScale, insertionSpeed, undefined, wind);
      ship.x = -distance;
      ship.vy = Math.sqrt(ship.mu / distance);
      const forecast = { ...ship };
      const calm = { ...ship, wind: undefined };
      for (let i = 0; i < 6 / dt; i++) {
        step(forecast);
        step(calm);
      }
      expect(
        Math.hypot(forecast.x - calm.x, forecast.y - calm.y),
      ).toBeGreaterThan(10);
      for (let i = 0; i < 6 / dt; i++) step(ship, 0, 0);
      expect(ship.crashed).toBe(reachesBelt);
      if (reachesBelt)
        expect(Math.hypot(ship.x, ship.y)).toBeGreaterThanOrEqual(beltRadius);
      expect(ship).toEqual(forecast);
    },
  );
});
describe("Periapsis", () => {
  it("only slows a ship inside a configured atmosphere", () => {
    const air = poultryInMotion.atmosphere;
    expect(atmosphericDepth(air, radius + air.height)).toBe(0);
    expect(atmosphericDepth(air, radius + air.height / 2)).toBe(0.5);
    expect(atmosphericDepth(undefined, radius)).toBe(0);
    const vacuum = launch(1.5, 0.85);
    const ship = { ...vacuum, atmosphere: air };
    for (let i = 0; i < 120; i++) {
      step(vacuum);
      step(ship);
    }
    expect(ship).toEqual({ ...vacuum, atmosphere: air });
    for (let i = 0; i < 240; i++) {
      step(vacuum);
      step(ship);
    }
    const energy = (s: typeof vacuum) =>
      (s.vx ** 2 + s.vy ** 2) / 2 - s.mu / Math.hypot(s.x, s.y);
    expect(energy(ship)).toBeLessThan(energy(vacuum));
  });

  it("shrinks Jupiter's coasting orbit over multiple passes and predicts the final impact", () => {
    const { gravityScale, insertionSpeed, atmosphere } = poultryInMotion;
    const ship = launch(gravityScale, insertionSpeed, atmosphere);
    let previous = ship.x;
    for (let pass = 0; pass < 3; pass++) {
      let outer = 0;
      for (let i = 0; i < 5 / dt; i++) {
        step(ship);
        if (i >= 4 / dt) outer = Math.max(outer, Math.hypot(ship.x, ship.y));
      }
      expect(ship.crashed).toBe(false);
      expect(outer).toBeLessThan(previous);
      previous = outer;
    }
    const forecast = { ...ship };
    for (let i = 0; i < 6 / dt; i++) step(forecast);
    expect(forecast.crashed).toBe(true);
    expect(Math.hypot(forecast.x, forecast.y)).toBeCloseTo(radius);
    expect(ship.crashed).toBe(false);
    for (let i = 0; i < 6 / dt; i++) step(ship);
    expect(ship).toEqual(forecast);
  });

  it("keeps the original lunar launch and inverse-square pull", () => {
    const ship = launch(1);
    expect(ship.mu).toBe(5_000_000);
    expect(ship.vy).toBe(-Math.sqrt(5_000_000 / 245));
    expect(gravity(ship.mu, 100)).toBe(500);
    expect(gravity(ship.mu, 200)).toBe(125);
  });

  it("keeps each flight and its forecast in their own gravity field", () => {
    const moon = launch(1);
    const heavy = launch(4);
    expect(heavy.vy).toBe(2 * moon.vy);
    expect(gravity(heavy.mu, heavy.x)).toBe(4 * gravity(moon.mu, moon.x));
    const forecast = { ...heavy };
    for (let i = 0; i < 720; i++) step(forecast);
    for (let i = 0; i < 720; i++) {
      step(moon);
      step(heavy);
    }
    expect(heavy).toEqual(forecast);
    expect(Math.hypot(heavy.x, heavy.y)).toBeCloseTo(245, 1);
    expect(Math.hypot(moon.x, moon.y)).toBeCloseTo(245, 2);
  });

  it("allows recovery inside the warning zone", () => {
    const ship = launch(1);
    const distance = () => Math.hypot(ship.x, ship.y);
    for (let i = 0; i < 75; i++) step(ship, 0, -95);
    for (let i = 0; i < 720 && distance() < warningRadius; i++) step(ship);
    expect(distance()).toBeGreaterThanOrEqual(warningRadius);
    const forecast = { ...ship };
    for (let i = 0; i < 720; i++) step(forecast);
    expect(forecast.crashed).toBe(true);
    expect(Math.hypot(forecast.x, forecast.y)).toBeGreaterThanOrEqual(
      beltRadius,
    );
    for (let i = 0; i < 130; i++) {
      const brake = -95 / Math.hypot(ship.vx, ship.vy);
      step(ship, ship.vx * brake, ship.vy * brake);
    }
    for (let i = 0; i < 500; i++) step(ship);
    expect(distance()).toBeLessThan(warningRadius);
    expect(ship.crashed).toBe(false);
  });
  it("ends a flight on the first step crossing the belt in any direction", () => {
    for (const angle of [0, Math.PI, -Math.PI / 3]) {
      const x = Math.cos(angle),
        y = Math.sin(angle);
      const ship = {
        ...launch(1),
        x: x * (beltRadius - 1),
        y: y * (beltRadius - 1),
        vx: x * 100,
        vy: y * 100,
      };
      expect(step(ship)).toBeUndefined();
      expect(step(ship)).toBe("belt");
      expect(ship.crashed).toBe(true);
      const wreck = { ...ship };
      step(ship, -95);
      expect(ship).toEqual(wreck);
    }
  });
  it("maintains a circular orbit for a minute", () => {
    const ship = launch(1);
    for (let i = 0; i < 60 / dt; i++) step(ship);
    expect(Math.hypot(ship.x, ship.y)).toBeCloseTo(245, 2);
  });
  it("predicts the same impact after a retrograde burn", () => {
    const ship = launch(1);
    for (let i = 0; i < 70; i++) step(ship, 0, 95);
    const forecast = { ...ship };
    for (let i = 0; i < 720; i++) step(forecast);
    expect(forecast.crashed).toBe(true);
    expect(Math.hypot(forecast.x, forecast.y)).toBeCloseTo(radius);
    for (let i = 0; i < 800; i++) step(ship);
    expect(ship).toEqual(forecast);
  });
  it("detects a crossing even if both endpoints are outside", () => {
    const ship = { ...launch(1), vx: -100000, vy: 0 };
    step(ship);
    expect(ship.crashed).toBe(true);
    expect(ship.x).toBeCloseTo(radius);
  });
});
