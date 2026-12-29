import { createNoise } from "./noise";
import apolloSite from "../assets/images/apollo-site.svg";

let cachedMoon: HTMLCanvasElement | undefined;

export function moon() {
  if (cachedMoon) return cachedMoon;
  const radius = 240;
  const size = radius * 2;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size * 2;
  const c = canvas.getContext("2d")!;
  const surface = c.createImageData(size, size);
  const noise = createNoise(718);
  const clamp = (n: number) => Math.max(0, Math.min(1, n));
  const depth = new Float32Array(size * size);
  const relief = new Float32Array(size * size);
  const rock = new Float32Array(size * size);

  for (let i = 0; i < depth.length; i++) {
    const x = (i % size) + 0.5 - radius;
    const y = Math.floor(i / size) + 0.5 - radius;
    const z = Math.sqrt(Math.max(0, radius ** 2 - x * x - y * y));
    if (!z) continue;
    depth[i] = z;
    const u = Math.atan2(x, z);
    const v = Math.asin(y / radius);
    const ridges = noise(26 * u, 26 * v);
    const grit = noise(96 * u, 96 * v) + noise(210 * u, 210 * v) * 0.6;
    // Dark basalt plains are smoother than the surrounding highlands.
    const plains = clamp(
      3 *
        (noise(3 * u, 3 * v) +
          0.43 * noise(9 * u, 9 * v) +
          0.23 * ridges +
          0.1 * grit) +
        0.08,
    );
    rock[i] = 210 - 77 * plains + 26 * ridges + 24 * grit;
    relief[i] = (1 - 0.7 * plains) * (1.3 * ridges + 0.56 * grit);
  }

  // Chord distance on the sphere foreshortens impacts near the limb.
  function impact(cx: number, cy: number, r: number) {
    const cz = depth[cy * size + cx];
    if (!cz) return;
    const reach = Math.ceil(1.5 * r);
    for (
      let y = Math.max(0, cy - reach);
      y <= Math.min(size - 1, cy + reach);
      y++
    ) {
      for (
        let x = Math.max(0, cx - reach);
        x <= Math.min(size - 1, cx + reach);
        x++
      ) {
        const i = y * size + x;
        if (!depth[i]) continue;
        const d =
          Math.hypot(x - cx, y - cy, depth[i] - cz) / r +
          0.09 * noise(x / 6, y / 6);
        if (d >= 1.45) continue;
        const bowl = clamp((0.94 - d * d) * 1.45);
        const lip = Math.max(0, 1 - Math.abs(d - 1) * 3);
        relief[i] += r * (0.075 * lip ** 2 - 0.24 * bowl);
        rock[i] += 10 * lip - 20 * bowl;
      }
    }
  }

  impact(152, 189, 33);
  impact(295, 139, 23);
  impact(231, 329, 20);
  let seed = 43;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 950; i++) {
    impact(
      Math.floor(random() * size),
      Math.floor(random() * size),
      1.5 + random() ** 3 * (i < 70 ? 15 : 5),
    );
  }

  for (let i = 0; i < depth.length; i++) {
    if (!depth[i]) continue;
    const x = ((i % size) + 0.5) / radius - 1;
    const y = (Math.floor(i / size) + 0.5) / radius - 1;
    const z = depth[i] / radius;
    const sun = -0.65 * x - 0.52 * y + 0.55 * z;
    // Project the light onto the local tangent plane to shade crater walls.
    const dx = (relief[i + 1] - relief[i - 1]) / 2;
    const dy = ((relief[i + size] ?? 0) - (relief[i - size] ?? 0)) / 2;
    const slope = dx * (0.65 + sun * x) + dy * (0.52 + sun * y);
    const light =
      Math.sqrt(clamp(sun + 0.75 * slope + 0.04)) * clamp(4 * sun + 0.75);
    const value = rock[i] * (0.09 + 0.91 * light);
    const rim = (1 - z) ** 3;
    surface.data[4 * i] = value + 100 * rim;
    surface.data[4 * i + 1] = value + 8 + 130 * rim;
    surface.data[4 * i + 2] = value + 26 + 160 * rim;
    surface.data[4 * i + 3] = 255;
  }
  c.putImageData(surface, radius, radius);
  c.translate(size, size);
  const halo = c.createRadialGradient(0, 0, radius, 0, 0, radius * 1.56);
  halo.addColorStop(0, "#93b7ff55");
  halo.addColorStop(1, "transparent");
  c.globalCompositeOperation = "destination-over";
  c.fillStyle = halo;
  c.fillRect(-size, -size, size * 2, size * 2);
  // Stamp the site into the cached Moon once the artwork is ready.
  const site = new Image();
  site.onload = () => {
    c.globalCompositeOperation = "source-over";
    c.rotate(-0.38);
    // The lander's feet sit 90px below the top of the artwork.
    const ground = -radius + 38;
    c.drawImage(site, -100, ground - 90);
  };
  site.src = apolloSite;
  cachedMoon = canvas;
  return canvas;
}

const wing = new Path2D("M10 2 L-9 19 L-15 19 L-10 5 L-15 2 Z");
const stripe = new Path2D("M1 7 L-9 18 L-13 18 L-7 9 Z");
const hull = new Path2D(
  "M24 0 Q14 -6 0 -6 L-13 -4 L-10 0 L-13 4 L0 6 Q14 6 24 0",
);
const canopy = new Path2D("M14 0 Q6 -6 -2 -3 L-2 3 Q6 6 14 0");

export function fighter(
  c: CanvasRenderingContext2D,
  burning: boolean,
  now: number,
) {
  c.save();
  c.scale(0.94, 0.94);
  c.strokeStyle = "#112944";
  c.lineWidth = 1.5;
  for (const side of [-1, 1]) {
    c.save();
    c.scale(1, side);
    c.fillStyle = "#c2dbf4";
    c.fill(wing);
    c.stroke(wing);
    c.fillStyle = "#ff5c47";
    c.fill(stripe);
    c.fillStyle = "#59769c";
    c.fillRect(-15, 5, 16, 6);
    c.fillStyle = "#effaff";
    c.fillRect(-12, 6, 14, 2);
    c.shadowBlur = 10;
    c.shadowColor = "#36daff";
    c.fillStyle = "#46ecff";
    c.beginPath();
    c.moveTo(-14, 5);
    c.lineTo(burning ? -34 - 4 * Math.sin(now * 0.04) : -20, 8);
    c.lineTo(-14, 11);
    c.fill();
    c.fillStyle = "white";
    c.fillRect(-17, 7, 3, 2);
    c.restore();
  }
  c.fillStyle = "#f5faff";
  c.fill(hull);
  c.stroke(hull);
  c.fillStyle = "#1477b2";
  c.fill(canopy);
  c.stroke(canopy);
  c.fillStyle = "#87ffff";
  c.fillRect(0, -2, 7, 2);
  c.fillStyle = "#ff674d";
  c.fillRect(-10, -2, 5, 4);
  c.restore();
}
