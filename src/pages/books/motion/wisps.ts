type Point = { x: number; y: number };

// Coordinates follow the 2:1 castle illustration, including its mobile crop.
export function wispPosition(i: number, time: number, target?: Point) {
  const phase = i * 2.4 + time * (0.32 + (i % 3) * 0.045);
  const flutter = phase * 3 + time * 0.57;
  const x = 590 + (233 + 56 * Math.sin(flutter)) * Math.cos(phase);
  const y = 222 + 124 * Math.sin(phase) + 35 * Math.cos(flutter);
  if (!target) return { x, y };

  const distance = Math.hypot(target.x - x, target.y - y);
  const pull = Math.max(0, Math.min(1, (380 - distance) / 215));
  const radius = 30 + 6 * i;
  return {
    x: x + pull * (target.x - x + radius * Math.cos(flutter)),
    y: y + pull * (target.y - y + radius * Math.sin(flutter)),
  };
}

function drawWisp(c: CanvasRenderingContext2D, trail: Point[], pulse: number) {
  const head = trail[0];
  const halo = c.createRadialGradient(head.x, head.y, 0, head.x, head.y, 28);
  halo.addColorStop(0, "#fffbd7");
  halo.addColorStop(0.13, "#ffda65de");
  halo.addColorStop(0.38, "#ff9d215c");
  halo.addColorStop(1, "#ff830000");
  c.globalAlpha = pulse;
  c.fillStyle = halo;
  c.fillRect(head.x - 28, head.y - 28, 56, 56);
  c.fillStyle = "#fffce2";
  c.beginPath();
  c.arc(head.x, head.y, 2.6, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = "#ffde7c";
  for (let j = 1; j < trail.length; j++) {
    const strength = 1 - j / trail.length;
    c.globalAlpha = strength ** 2 * pulse;
    c.lineWidth = strength * 2.5;
    c.beginPath();
    c.moveTo(trail[j - 1].x, trail[j - 1].y);
    c.lineTo(trail[j].x, trail[j].y);
    c.stroke();
    if (j % 4 === 0) {
      c.fillRect(trail[j].x + Math.sin(j) * 8, trail[j].y - j, 2, 2);
    }
  }
}

export function animateWisps(canvas: HTMLCanvasElement) {
  const hero = canvas.parentElement!;
  const context = canvas.getContext("2d");
  if (!context) return;
  const c = context;
  const trails = Array.from({ length: 7 }, (_, i) => [wispPosition(i, 0)]);
  let target: Point | undefined;
  let linkRight = 0;
  let linkBottom = 0;
  let release = 0;
  let request = 0;
  let last = 0;
  let time = 0;

  function clear() {
    target = undefined;
  }

  function attract(event: PointerEvent) {
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 1000;
    const y = ((event.clientY - rect.top) / rect.height) * 500;
    if (
      x < 320 ||
      x > 900 ||
      y < 44 ||
      y > 350 ||
      (x < linkRight && y < linkBottom)
    )
      return clear();
    target = { x, y };
    release =
      event.pointerType === "mouse" ? Infinity : performance.now() + 1400;
  }

  function leave(event: PointerEvent) {
    if (event.pointerType === "mouse") clear();
  }

  function paint(now: number) {
    request = requestAnimationFrame(paint);
    if (now - last < 1000 / 32) return;
    const dt = Math.min(0.06, (now - last) / 1000);
    time += dt;
    last = now;
    if (now > release) clear();
    c.clearRect(0, 0, 1000, 500);
    const fraction = 1 - Math.exp(-dt * (target ? 5 : 2.5));
    trails.forEach((trail, i) => {
      const goal = wispPosition(i, time, target);
      const head = trail[0];
      trail.unshift({
        x: head.x + (goal.x - head.x) * fraction,
        y: head.y + (goal.y - head.y) * fraction,
      });
      if (trail.length > 20) trail.pop();
      const { x, y } = trail[0];
      const clearance = Math.max(x - linkRight, y - linkBottom);
      const fade = Math.max(
        0,
        Math.min(1, clearance / 45, (y - 10) / 40, (x - 280) / 65),
      );
      drawWisp(c, trail, fade * (0.78 + 0.22 * Math.sin(time * 2.7 + i)));
    });
  }

  const resize = new ResizeObserver(() => {
    const sky = canvas.getBoundingClientRect();
    const link = hero.querySelector(".book-back")!.getBoundingClientRect();
    linkRight = ((link.right - sky.left) / sky.width) * 1000;
    linkBottom = ((link.bottom - sky.top) / sky.height) * 500;
    canvas.width = Math.round(
      canvas.clientWidth * Math.min(devicePixelRatio, 2),
    );
    canvas.height = Math.round(canvas.width / 2);
    c.scale(canvas.width / 1000, canvas.height / 500);
    c.globalCompositeOperation = "lighter";
    c.lineCap = "round";
    clear();
  });
  resize.observe(canvas);
  hero.addEventListener("pointermove", attract);
  hero.addEventListener("pointerdown", attract);
  hero.addEventListener("pointerleave", leave);
  hero.addEventListener("pointercancel", clear);
  window.addEventListener("scroll", clear);
  request = requestAnimationFrame(paint);
  return () => {
    cancelAnimationFrame(request);
    resize.disconnect();
    hero.removeEventListener("pointermove", attract);
    hero.removeEventListener("pointerdown", attract);
    hero.removeEventListener("pointerleave", leave);
    hero.removeEventListener("pointercancel", clear);
    window.removeEventListener("scroll", clear);
    c.clearRect(0, 0, 1000, 500);
  };
}
