import { createNoise } from "./noise";
import { drawCassini } from "./cassini";

let cached: HTMLCanvasElement | undefined;
let foreground: HTMLCanvasElement;
const tilt = 0.4;
const clamp = (x: number) => Math.max(0, Math.min(1, x));

// Optical density by equatorial radius. The same profile casts the shadow.
function ringDensity(r: number) {
  if (r < 1.14 || r > 2.08) return 0;
  const grooves =
    0.08 * Math.sin(167 * r) +
    0.06 * Math.sin(351 * r) +
    0.04 * Math.cos(575 * r);
  if (r < 1.41) return (0.25 + grooves) * clamp((r - 1.14) * 9);
  if (r < 1.77) return clamp(0.82 + grooves + 0.1 * Math.cos(41 * r));
  if (r < 1.855) return 0.04; // Cassini Division
  if (r > 2.01 && r < 2.026) return 0.12;
  return (0.64 + grooves) * clamp((2.08 - r) * 90);
}

export function saturn() {
  if (cached) return cached;
  const radius = 240;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = radius * 4;
  const c = canvas.getContext("2d")!;
  const surface = c.createImageData(canvas.width, canvas.height);
  const pixels = surface.data;
  const noise = createNoise(608);
  foreground = document.createElement("canvas");
  foreground.width = foreground.height = radius * 2;
  const front = foreground.getContext("2d")!;
  const rings = front.createImageData(radius * 2, radius * 2);
  const sin = Math.sin(tilt),
    cos = Math.cos(tilt);
  const opening = 0.34,
    axis = Math.sqrt(1 - opening ** 2);
  const sunX = -0.69,
    sunY = -0.32,
    sunZ = Math.sqrt(1 - sunX ** 2 - sunY ** 2);
  const sunElevation = -axis * sunY + opening * sunZ;

  for (let i = 0; i < pixels.length; i += 4) {
    const px = (i / 4) % surface.width;
    const py = Math.floor(i / 4 / surface.width);
    const sx = (px + 0.5) / radius - 2;
    const sy = (py + 0.5) / radius - 2;
    // Work in a frame where the projected equator runs horizontally.
    const x = cos * sx - sin * sy;
    const y = sin * sx + cos * sy;
    const depth = 1 - x * x - y * y;
    const z = Math.sqrt(Math.max(0, depth));
    if (depth > 0) {
      const north = opening * z - axis * y;
      const u = Math.atan2(x, axis * z + opening * y);
      const v = Math.asin(north);
      const flow =
        v + 0.012 * noise(6 * u, 14 * v) + 0.005 * noise(24 * u, 43 * v);
      const silk =
        noise(3 * u, 64 * flow) +
        0.5 * noise(15 * u, 185 * flow) +
        0.25 * noise(65 * u, 310 * v);
      const amber = clamp(
        0.4 +
          0.24 * Math.sin(18 * flow) +
          0.1 * Math.cos(49 * flow) +
          0.38 * silk,
      );
      const pole = clamp((Math.abs(flow) - 0.57) * 1.65);
      const sun = x * sunX + y * sunY + z * sunZ;
      // Trace a ray from the cloud tops toward the sun through the ring plane.
      const t = -north / sunElevation;
      const shadow =
        t > 0
          ? ringDensity(Math.hypot(x + t * sunX, (y + t * sunY) / opening))
          : 0;
      const light =
        0.105 + 0.98 * Math.sqrt(clamp(sun + 0.045)) * (1 - 0.76 * shadow);
      const rim = (1 - z) ** 3;
      pixels[i] = 9 + light * (267 - 42 * amber - 118 * pole) + 96 * rim;
      pixels[i + 1] = 13 + light * (236 - 78 * amber - 65 * pole) + 87 * rim;
      pixels[i + 2] = 31 + light * (177 - 97 * amber + 4 * pole) + 83 * rim;
      pixels[i + 3] = 255;
    }

    // Intersect the viewing ray with the rings, skipping the far side behind Saturn.
    const ringZ = (y * axis) / opening;
    if (depth > 0 && ringZ < z) continue;
    const r = Math.sqrt(x * x + (y / opening) ** 2);
    const opacity = ringDensity(r);
    if (!opacity) continue;
    const towardSun = x * sunX + y * sunY + ringZ * sunZ;
    const shade =
      towardSun < 0 ? clamp((1.09 - r * r + towardSun * towardSun) * 5) : 0;
    const value =
      (0.87 + 0.08 * Math.cos(37 * r) + 0.07 * Math.sin(117 * r)) *
      (1 - 0.68 * shade);
    // Keep only the bands crossing the disc in front of Cassini.
    const layer = depth > 0 ? rings.data : pixels;
    const j = depth > 0 ? 4 * ((py - radius) * rings.width + px - radius) : i;
    layer[j] = 255 * value;
    layer[j + 1] = 226 * value;
    layer[j + 2] = 185 * value + 18;
    layer[j + 3] = 255 * opacity;
  }
  front.putImageData(rings, 0, 0);
  c.putImageData(surface, 0, 0);
  c.translate(2 * radius, 2 * radius);
  const glow = c.createRadialGradient(0, 0, radius, 0, 0, radius * 1.5);
  glow.addColorStop(0, "#ffe8a6ac");
  glow.addColorStop(0.15, "#efb96b38");
  glow.addColorStop(1, "#e29c4800");
  c.globalCompositeOperation = "destination-over";
  // Earth peeks through the Cassini Division at the right ansa.
  c.save();
  c.rotate(-tilt);
  c.translate(1.8125 * radius, 0);
  c.fillStyle = "#84daff";
  c.shadowColor = "#359fff";
  c.shadowBlur = 7;
  c.beginPath();
  c.arc(0, 0, 4.5, 0, 2 * Math.PI);
  c.fill();
  c.restore();
  c.fillStyle = glow;
  c.fillRect(-2 * radius, -2 * radius, 4 * radius, 4 * radius);
  cached = canvas;
  return canvas;
}

export function drawSaturnForeground(
  c: CanvasRenderingContext2D,
  radius: number,
  seconds: number,
  reducedMotion: boolean,
) {
  c.save();
  c.scale(radius, radius);
  c.beginPath();
  c.arc(0, 0, 1, 0, 2 * Math.PI);
  c.clip();
  c.rotate(-tilt);
  drawCassini(c, seconds, reducedMotion);
  c.restore();
  c.drawImage(foreground, -radius, -radius, 2 * radius, 2 * radius);
}
