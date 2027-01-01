import type { resources } from "../../../../i18n";
import { radius, warningRadius } from "./physics";
import { formatTime } from "./scores";

export type FlightCopy = typeof resources.en.periapsis.flight;

export function flightWarning(
  warnings: FlightCopy["warnings"],
  predicted: "planet" | "belt" | "chicken" | "spit" | "voyager" | undefined,
  nearBelt: boolean,
  mobile: boolean,
  inAtmosphere = false,
) {
  if (predicted === "belt") return mobile ? warnings.touchBelt : warnings.belt;
  if (predicted === "chicken") return warnings.chicken;
  if (predicted === "voyager") return warnings.voyager;
  if (predicted === "spit") return warnings.spit;
  if (predicted === "planet") return warnings.planet;
  if (inAtmosphere) return warnings.drag;
  return nearBelt ? warnings.near : "";
}

// Boundaries are measured from the planet's centre, independent of the forecast.
export const zones = [
  { label: "low", from: 0, risk: "danger" },
  { label: "inner", from: radius + 40, risk: "caution" },
  { label: "safe", from: radius + 85, risk: "safe" },
  { label: "outer", from: radius + 200, risk: "caution" },
  { label: "belt", from: warningRadius, risk: "danger" },
] as const;

export function flightZone(distance: number) {
  for (let i = zones.length - 1; i > 0; i--) {
    if (distance >= zones[i].from) return zones[i];
  }
  return zones[0];
}

export function bindTelemetry(hud: HTMLElement, labels: FlightCopy["zones"]) {
  const timer = hud.querySelector(".level-time")!;
  const panel = hud.querySelector<HTMLElement>(".flight-zone")!;
  const label = panel.querySelector("output")!;
  const segments = panel.querySelectorAll(".zone-meter span");
  let previousTime = -1;
  let previousZone: ReturnType<typeof flightZone> | undefined;

  return (centiseconds: number, distance: number) => {
    if (centiseconds !== previousTime) {
      timer.textContent = formatTime(centiseconds);
      previousTime = centiseconds;
    }
    const zone = flightZone(distance);
    if (zone === previousZone) return;
    previousZone = zone;
    label.textContent = labels[zone.label];
    panel.dataset.risk = zone.risk;
    segments.forEach((segment, i) =>
      segment.classList.toggle("active", zones[i] === zone),
    );
  };
}
