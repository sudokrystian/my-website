import { dt, launch, radius, step } from "./physics";
describe("Periapsis", () => {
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
