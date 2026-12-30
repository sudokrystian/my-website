import jupiterSurface from "../assets/images/jupiter.webp";

let cached: HTMLCanvasElement | undefined;

export function jupiter() {
  if (cached) return cached;

  // The central half of the sprite matches the collision disk.
  const radius = 384;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = radius * 4;
  const c = canvas.getContext("2d")!;
  c.translate(2 * radius, 2 * radius);

  // Carry the original golden halo just inside the limb to soften the seam.
  const glow = c.createRadialGradient(0, 0, radius * 0.96, 0, 0, radius * 1.6);
  glow.addColorStop(0, "#ffca8800");
  glow.addColorStop(0.045, "#ffca8833");
  glow.addColorStop(0.0625, "#ffda9980"); // Surface radius
  glow.addColorStop(0.1, "#ffb76a65");
  glow.addColorStop(0.18, "#f78a4038");
  glow.addColorStop(1, "#e5792600");

  // Show the planet immediately, even on a slow first visit to Jupiter.
  const fallback = c.createRadialGradient(0, 0, 0, 0, 0, radius);
  fallback.addColorStop(0, "#ffe3b2");
  fallback.addColorStop(0.8, "#b69778");
  fallback.addColorStop(1, "#302932");
  c.fillStyle = fallback;
  c.beginPath();
  c.arc(0, 0, radius, 0, 2 * Math.PI);
  c.fill();
  function drawGlow() {
    c.globalCompositeOperation = "screen";
    c.fillStyle = glow;
    c.fillRect(-radius * 2, -radius * 2, canvas.width, canvas.height);
    c.globalCompositeOperation = "source-over";
  }
  drawGlow();

  const surface = new Image();
  surface.onload = () => {
    c.clearRect(-radius * 2, -radius * 2, canvas.width, canvas.height);
    c.drawImage(surface, -radius, -radius, radius * 2, radius * 2);
    drawGlow();
  };
  surface.src = jupiterSurface;
  cached = canvas;
  return canvas;
}
