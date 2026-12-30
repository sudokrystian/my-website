import marsSurface from "../assets/images/mars.webp";

let cached: HTMLCanvasElement | undefined;

export function mars() {
  if (cached) return cached;

  // The central half of the sprite matches the collision disk.
  const radius = 384;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = radius * 4;
  const c = canvas.getContext("2d")!;
  c.translate(2 * radius, 2 * radius);

  const halo = c.createRadialGradient(0, 0, radius, 0, 0, radius * 1.65);
  halo.addColorStop(0, "#ff753cc9");
  halo.addColorStop(0.1, "#ff582943");
  halo.addColorStop(1, "#fd391000");
  c.fillStyle = halo;
  c.fillRect(-2 * radius, -2 * radius, canvas.width, canvas.height);

  // Show the planet immediately, even on a slow first visit to Mars.
  const fallback = c.createRadialGradient(-180, -180, 0, 0, 0, radius);
  fallback.addColorStop(0, "#ff955b");
  fallback.addColorStop(1, "#551f2a");
  c.fillStyle = fallback;
  c.beginPath();
  c.arc(0, 0, radius, 0, 2 * Math.PI);
  c.fill();

  const surface = new Image();
  surface.onload = () => {
    c.drawImage(surface, -radius, -radius, radius * 2, radius * 2);
  };
  surface.src = marsSurface;
  cached = canvas;
  return canvas;
}
