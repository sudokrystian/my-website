// Render once at briefing time. The central half of the sprite is solid ground.
let cached: HTMLCanvasElement | undefined;

export function mars() {
  if (cached) return cached;
  const canvas = document.createElement("canvas");
  const radius = 240;
  canvas.width = canvas.height = radius * 4;
  const c = canvas.getContext("2d")!;
  const surface = c.createImageData(radius * 2, radius * 2);

  // Seeded value noise keeps every ridge in the same place across retries.
  let seed = 472;
  const grid = Float32Array.from({ length: 65536 }, () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647 - 0.5;
  });
  function noise(x: number, y: number) {
    const i = Math.floor(x),
      j = Math.floor(y);
    const a = i + j * 256;
    x -= i;
    y -= j;
    x *= x * (3 - 2 * x);
    y *= y * (3 - 2 * y);
    const top = grid[a & 65535] * (1 - x) + grid[(a + 1) & 65535] * x;
    const bottom =
      grid[(a + 256) & 65535] * (1 - x) + grid[(a + 257) & 65535] * x;
    return top * (1 - y) + bottom * y;
  }
  const clamp = (n: number) => Math.max(0, Math.min(1, n));
  for (let i = 0; i < surface.data.length; i += 4) {
    const x = (((i / 4) % surface.width) + 0.5) / radius - 1;
    const y = (Math.floor(i / 4 / surface.width) + 0.5) / radius - 1;
    const depth = 1 - x * x - y * y;
    if (depth <= 0) continue;
    const z = Math.sqrt(depth);
    // Tilt the polar axis and wrap the texture around the visible hemisphere.
    const u = Math.atan2(0.96 * x + 0.28 * y, z);
    const v = Math.asin(0.96 * y - 0.28 * x);
    const warp = noise(5 * u, 6 * v) * 0.16 + noise(22 * u, 25 * v) * 0.05;
    const grain = noise(92 * u, 112 * v) * 0.16 + noise(210 * u, 260 * v) * 0.1;
    const dust =
      noise(3 * u, 4 * (v + warp)) +
      0.55 * noise(9 * u, 14 * (v + warp)) +
      0.26 * noise(30 * u, 45 * v) +
      grain;
    const plains = clamp(0.48 + 1.65 * dust);
    // A broken equatorial rift with a sunlit southern lip.
    const rift = v - 0.11 - warp * 0.65 - 0.05 * Math.sin(6 * u);
    const width = 0.052 * clamp(1 - ((u + 0.19) / 0.78) ** 2);
    const canyon = clamp((width - Math.abs(rift)) * 65);
    const lip = clamp((width * 0.5 - Math.abs(rift - width)) * 65);
    const ice = clamp((-v - 1.12 + warp + grain * 0.4) * 24);
    const sun = -0.68 * x - 0.46 * y + 0.57 * z;
    const light = Math.sqrt(clamp(sun + 0.09));
    const rim = (1 - z) ** 3;
    const shade =
      (0.42 + 0.67 * light) *
      (0.5 + 0.5 * clamp(3 * sun + 0.8)) *
      (1 + grain * 0.42 - 0.52 * canyon + 0.35 * lip);
    surface.data[i] = 15 + shade * (154 + 96 * plains + 60 * ice) + rim * 150;
    surface.data[i + 1] =
      10 + shade * (33 + 104 * plains + 145 * ice) + rim * 82;
    surface.data[i + 2] =
      28 + shade * (12 + 40 * plains + 176 * ice) + rim * 42;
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
    radius * 1.65,
  );
  glow.addColorStop(0, "#ff753cc9");
  glow.addColorStop(0.1, "#ff582943");
  glow.addColorStop(1, "#fd391000");
  c.globalCompositeOperation = "destination-over";
  c.fillStyle = glow;
  c.fillRect(0, 0, canvas.width, canvas.height);
  cached = canvas;
  return canvas;
}
