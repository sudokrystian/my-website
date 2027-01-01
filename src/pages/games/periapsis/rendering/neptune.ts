import neptuneSurface from "../assets/images/neptune.webp";

let cached: HTMLCanvasElement | undefined;

export function neptune() {
  if (cached) return cached;

  const radius = 384;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = radius * 4;
  const c = canvas.getContext("2d")!;
  c.translate(2 * radius, 2 * radius);

  const halo = c.createRadialGradient(0, 0, radius, 0, 0, radius * 1.64);
  halo.addColorStop(0, "#95deff88");
  halo.addColorStop(0.1, "#478bff58");
  halo.addColorStop(0.4, "#215cf123");
  halo.addColorStop(1, "#215cf100");
  c.fillStyle = halo;
  c.fillRect(-2 * radius, -2 * radius, canvas.width, canvas.height);

  // Keep the collision disk visible during the first image decode.
  const fallback = c.createRadialGradient(-180, -180, 0, 0, 0, radius);
  fallback.addColorStop(0, "#65caff");
  fallback.addColorStop(1, "#102661");
  c.fillStyle = fallback;
  c.beginPath();
  c.arc(0, 0, radius, 0, 2 * Math.PI);
  c.fill();

  const surface = new Image();
  surface.onload = () => {
    c.drawImage(surface, -radius, -radius, radius * 2, radius * 2);
  };
  surface.src = neptuneSurface;
  cached = canvas;
  return canvas;
}
