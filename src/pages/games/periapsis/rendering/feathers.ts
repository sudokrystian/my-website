// Derive the entire burst from simulation time so pause and retry are exact.
export function drawFeathers(
  c: CanvasRenderingContext2D,
  origin: { x: number; y: number },
  age: number,
) {
  c.save();
  c.translate(origin.x, origin.y);
  c.globalAlpha = 1 - age * age;
  for (let i = 0; i < 18; i++) {
    const angle = i * 2.4;
    const reach = (34 + ((i * 37) % 86)) * (1 - Math.exp(-4 * age));
    const size = 0.6 + (i % 5) * 0.16;
    c.save();
    c.translate(
      Math.cos(angle) * reach + 9 * Math.sin(7 * age + angle),
      Math.sin(angle) * reach + 48 * age * age,
    );
    c.rotate(angle + age * (i % 2 ? 5 : -6));
    c.scale(size, size);
    c.beginPath();
    c.moveTo(-8, 0);
    c.quadraticCurveTo(-3, -9, 12, -3);
    c.quadraticCurveTo(4, 6, -8, 0);
    c.fillStyle = "#fffdf3";
    c.fill();
    c.beginPath();
    c.moveTo(-12, 2);
    c.quadraticCurveTo(-5, -2, 7, -2);
    c.strokeStyle = "#b5d7f0";
    c.lineWidth = 1.5;
    c.stroke();
    c.restore();
  }
  c.restore();
}
