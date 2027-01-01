import { flightAt } from "../motion/blackHole";
import { frames } from "../../games/periapsis/rendering/chickenSprite";

it("turns back and gains distance before the final dive", () => {
  const approach = flightAt(1);
  const turn = flightAt(1.65);
  const escape = flightAt(2.75);
  expect(approach.turn).toBe(0);
  expect(turn.radius).toBeLessThan(approach.radius);
  expect(escape.turn).toBe(1);
  expect(escape.radius).toBeGreaterThan(turn.radius);
  expect(escape.stretch).toBe(0);
});

it("accelerates into the shadow with a continuous stretch and valid wing frames", () => {
  let previous = flightAt(2.75);
  let speed = 0;
  for (let tick = 166; tick <= 300; tick++) {
    const pose = flightAt(tick / 60);
    expect(pose.frame).toBeGreaterThanOrEqual(0);
    expect(pose.frame).toBeLessThan(frames);
    expect(pose.stretch).toBeGreaterThanOrEqual(previous.stretch);
    expect(previous.radius - pose.radius).toBeGreaterThan(speed);
    speed = previous.radius - pose.radius;
    previous = pose;
  }
  expect(previous.stretch).toBe(1);
  expect(previous.radius).toBeLessThan(0);
});
