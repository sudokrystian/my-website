import roverUrl from "../assets/images/curiosity.webp";

const rover = new Image();
rover.src = roverUrl;

// PERIAPSIS. A dot is one unit, a dash three, and letters are three apart.
const letters = [".--.", ".", ".-.", "..", ".-", ".--.", "...", "..", "..."];
const tread = letters.flatMap((letter) =>
  [...letter].flatMap((mark, i) => [
    mark === "." ? 1 : 3,
    i === letter.length - 1 ? 3 : 1,
  ]),
);

// Follow a shallow arc over the sunlit northern plains in Mars texture pixels.
const bend = 568;
const surfaceRadius = 240;
const arcCenter = 500;
const start = -0.34;
const unit = 3.6;
const messageLength = (tread.reduce((sum, n) => sum + n, 0) - 3) * unit;
const messageEnd = start + messageLength / bend;
// Intersection of the track arc and the visible disk of Mars.
const horizon = Math.acos(
  (bend ** 2 + arcCenter ** 2 - surfaceRadius ** 2) / (2 * bend * arcCenter),
);
// Allow the rear wheels and shadow to clear the edge before we stop drawing.
const hidden = horizon + 28 / bend;
// Scale marks by each wheel's turning radius to keep the two messages aligned.
const tracks = [bend - 7, bend + 7].map((radius) => ({
  radius,
  dashes: tread.map((n) => (n * unit * radius) / bend),
}));

export function drawCuriosity(
  c: CanvasRenderingContext2D,
  radius: number,
  seconds: number,
  reducedMotion: boolean,
) {
  if (!rover.naturalWidth) return;
  const distance = reducedMotion ? messageLength + 24 : 182 + seconds * 18;
  const angle = start + distance / bend;
  c.save();
  c.scale(radius / surfaceRadius, radius / surfaceRadius);
  c.beginPath();
  c.arc(0, 0, surfaceRadius, 0, 2 * Math.PI);
  c.clip();
  c.translate(0, arcCenter);
  c.rotate(-Math.PI / 2);
  for (const track of tracks) {
    c.beginPath();
    c.arc(0, 0, track.radius, start, Math.min(angle, hidden));
    c.lineWidth = 6;
    c.strokeStyle = "#59241166";
    c.stroke();
    c.beginPath();
    c.arc(0, 0, track.radius, start, Math.min(angle, messageEnd));
    c.setLineDash(track.dashes);
    c.lineWidth = 4;
    c.strokeStyle = "#38171be0";
    c.stroke();
    c.setLineDash([]);
  }
  // Foreshorten the rover as it rounds the limb, leaving the full message behind.
  if (angle < hidden) {
    const progress = reducedMotion
      ? 0
      : Math.max(0, (angle - messageEnd) / (horizon - messageEnd));
    c.rotate(angle + Math.PI / 2);
    c.translate(0, -bend);
    c.scale(1 - 0.52 * progress ** 2, 1 - 0.32 * progress ** 2);
    c.globalAlpha *= 0.88;
    // The rear wheels meet the ground at (18, 62 ± 7) in the Blender render.
    c.drawImage(rover, -18, -62, 104, 88);
  }
  c.restore();
}
