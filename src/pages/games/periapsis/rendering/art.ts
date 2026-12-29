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

export function planet() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 600;
  const c = canvas.getContext("2d")!;
  c.translate(300, 300);
  c.rotate(-0.32);
  const glow = c.createRadialGradient(0, 0, 150, 0, 0, 300);
  glow.addColorStop(0, "#ff7548aa");
  glow.addColorStop(0.18, "#ff613636");
  glow.addColorStop(1, "transparent");
  c.fillStyle = glow;
  c.fillRect(-300, -300, 600, 600);
  function rings(front: boolean) {
    for (let r = 195; r < 292; r++) {
      if (r > 253 && r < 262) continue;
      c.strokeStyle =
        "rgba(255,185,122," +
        (0.15 + 0.1 * Math.sin(r * 12) + 0.09 * Math.cos(r * 0.17)) +
        ")";
      c.beginPath();
      c.ellipse(
        0,
        0,
        r,
        r * 0.23,
        0,
        front ? 0 : Math.PI,
        front ? Math.PI : Math.PI * 2,
      );
      c.stroke();
    }
  }
  rings(false);
  c.save();
  c.beginPath();
  c.arc(0, 0, 150, 0, Math.PI * 2);
  c.clip();
  c.fillStyle = "#f67846";
  c.fillRect(-150, -150, 300, 300);
  for (let i = -190; i < 190; i += 0.55) {
    const t = i + 4 * Math.sin(i * 0.18);
    c.strokeStyle =
      "hsla(" +
      (19 + 10 * Math.sin(t * 0.09)) +
      ",96%," +
      (62 +
        14 * Math.sin(t * 0.12) +
        8 * Math.cos(i * 1.7) +
        5 * Math.sin(i * 4)) +
      "%,.8)";
    c.beginPath();
    for (let x = -150; x <= 150; x += 2) {
      const z = Math.sqrt(Math.max(0, 22500 - i * i - x * x));
      c.lineTo(
        x,
        i +
          0.2 * z +
          Math.sin(x * 0.06 + i * 0.05) * 2 +
          Math.cos(x * 0.17 - i * 0.1),
      );
    }
    c.stroke();
  }
  const shade = c.createRadialGradient(-85, -102, 0, -85, -102, 257);
  shade.addColorStop(0, "#fff5bdaa");
  shade.addColorStop(0.38, "#ff683200");
  shade.addColorStop(0.67, "#4c1234cc");
  shade.addColorStop(0.92, "#120e29");
  shade.addColorStop(1, "#27122f");
  c.fillStyle = shade;
  c.fillRect(-150, -150, 300, 300);
  const rim = c.createRadialGradient(0, 0, 137, 0, 0, 150);
  rim.addColorStop(0, "transparent");
  rim.addColorStop(1, "#ffb36899");
  c.fillStyle = rim;
  c.fillRect(-150, -150, 300, 300);
  c.restore();
  rings(true);
  return canvas;
}
