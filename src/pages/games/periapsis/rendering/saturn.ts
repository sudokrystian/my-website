import saturnSurface from "../assets/images/saturn.webp";
import saturnRings from "../assets/images/saturn-rings.webp";
import { drawCassini } from "./cassini";

let cached: HTMLCanvasElement | undefined;
const rings = new Image();
const tilt = 0.4;

export function saturn() {
  if (cached) return cached;
  const radius = 384;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = radius * 4;
  const c = canvas.getContext("2d")!;
  c.translate(2 * radius, 2 * radius);

  const glow = c.createRadialGradient(0, 0, radius * 0.97, 0, 0, radius * 1.55);
  glow.addColorStop(0, "#ffce8300");
  glow.addColorStop(0.05, "#ffe7ad80");
  glow.addColorStop(0.1, "#ffc16b50");
  glow.addColorStop(0.25, "#ffb55224");
  glow.addColorStop(1, "#ee963600");

  const fallback = c.createRadialGradient(-100, -90, 0, 0, 0, radius);
  fallback.addColorStop(0, "#ffe6b4");
  fallback.addColorStop(0.7, "#c2996b");
  fallback.addColorStop(1, "#423641");
  const surface = new Image();
  function paint() {
    c.clearRect(-2 * radius, -2 * radius, canvas.width, canvas.height);
    if (surface.naturalWidth) {
      c.drawImage(surface, -radius, -radius, 2 * radius, 2 * radius);
    } else {
      c.fillStyle = fallback;
      c.beginPath();
      c.arc(0, 0, radius, 0, Math.PI * 2);
      c.fill();
    }
    c.save();
    c.globalCompositeOperation = "screen";
    c.fillStyle = glow;
    c.fillRect(-2 * radius, -2 * radius, canvas.width, canvas.height);

    // Earth peeks through the Cassini Division at the right ansa.
    c.rotate(-tilt);
    c.fillStyle = "#84daff";
    c.shadowColor = "#359fff";
    c.shadowBlur = 11;
    c.beginPath();
    c.arc(1.8125 * radius, 0, 7, 0, 2 * Math.PI);
    c.fill();
    c.restore();
  }
  paint();
  surface.onload = paint;
  surface.src = saturnSurface;
  rings.src = saturnRings;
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

  // Blender masks the far rings behind the globe. Only near rings cover Cassini.
  if (rings.naturalWidth) {
    const width = 4 * radius;
    const height = (width * rings.naturalHeight) / rings.naturalWidth;
    c.save();
    // Keep fine ringlets continuous when scaled down to a phone screen.
    c.imageSmoothingQuality = "medium";
    c.drawImage(rings, -width / 2, -height / 2, width, height);
    c.restore();
  }
}
