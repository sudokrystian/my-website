import apolloSite from "../assets/images/apollo-site.webp";
import moonSurface from "../assets/images/moon.webp";

let cachedMoon: HTMLCanvasElement | undefined;

export function moon() {
  if (cachedMoon) return cachedMoon;

  // Keep the original 480-unit lunar disk and Apollo coordinates, with
  // a half-diameter of transparent space on each side for the halo.
  const radius = 240;
  const size = 2 * radius;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 2 * 768;
  const c = canvas.getContext("2d")!;
  c.translate(canvas.width / 2, canvas.height / 2);
  const scale = canvas.width / (4 * radius);
  c.scale(scale, scale);

  const halo = c.createRadialGradient(0, 0, radius, 0, 0, radius * 1.56);
  halo.addColorStop(0, "#93b7ff55");
  halo.addColorStop(1, "transparent");
  // Keep the collision boundary visible even while the surface loads.
  const fallback = c.createRadialGradient(-120, -120, 0, 0, 0, radius);
  fallback.addColorStop(0, "#ced6e3");
  fallback.addColorStop(1, "#263954");

  const surface = new Image();
  const site = new Image();
  function paint() {
    c.clearRect(-size, -size, 2 * size, 2 * size);
    c.fillStyle = halo;
    c.fillRect(-size, -size, 2 * size, 2 * size);
    if (surface.naturalWidth) {
      c.drawImage(surface, -radius, -radius, 2 * radius, 2 * radius);
    } else {
      c.fillStyle = fallback;
      c.beginPath();
      c.arc(0, 0, radius, 0, 2 * Math.PI);
      c.fill();
    }
    if (site.naturalWidth) {
      c.save();
      c.rotate(-0.38);
      // The 2× render places the lander's center 64 units in and 100 down.
      const ground = -radius + 38;
      c.drawImage(site, -112, ground - 100, 240, 160);
      c.restore();
    }
  }
  paint();
  surface.onload = site.onload = paint;
  surface.src = moonSurface;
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
