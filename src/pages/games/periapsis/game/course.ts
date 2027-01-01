import { gravityScale } from "./planetaryGravity";
import type { Atmosphere } from "./physics";

export const firstFlight = {
  name: "First Flight",
  body: "the Moon",
  gravityScale: gravityScale.moon,
  insertionSpeed: 1,
  gateRadius: 45,
  gates: [
    { x: 0, y: -245 },
    { x: -187, y: 0 },
  ],
  hint: "Tap S or briefly thrust toward the moon to bend your path.",
  touchHint: "Tap Brake to bend your path toward the Moon.",
};
export const martianOrbit = {
  name: "Martian Orbit",
  body: "Mars",
  gravityScale: gravityScale.mars,
  insertionSpeed: 0.97,
  gateRadius: 32,
  gates: [
    { x: 0, y: -245 },
    { x: -260, y: 0 },
    { x: 150, y: 70 },
  ],
};
export const poultryInMotion = {
  name: "Poultry in Motion",
  body: "Jupiter",
  gravityScale: gravityScale.jupiter,
  insertionSpeed: 0.85,
  atmosphere: { height: 75, drag: 0.0015 },
  chickens: "crossing" as const,
  gateRadius: 34,
  gates: [
    { x: 201, y: -140 },
    { x: -132, y: 48 },
    { x: 275, y: 0 },
    { x: 155, y: 85 },
  ],
};
export const lordOfTheWings = {
  name: "Lord of the Wings",
  body: "Saturn",
  gravityScale: gravityScale.saturn,
  insertionSpeed: 0.94,
  chickens: "flock" as const,
  gateRadius: 34,
  gates: [
    { x: 152, y: -182 },
    { x: -45, y: -218 },
    { x: -142, y: 60 }, // Cassini Division at the left ring tip.
    { x: -40, y: 246 },
    { x: 240, y: -102 }, // Follow the ring axis beyond the right tip.
  ],
};
export const theGoldenGoose = {
  name: "The Golden Goose",
  body: "Uranus",
  gravityScale: gravityScale.uranus,
  insertionSpeed: 0.96,
  gateRadius: 34,
  gates: [
    { x: 196, y: -141 },
    { x: -141, y: 15 },
    { x: 26, y: 151 },
    { x: 65, y: -289 },
    { x: -209, y: -145 },
    { x: -160, y: 171 },
    { x: 145, y: 230 },
    { x: 279, y: -80 },
  ],
};
export type Course = typeof martianOrbit & {
  atmosphere?: Atmosphere;
  chickens?: "crossing" | "flock";
  hint?: string;
  touchHint?: string;
};

export const courses: Course[] = [
  firstFlight,
  martianOrbit,
  poultryInMotion,
  lordOfTheWings,
  ...(import.meta.env.DEV ? [theGoldenGoose] : []),
];

export function advance(
  { gates, gateRadius }: Course,
  index: number,
  from: { x: number; y: number },
  to: { x: number; y: number },
) {
  const target = gates[index];
  if (!target) return index;
  const dx = to.x - from.x,
    dy = to.y - from.y;
  const length2 = dx * dx + dy * dy;
  const x = target.x - from.x,
    y = target.y - from.y;
  const t = length2 ? Math.max(0, Math.min(1, (x * dx + y * dy) / length2)) : 0;
  return Math.hypot(x - dx * t, y - dy * t) <= gateRadius ? index + 1 : index;
}

export function drawGate(
  { gates, gateRadius }: Course,
  c: CanvasRenderingContext2D,
  index: number,
  scale: number,
  active: number,
) {
  const target = gates[index];
  if (!target) return;
  c.save();
  c.translate(target.x, target.y);
  const current = index === active;
  const passed = index < active;
  c.strokeStyle = current ? "#66ffc8" : passed ? "#63899d" : "#b3c9f8";
  if (!current && !passed) c.setLineDash([5 / scale, 4 / scale]);
  c.lineWidth = (current ? 3 : 1.6) / scale;
  c.shadowBlur = current ? 14 : 0;
  c.shadowColor = "#24ffaf";
  c.beginPath();
  c.arc(0, 0, gateRadius, 0, Math.PI * 2);
  c.fillStyle = current ? "#46ffb620" : "#09183288";
  c.fill();
  c.stroke();
  c.scale(1 / scale, 1 / scale);
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillStyle = current ? "#a5ffdf" : "#d6e5ff";
  c.font = "bold 15px monospace";
  c.fillText(passed ? "✓" : String(index + 1), 0, 0);
  c.restore();
}
