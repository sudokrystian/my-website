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
const start = -0.34;
const unit = 3.6;
const messageLength = (tread.reduce((sum, n) => sum + n, 0) - 3) * unit;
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
  const stop = messageLength + 24;
  const distance = reducedMotion ? stop : Math.min(stop, 182 + seconds * 18);
  const angle = start + distance / bend;
  c.save();
  c.scale(radius / 240, radius / 240);
  c.translate(0, 500);
  c.rotate(-Math.PI / 2);
  for (const track of tracks) {
    c.beginPath();
    c.arc(0, 0, track.radius, start, angle);
    c.lineWidth = 6;
    c.strokeStyle = "#59241166";
    c.stroke();
    c.beginPath();
    c.arc(
      0,
      0,
      track.radius,
      start,
      Math.min(angle, start + messageLength / bend),
    );
    c.setLineDash(track.dashes);
    c.lineWidth = 4;
    c.strokeStyle = "#38171be0";
    c.stroke();
    c.setLineDash([]);
  }
  c.rotate(angle + Math.PI / 2);
  c.translate(0, -bend);
  c.globalAlpha *= 0.88;
  // The rear wheels meet the ground at (18, 62 ± 7) in the Blender render.
  c.drawImage(rover, -18, -62, 104, 88);
  c.restore();
}
