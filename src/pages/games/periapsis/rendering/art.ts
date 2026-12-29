// Cache the sky and planet so the animation loop only composites them.
export function sky(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const c = canvas.getContext("2d")!;
  let seed = 712;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  c.fillStyle = "#040917";
  c.fillRect(0, 0, width, height);
  for (let i = 0; i < 190; i++) {
    const x = random() * width,
      y = height * (0.84 - (0.68 * x) / width + (random() - 0.5) * 0.54);
    const r = height * (0.05 + random() * 0.32);
    const glow = c.createRadialGradient(x, y, 0, x, y, r);
    glow.addColorStop(0, i % 3 ? "#25488114" : "#6834891a");
    glow.addColorStop(1, "transparent");
    c.fillStyle = glow;
    c.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  for (let i = 0; i < (width * height) / 560; i++) {
    const x = random() * width,
      y = random() * height;
    const size = random() ** 8;
    c.fillStyle = i % 4 ? "#c8ebff" : "#ffdccb";
    c.globalAlpha = 0.2 + random() * 0.7;
    c.beginPath();
    c.arc(x, y, 0.4 + size, 0, Math.PI * 2);
    c.fill();
    if (size > 0.96) {
      c.globalAlpha = 0.28;
      c.fillRect(x - 4, y, 8, 0.7);
      c.fillRect(x, y - 4, 0.7, 8);
    }
  }
  return canvas;
}
