import { radius, warningRadius } from "./physics";
import { formatTime } from "./scores";

export function flightWarning(
  predicted: "planet" | "belt" | "chicken" | undefined,
  nearBelt: boolean,
  mobile: boolean,
  inAtmosphere = false,
) {
  if (predicted === "belt")
    return mobile
      ? "⚠ Asteroid belt ahead · Brake!"
      : "⚠ Asteroid belt ahead · Press S to brake!";
  if (predicted === "chicken") return "⚠ Chicken on your path!";
  if (predicted === "planet") return "⚠ Impact ahead!";
  if (inAtmosphere) return "⚠ Atmospheric drag";
  return nearBelt ? "⚠ Near asteroid belt" : "";
}

// Boundaries are measured from the planet's centre, independent of the forecast.
export const zones = [
  { label: "Too low", from: 0, risk: "danger" },
  { label: "Low orbit", from: radius + 40, risk: "caution" },
  { label: "Safe zone", from: radius + 85, risk: "safe" },
  { label: "Outer orbit", from: radius + 200, risk: "caution" },
  { label: "Near belt", from: warningRadius, risk: "danger" },
];

export function flightZone(distance: number) {
  for (let i = zones.length - 1; i > 0; i--) {
    if (distance >= zones[i].from) return zones[i];
  }
  return zones[0];
}

export function bindTelemetry(hud: HTMLElement) {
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
    label.textContent = zone.label;
    panel.dataset.risk = zone.risk;
    segments.forEach((segment, i) =>
      segment.classList.toggle("active", zones[i] === zone),
    );
  };
}
