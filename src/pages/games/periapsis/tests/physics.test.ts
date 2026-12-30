import {
  beltRadius,
  dt,
  gravity,
  launch,
  radius,
  step,
  warningRadius,
} from "../game/physics";
describe("Periapsis", () => {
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
