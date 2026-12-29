import {
  beltRadius,
  dt,
  launch,
  radius,
  step,
  warningRadius,
} from "../game/physics";
describe("Periapsis", () => {
  it("allows recovery inside the warning zone", () => {
    const ship = launch();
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
        x: x * (beltRadius - 1),
        y: y * (beltRadius - 1),
        vx: x * 100,
        vy: y * 100,
        crashed: false,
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
    const ship = launch();
    for (let i = 0; i < 60 / dt; i++) step(ship);
    expect(Math.hypot(ship.x, ship.y)).toBeCloseTo(245, 2);
  });
  it("predicts the same impact after a retrograde burn", () => {
    const ship = launch();
    for (let i = 0; i < 70; i++) step(ship, 0, 95);
    const forecast = { ...ship };
    for (let i = 0; i < 720; i++) step(forecast);
    expect(forecast.crashed).toBe(true);
    expect(Math.hypot(forecast.x, forecast.y)).toBeCloseTo(radius);
    for (let i = 0; i < 800; i++) step(ship);
    expect(ship).toEqual(forecast);
  });
  it("detects a crossing even if both endpoints are outside", () => {
    const ship = { ...launch(), vx: -100000, vy: 0 };
    step(ship);
    expect(ship.crashed).toBe(true);
    expect(ship.x).toBeCloseTo(radius);
  });
});
