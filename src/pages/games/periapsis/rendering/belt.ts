import sprite from "../assets/images/meteors.webp";

const meteors = new Image();
meteors.src = sprite;

// The first row contains four rocks. The next eight hold a looping plasma wake.
const columns = 4;
const wakeFrames = 32;

function drawTile(c: CanvasRenderingContext2D, tile: number, size: number) {
  const frame = meteors.naturalWidth / columns;
  c.drawImage(
    meteors,
    (tile % columns) * frame,
    Math.floor(tile / columns) * frame,
    frame,
    frame,
    -size / 2,
    -size / 2,
    size,
    size,
  );
}

export function drawMeteor(
  c: CanvasRenderingContext2D,
  variant: number,
  size: number,
  time: number,
) {
  if (!meteors.naturalWidth) return;
  const wake = Math.floor((time * wakeFrames) / 1000) % wakeFrames;
  drawTile(c, columns + wake, size);
  drawTile(c, variant, size);
}

// These are visual cues only. The physics step owns the fatal boundary.
export function drawBelt(
  c: CanvasRenderingContext2D,
  width: number,
  height: number,
  danger: number,
  time: number,
  opacity: number,
) {
  if (!meteors.naturalWidth) return;
  c.save();
  c.translate(-width / 2, -height / 2);
  for (let i = 0; i < 32; i++) {
    const side = i % 4;
    const slot = Math.floor(i / 4);
    const along = (slot / 8 + side * 0.31 + time * 0.00006) % 1;
    const depth = (0.03 + 0.12 * ((i * 0.37) % 1)) * (0.45 + danger);
    const x = side < 2 ? along : side === 2 ? depth : 1 - depth;
    const y = side >= 2 ? 1 - along : side === 0 ? depth : 1 - depth;
    const size =
      (12 + ((i * 13) % 29)) *
      (0.55 + 0.45 * danger) *
      Math.min(1, height / 450);
    c.globalAlpha =
      opacity * danger * 0.85 * Math.min(1, along * 12, (1 - along) * 12);
    c.save();
    c.translate(width * x, height * y);
    // Top and bottom drift right, while the sides drift up.
    c.rotate((side < 2 ? -0.75 : 0.75) * Math.PI);
    // Stagger the flames without introducing random changes between frames.
    drawMeteor(c, (slot + side) % columns, size, time + i * 137);
    c.restore();
  }
  c.restore();
}

// Anchor the incoming meteor to the ship so braking backs it away again.
export function drawStrike(
  c: CanvasRenderingContext2D,
  danger: number,
  angle: number,
  span: number,
  time: number,
) {
  if (!meteors.naturalWidth) return;
  c.save();
  c.rotate(angle + 0.65 - Math.PI * 0.75);
  const travel = span * (1 - danger) + 10;
  const size = (18 + 34 * danger) * Math.min(1, span / 175);
  c.globalAlpha = Math.min(1, danger * 2);
  // The rock is centered at (30%, 70%) inside its fiery trail.
  c.translate(travel + size * 0.2, -travel - size * 0.2);
  drawMeteor(c, 0, size, time);
  c.restore();
}
