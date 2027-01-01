import { resources } from "../../../../i18n";
import { martianOrbit } from "../game/course";
import { launch, radius, step, warningRadius } from "../game/physics";
import { bindTelemetry, flightWarning, flightZone } from "../game/telemetry";

const { zones, warnings } = resources.en.periapsis.flight;
it("keeps the whole unpowered Mars orbit in the safe zone", () => {
  const ship = launch(martianOrbit.gravityScale, martianOrbit.insertionSpeed);
  const visited = new Set<string>();
  for (let tick = 0; tick < 1500; tick++) {
    step(ship);
    visited.add(zones[flightZone(Math.hypot(ship.x, ship.y)).label]);
  }
  expect(visited).toEqual(new Set(["Safe zone"]));
});

it.each([
  [radius, "Too low"],
  [radius + 40, "Low orbit"],
  [radius + 85, "Safe zone"],
  [radius + 200, "Outer orbit"],
  [warningRadius, "Near belt"],
] as const)("shows the correct zone at distance %i", (distance, expected) => {
  expect(zones[flightZone(distance).label]).toBe(expected);
});

it("shows the level time and moves a single indicator as the ship changes zones", () => {
  const hud = document.createElement("section");
  hud.innerHTML = `<output class="level-time"></output>
    <div class="flight-zone"><output></output>
      <span class="zone-meter">${"<span></span>".repeat(5)}</span>
    </div>`;
  const update = bindTelemetry(hud, zones);
  const timer = hud.querySelector(".level-time")!;
  const active = () =>
    Array.from(hud.querySelectorAll(".zone-meter span"), (segment, index) =>
      segment.classList.contains("active") ? index : -1,
    ).filter((index) => index >= 0);
  update(6182, warningRadius);
  expect(timer.textContent).toBe("1:01.82");
  expect(active()).toEqual([4]);
  update(0, 245);
  expect(timer.textContent).toBe("0:00.00");
  expect(active()).toEqual([2]);
  expect(hud.querySelector(".flight-zone output")!.textContent).toBe(
    "Safe zone",
  );
});

it("shows drag during a pass but prioritizes an incoming collision", () => {
  expect(flightWarning(warnings, undefined, false, false, true)).toContain(
    "drag",
  );
  expect(flightWarning(warnings, "planet", false, true, true)).toContain(
    "Impact",
  );
  expect(flightWarning(warnings, undefined, false, false)).toBe("");
});

it("separates the current flight zone from a predicted belt crossing", () => {
  const ship = launch(1);
  ship.x = radius + 81;
  ship.vx = 400;
  const future = { ...ship };
  let impact: ReturnType<typeof step>;
  for (let i = 0; i < 720 && !impact; i++) impact = step(future);
  expect(impact).toBe("belt");
  expect(zones[flightZone(ship.x).label]).toBe("Low orbit");
  expect(flightWarning(warnings, impact, false, false)).toContain(
    "Asteroid belt ahead · Press S",
  );
  expect(flightWarning(warnings, impact, false, true)).toContain(
    "Asteroid belt ahead · Brake",
  );
});
