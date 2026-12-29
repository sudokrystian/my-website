import { createNoise } from "./noise";

let cached: HTMLCanvasElement | undefined;
const clamp = (n: number) => Math.max(0, Math.min(1, n));

export function uranus() {
  if (cached) return cached;
  const radius = 240;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = radius * 4;
  const c = canvas.getContext("2d")!;
  const clouds = c.createImageData(radius * 2, radius * 2);
  const noise = createNoise(1781);
  const tilt = -1.23;
  const opening = 0.38;
  const axis = Math.sqrt(1 - opening ** 2);

  // Paint in equatorial coordinates, then turn the entire system on its side.
  for (let i = 0; i < clouds.data.length; i += 4) {
    const x = (((i / 4) % clouds.width) + 0.5) / radius - 1;
    const y = (Math.floor(i / 4 / clouds.width) + 0.5) / radius - 1;
    const depth = 1 - x * x - y * y;
    if (depth <= 0) continue;
    const z = Math.sqrt(depth);
    const u = Math.atan2(x, axis * z + opening * y);
    const v = Math.asin(opening * z - axis * y);
    const jet =
      v + 0.018 * noise(5 * u, 13 * v) + 0.006 * noise(18 * u, 65 * v);
    const wisps =
      noise(3 * u, 52 * jet) +
      0.55 * noise(14 * u, 125 * jet) +
      0.24 * noise(64 * u, 280 * jet);
    const bands = 0.45 * Math.sin(17 * jet) + 0.22 * Math.cos(38 * jet) + wisps;
    // A broad pale hood with a bright, broken cloud collar along its edge.
    const cap = clamp((jet - 0.54 + 0.05 * wisps) * 3);
    const latitude = (jet - 0.62) / 0.036;
    const collar = Math.exp(-latitude * latitude) * (0.7 + 0.6 * wisps);
    const ice = clamp(0.17 + 0.16 * bands + 0.59 * cap + 0.47 * collar);
    const sun = 0.24 * x - 0.72 * y + 0.65 * z;
    const light = Math.sqrt(clamp(sun + 0.08));
    const rim = (1 - z) ** 2.5;
    clouds.data[i] = 4 + light * (46 + 173 * ice) + 85 * rim;
    clouds.data[i + 1] = 23 + light * (170 + 52 * ice + 13 * bands) + 154 * rim;
    clouds.data[i + 2] = 57 + light * (157 + 23 * ice + 7 * bands) + 167 * rim;
    clouds.data[i + 3] = 255;
  }

  c.translate(2 * radius, 2 * radius);
  c.rotate(tilt);
  const halo = c.createRadialGradient(0, 0, radius, 0, 0, radius * 1.55);
  halo.addColorStop(0, "#7ffafd8a");
  halo.addColorStop(0.14, "#21cee846");
  halo.addColorStop(1, "#0061cc00");
  c.fillStyle = halo;
  c.fillRect(-2 * radius, -2 * radius, 4 * radius, 4 * radius);

  // The planet shades the lower arc. Soft, wider strokes survive phone-scale sampling.
  const silver = c.createLinearGradient(-radius * 1.94, 0, radius * 1.94, 0);
  silver.addColorStop(0, "#bdeaff");
  silver.addColorStop(0.24, "#6686bc");
  silver.addColorStop(0.52, "#446299");
  silver.addColorStop(0.86, "#c8faff");
  silver.addColorStop(1, "#e5ffff");
  function rings(front: boolean) {
    c.save();
    c.strokeStyle = silver;
    const start = front ? 0 : Math.PI;
    for (const [orbit, width, opacity] of [
      [1.46, 3, 0.21],
      [1.54, 4, 0.48],
      [1.59, 3, 0.23],
      [1.76, 5, 0.8],
      [1.8, 3, 0.31],
      [1.94, 3, 0.2],
    ]) {
      c.beginPath();
      c.ellipse(
        0,
        0,
        radius * orbit,
        radius * orbit * opening,
        0,
        start,
        start + Math.PI,
      );
      c.lineWidth = width;
      c.globalAlpha = opacity;
      c.stroke();
    }
    c.restore();
  }
  rings(false);
  const globe = document.createElement("canvas");
  globe.width = globe.height = 2 * radius;
  globe.getContext("2d")!.putImageData(clouds, 0, 0);
  c.drawImage(globe, -radius, -radius);
  rings(true);
  cached = canvas;
  return canvas;
}
