import { createNoise } from "./noise";

let cached: HTMLCanvasElement | undefined;
const clamp = (n: number) => Math.max(0, Math.min(1, n));

// Wrap the belts around a tilted sphere and bend the jets around the Red Spot.
export function jupiter() {
  if (cached) return cached;
  const radius = 240;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = radius * 4;
  const c = canvas.getContext("2d")!;
  const surface = c.createImageData(radius * 2, radius * 2);
  const noise = createNoise(1701);

  for (let i = 0; i < surface.data.length; i += 4) {
    const x = (((i / 4) % surface.width) + 0.5) / radius - 1;
    const y = (Math.floor(i / 4 / surface.width) + 0.5) / radius - 1;
    const depth = 1 - x * x - y * y;
    if (depth <= 0) continue;
    const z = Math.sqrt(depth);
    const u = Math.atan2(0.96 * x - 0.28 * y, z);
    const v = Math.asin(0.96 * y + 0.28 * x) - 0.09 * z;
    const sx = (u + 0.25) / 0.26;
    const sy = (v - 0.32) / 0.135;
    const eddy = noise(8 * u, 14 * v) * 0.05 + noise(26 * u, 50 * v) * 0.018;
    // Sample the planet's own cloud field through a vortex. The core turns
    // faster than the outskirts, pulling wisps of the adjacent belts inward.
    const stormY = sy + eddy * 4;
    const distance2 = sx * sx + stormY * stormY;
    const turn = 6 * Math.exp(-1.4 * distance2);
    const sin = Math.sin(turn),
      cos = Math.cos(turn);
    const longitude = u + 0.26 * (sx * (cos - 1) - stormY * sin);
    const latitude = v + eddy + 0.135 * (sx * sin + stormY * (cos - 1));
    const band = Math.abs(latitude);
    const streak =
      noise(4 * longitude, 60 * latitude) +
      0.45 * noise(12 * longitude, 160 * latitude) +
      0.26 * noise(90 * u, 300 * v);
    // Warm copper belts, cream zones and smoky blue polar clouds.
    const belts =
      clamp((0.106 - Math.abs(band - 0.255)) * 55) +
      0.68 * clamp((0.057 - Math.abs(band - 0.575)) * 70);
    const polar = clamp((band - 0.7) * 2.1);
    const rust = clamp(
      belts * 0.83 + 0.21 + streak * 0.54 + 0.11 * Math.sin(77 * latitude),
    );
    const spot = Math.exp(-1.7 * distance2) * (1 + 0.2 * streak);
    const cloud = 1 + 0.21 * streak;
    const sun = -0.68 * x - 0.42 * y + 0.6 * z;
    const light = (0.18 + 0.88 * Math.sqrt(clamp(sun + 0.09))) * cloud;
    const rim = (1 - z) ** 3;
    const pigment = rust + (0.93 - rust) * spot;
    const r = 255 - 86 * pigment - 87 * polar + 38 * spot;
    const g = 236 - 146 * pigment - 50 * polar - 38 * spot;
    const b = 194 - 134 * pigment - 12 * polar - 46 * spot;
    surface.data[i] = 9 + light * r + rim * 135;
    surface.data[i + 1] = 10 + light * g + rim * 110;
    surface.data[i + 2] = 24 + light * b + rim * 88;
    surface.data[i + 3] = 255;
  }
  c.putImageData(surface, radius, radius);
  const center = radius * 2;
  const glow = c.createRadialGradient(
    center,
    center,
    radius,
    center,
    center,
    radius * 1.6,
  );
  glow.addColorStop(0, "#ffca88b0");
  glow.addColorStop(0.12, "#f78a4038");
  glow.addColorStop(1, "#e5792600");
  c.globalCompositeOperation = "destination-over";
  c.fillStyle = glow;
  c.fillRect(0, 0, canvas.width, canvas.height);
  cached = canvas;
  return canvas;
}
