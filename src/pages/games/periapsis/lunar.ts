export function moon() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 600;
  const c = canvas.getContext("2d")!;
  c.translate(300, 300);
  let seed = 43;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const halo = c.createRadialGradient(0, 0, 150, 0, 0, 234);
  halo.addColorStop(0, "#93b7ff55");
  halo.addColorStop(1, "transparent");
  c.fillStyle = halo;
  c.fillRect(-240, -240, 480, 480);
  c.beginPath();
  c.arc(0, 0, 150, 0, 2 * Math.PI);
  c.clip();
  c.fillStyle = "#becbdd";
  c.fillRect(-150, -150, 300, 300);
  for (let i = 0; i < 3200; i++) {
    const x = random() * 300 - 150,
      y = random() * 300 - 150;
    const r = i < 140 ? random() ** 3 * 23 + 2 : random() * 2;
    const crater = c.createRadialGradient(
      x + r * 0.27,
      y + r * 0.3,
      0,
      x,
      y,
      r,
    );
    crater.addColorStop(0, "#dbe9ff45");
    crater.addColorStop(0.71, "#38456866");
    crater.addColorStop(0.86, "#ffffff66");
    crater.addColorStop(1, "transparent");
    c.fillStyle = crater;
    c.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  const shade = c.createRadialGradient(-85, -85, 5, -85, -85, 255);
  shade.addColorStop(0, "#fff9eeba");
  shade.addColorStop(0.36, "#9eb1e022");
  shade.addColorStop(0.7, "#213357cf");
  shade.addColorStop(0.96, "#091126");
  c.fillStyle = shade;
  c.fillRect(-150, -150, 300, 300);
  c.strokeStyle = "#c7e4ffbb";
  c.lineWidth = 3;
  c.stroke();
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
