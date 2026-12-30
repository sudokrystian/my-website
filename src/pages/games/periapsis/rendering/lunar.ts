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
