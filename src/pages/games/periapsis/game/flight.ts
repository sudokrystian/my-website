import {
  atmosphericDepth,
  launch,
  fullThrust,
  dt,
  radius,
  step,
  warningRadius,
  beltRadius,
} from "./physics";
import { bindTelemetry, flightWarning, type FlightCopy } from "./telemetry";
import { drawBelt, drawStrike } from "../rendering/belt";
import { drawExplosion, blastDuration } from "../rendering/explosion";
import { advance, drawGate, type Course } from "./course";
import { moon } from "../rendering/lunar";
import { drawPlasma, fighter } from "../rendering/fighter";
import { bindTouchControls } from "./touchControls";
import type { bindFlightAudio } from "./flightAudio";
import { jupiter } from "../rendering/jupiter";
import { drawJuno } from "../rendering/juno";
import { mars } from "../rendering/mars";
import { drawCuriosity } from "../rendering/curiosity";
import { drawSaturnForeground, saturn } from "../rendering/saturn";
import { uranus } from "../rendering/uranus";
import { neptune } from "../rendering/neptune";
import { createNeptuneFlybys } from "../rendering/neptuneFlybys";
import { drawWind } from "../rendering/wind";
import { bindWindAudio } from "./windAudio";
import { createVoyager } from "../rendering/voyager";
import { createChicken, jupiterDives } from "./chicken";

export type FlightResult =
  "victory" | "chicken" | "spit" | "planet" | "belt" | "voyager" | null;
export type FlightOutcome =
  [Exclude<FlightResult, "victory">] | ["victory", centiseconds: number];

function renderPlanet(body: Course["body"]) {
  if (body === "Neptune") return neptune();
  if (body === "Uranus") return uranus();
  if (body === "Saturn") return saturn();
  if (body === "Jupiter") return jupiter();
  if (body === "Mars") return mars();
  return moon();
}

export function fly(
  canvas: HTMLCanvasElement,
  hud: HTMLElement,
  started: boolean,
  course: Course,
  copy: FlightCopy,
  onResult: (...args: FlightOutcome) => void,
  audio: ReturnType<typeof bindFlightAudio>,
) {
  const c = canvas.getContext("2d")!;
  const explosion = hud.querySelector<HTMLAudioElement>("[data-explosion]")!;
  explosion.volume = 0.48;
  const squawk = hud.querySelector<HTMLAudioElement>("[data-squawk]");
  const impact = hud.querySelector<HTMLAudioElement>("[data-impact]");
  const chicken =
    squawk && impact
      ? createChicken(
          squawk,
          impact,
          course.chickens,
          course.body === "Jupiter" ? jupiterDives(course) : undefined,
          hud.querySelector<HTMLAudioElement>("[data-spit]"),
        )
      : null;
  const globe = renderPlanet(course.body);
  const voyager = course.id === "neptune" ? createVoyager() : null;
  const flybys = course.id === "neptune" ? createNeptuneFlybys() : null;
  const { gates, gateRadius } = course;
  const courseRadius =
    Math.max(...gates.map(({ x, y }) => Math.hypot(x, y))) + gateRadius;
  let index = 0;
  const hint = hud.querySelector<HTMLElement>(".course-hint")!;
  const mission = hud.querySelector(".mission strong")!;
  const warning = hud.querySelector<HTMLElement>(".flight-alert")!;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let explosionState: {
    start: number;
    cause: "planet" | "belt" | "voyager";
  } | null = null;
  const launchShip = () =>
    launch(
      course.gravityScale,
      course.insertionSpeed,
      course.atmosphere,
      course.wind,
    );
  let ship = launchShip(),
    trail: { x: number; y: number }[] = [];
  let width = 0,
    height = 0,
    zoom = 1,
    scale = 1;
  let angle = -Math.PI / 2,
    paused = false,
    elapsed = 0,
    ticks = 0,
    previous = performance.now(),
    frame = 0;
  const keys = new Set<string>();
  let pointer: { x: number; y: number } | null = null;
  let canvasPointer: number | null = null;
  let pendingTap = false;
  const events = new AbortController();
  const windAudio = course.wind
    ? bindWindAudio(course.wind, explosion, events.signal)
    : null;
  const opts = { signal: events.signal };
  const touch = bindTouchControls(hud, events.signal, clear);
  // CSS reserves room for the HUD. Measure only when the flight area changes.
  const flightFrame = hud.querySelector<HTMLElement>(".flight-frame")!;
  let bounds = flightFrame.getBoundingClientRect();
  const observer = new ResizeObserver(() => {
    bounds = flightFrame.getBoundingClientRect();
  });
  observer.observe(flightFrame);
  const pressed = (code: string) => keys.has(code) || touch.has(code);
  const levelTime = () => Math.round(ticks * dt * 100);
  const distance = () => Math.hypot(ship.x, ship.y);
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    c.setTransform(
      ratio,
      0,
      0,
      ratio,
      (width * ratio) / 2,
      (height * ratio) / 2,
    );
  }
  function clear() {
    voyager?.silence();
    audio.jets(false);
    windAudio?.silence();
    keys.clear();
    touch.clear();
    canvasPointer = null;
    pendingTap = false;
    pointer = null;
  }
  function reset() {
    explosionState = null;
    explosion.pause();
    explosion.currentTime = 0;
    chicken?.reset();
    clear();
    ship = launchShip();
    onResult(null);
    index = 0;
    trail = [];
    zoom = 1;
    angle = -Math.PI / 2;
    paused = false;
    elapsed = 0;
    ticks = 0;
  }
  function pause() {
    if (!started || ship.crashed || index === gates.length) return;
    clear();
    paused = !paused;
    if (paused) chicken?.silence();
    previous = performance.now();
  }
  window.addEventListener("resize", resize, opts);
  window.addEventListener(
    "blur",
    () => {
      if (!paused) pause();
    },
    opts,
  );
  document.addEventListener(
    "visibilitychange",
    () => {
      if (document.hidden && !paused) pause();
    },
    opts,
  );
  window.addEventListener(
    "keydown",
    (e) => {
      if (!started || e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
      if (e.code === "KeyR") reset();
      if (e.code === "KeyP") pause();
      if (["KeyW", "KeyA", "KeyD", "KeyS"].includes(e.code)) {
        keys.add(e.code);
        pointer = null;
      }
    },
    opts,
  );
  window.addEventListener("keyup", (e) => keys.delete(e.code), opts);
  function aim(e: PointerEvent) {
    if (touch.active() && e.pointerId !== canvasPointer) return;
    pointer = { x: e.clientX - width / 2, y: e.clientY - height / 2 };
  }
  canvas.addEventListener("pointermove", aim, opts);
  canvas.addEventListener(
    "pointerdown",
    (e) => {
      if (!started || paused || e.button !== 0 || canvasPointer !== null)
        return;
      canvas.setPointerCapture(e.pointerId);
      canvasPointer = e.pointerId;
      pendingTap = e.pointerType === "touch";
      aim(e);
    },
    opts,
  );
  function releaseAim(e: PointerEvent) {
    if (canvasPointer !== e.pointerId) return;
    canvasPointer = null;
    if (e.type !== "pointerup") {
      pendingTap = false;
      pointer = null;
    }
  }
  canvas.addEventListener("pointerup", releaseAim, opts);
  canvas.addEventListener("pointercancel", releaseAim, opts);
  canvas.addEventListener("lostpointercapture", releaseAim, opts);
  canvas.addEventListener(
    "wheel",
    (e) => {
      zoom = Math.min(2, Math.max(0.4, zoom * Math.exp(-e.deltaY * 0.001)));
    },
    opts,
  );
  hud.querySelector("[data-reset]")!.addEventListener("click", reset, opts);
  const toggle = hud.querySelector<HTMLButtonElement>("[data-pause]")!;
  toggle.addEventListener("click", pause, opts);
  const updateTelemetry = bindTelemetry(hud, copy.zones);
  const status = hud.querySelector("aside output")!;
  function draw(now: number) {
    const running = started && !paused && !ship.crashed && index < gates.length;
    voyager?.mute(explosion.muted);
    const brake = pressed("KeyS");
    const burning =
      running && (canvasPointer !== null || pressed("KeyW") || brake);
    audio.jets(!explosion.muted && (burning || (running && pendingTap)));
    const left = pressed("KeyA");
    const right = pressed("KeyD");
    if (running) elapsed += Math.min(0.1, (now - previous) / 1000);
    previous = now;
    const mobile = touch.active();
    const span = mobile
      ? Math.max(1, Math.min(bounds.width, bounds.height) / 2)
      : Math.min(width * 0.43, height * (width <= 1100 ? 0.27 : 0.32));
    // Frame the whole course so changing the active gate never changes zoom.
    scale = Math.min(
      (span * zoom) / courseRadius,
      (2 * span) / (distance() + radius),
    );
    const pan = Math.max(0, scale - span / distance());
    const offsetX = -ship.x * pan;
    const centerY = mobile ? bounds.top + (bounds.height - height) / 2 : 0;
    const offsetY = centerY - ship.y * pan;
    const halfWidth = (width / 2 + Math.abs(offsetX)) / scale;
    while (running && elapsed >= dt && !ship.crashed && index < gates.length) {
      if (pointer && !left && !right)
        angle = Math.atan2(
          pointer.y - offsetY - ship.y * scale,
          pointer.x - offsetX - ship.x * scale,
        );
      else angle += (Number(right) - Number(left)) * dt * 3.6;
      // A quick tap between frames still gets one physics step of thrust.
      if (canvasPointer === null && mobile) pointer = null;
      const dir = brake ? Math.atan2(-ship.vy, -ship.vx) : angle;
      const thrust = burning || pendingTap ? fullThrust : 0;
      pendingTap = false;
      const before = { x: ship.x, y: ship.y };
      ticks++;
      voyager?.tick(ticks);
      const impact =
        step(ship, thrust * Math.cos(dir), thrust * Math.sin(dir)) ??
        (voyager?.hits(before, ship, ticks - 1) ? "voyager" : undefined);
      if (impact) {
        ship.crashed = true;
        chicken?.silence();
        if (!explosion.muted) void explosion.play().catch(() => {});
        if (!reducedMotion.matches)
          explosionState = { start: now, cause: impact };
        else onResult(impact);
      }
      if (chicken && !ship.crashed) {
        const spit = chicken.spitHits(before, ship);
        if (spit || chicken.hits(before, ship, halfWidth)) {
          chicken.impact();
          onResult(spit ? "spit" : "chicken");
          ship.crashed = true;
        } else chicken.tick(ship);
      }
      if (!ship.crashed) {
        const next = advance(course, index, before, ship);
        if (next !== index && !explosion.muted)
          audio.gate(next, next === gates.length);
        index = next;
        if (index === gates.length) {
          chicken?.silence();
          onResult("victory", levelTime());
        }
      }
      if (ship.crashed || index === gates.length) clear();
      else windAudio?.cross(before, ship);
      trail.push({ x: ship.x, y: ship.y });
      if (trail.length > 260) trail.shift();
      elapsed -= dt;
    }
    c.clearRect(-width / 2, -height / 2, width, height);
    const depth = atmosphericDepth(ship.atmosphere, distance());
    const approaching =
      !ship.crashed && index < gates.length && distance() >= warningRadius;
    const danger = Math.min(
      1,
      (distance() - warningRadius) / (beltRadius - warningRadius),
    );
    const blast = explosionState
      ? Math.min(1, (now - explosionState.start) / blastDuration)
      : 0;
    if (flybys && !reducedMotion.matches && !approaching && !explosionState) {
      c.save();
      c.globalAlpha = Math.min(
        1,
        Math.max(0, (warningRadius - distance()) / 24),
      );
      flybys(
        c,
        width,
        height,
        ticks * dt,
        courseRadius * scale,
        offsetX,
        offsetY,
      );
      c.restore();
    }
    if ((approaching && !paused) || explosionState?.cause === "belt") {
      drawBelt(
        c,
        width,
        height,
        danger,
        reducedMotion.matches ? 0 : now,
        1 - blast,
      );
    }
    c.save();
    c.translate(offsetX, offsetY);
    c.scale(scale, scale);
    // Keep Uranus's thin ringlets continuous at small display sizes.
    if (course.body === "Uranus") c.imageSmoothingQuality = "medium";
    c.drawImage(globe, -2 * radius, -2 * radius, 4 * radius, 4 * radius);
    if (ship.wind)
      drawWind(c, ship.wind, reducedMotion.matches ? 0 : ticks * dt);
    if (course.body === "Mars")
      drawCuriosity(c, radius, ticks * dt, reducedMotion.matches);
    if (course.body === "Jupiter")
      drawJuno(c, radius, ticks * dt, reducedMotion.matches);
    if (course.body === "Saturn")
      drawSaturnForeground(c, radius, ticks * dt, reducedMotion.matches);
    const future = { ...ship };
    const forecast = chicken?.forecast(
      halfWidth,
      ({ x, y }) =>
        Math.abs(x * scale + offsetX) < width / 2 &&
        Math.abs(y * scale + offsetY) < height / 2,
    );
    c.beginPath();
    c.moveTo(ship.x, ship.y);
    const previousPosition = { x: 0, y: 0 };
    let predicted: Exclude<FlightResult, "victory" | null> | undefined;
    for (let i = 0; i < 720 && !future.crashed; i++) {
      previousPosition.x = future.x;
      previousPosition.y = future.y;
      predicted = step(future);
      if (!predicted && voyager?.hits(previousPosition, future, ticks + i)) {
        predicted = "voyager";
        future.crashed = true;
      } else if (!predicted && chicken?.spitHits(previousPosition, future, i)) {
        predicted = "spit";
        future.crashed = true;
      } else if (
        !predicted &&
        chicken?.hits(previousPosition, future, halfWidth, i, forecast)
      ) {
        predicted = "chicken";
        future.crashed = true;
      }
      if (i % 4 === 0 || future.crashed) c.lineTo(future.x, future.y);
    }
    c.setLineDash([1 / scale, 7 / scale]);
    c.lineCap = "round";
    c.lineWidth = 2 / scale;
    c.strokeStyle = future.crashed ? "#ff725e" : "#80eaffbc";
    c.stroke();
    c.setLineDash([]);
    gates.forEach((_, i) => drawGate(course, c, i, scale, index));
    c.strokeStyle = "#4eeaff";
    for (let i = 1; i < trail.length; i++) {
      c.globalAlpha = i / trail.length;
      c.lineWidth = (0.5 + 2 * c.globalAlpha) / scale;
      c.beginPath();
      c.moveTo(trail[i - 1].x, trail[i - 1].y);
      c.lineTo(trail[i].x, trail[i].y);
      c.stroke();
    }
    c.globalAlpha = 1;
    voyager?.draw(c, ticks, reducedMotion.matches);
    chicken?.draw(c, halfWidth, reducedMotion.matches);
    c.restore();
    c.save();
    c.translate(ship.x * scale + offsetX, ship.y * scale + offsetY);
    if (explosionState) {
      if (blast < 1) drawExplosion(c, blast, span);
      else {
        const { cause } = explosionState;
        explosionState = null;
        onResult(cause);
      }
    } else if (!ship.crashed) {
      if (approaching && !paused && !reducedMotion.matches) {
        drawStrike(c, danger, Math.atan2(ship.y, ship.x), span, now);
      }
      if (depth > 0) drawPlasma(c, Math.atan2(ship.vy, ship.vx), depth);
      c.rotate(brake ? Math.atan2(-ship.vy, -ship.vx) : angle);
      fighter(c, burning, now);
    }
    c.restore();
    const won = index === gates.length;
    updateTelemetry(levelTime(), distance());
    const progress = index + " / " + gates.length;
    if (mission.textContent !== progress) mission.textContent = progress;
    const alert =
      running && !ship.crashed && !won
        ? flightWarning(
            copy.warnings,
            predicted,
            approaching,
            mobile,
            depth > 0,
          ) || (chicken?.charging ? copy.warnings.charging : "")
        : "";
    warning.hidden = !alert;
    if (alert) {
      if (warning.textContent !== alert) warning.textContent = alert;
      warning.classList.toggle("danger", !!predicted);
      warning.classList.toggle("near-belt", approaching);
    }
    hint.hidden =
      course.id !== "moon" || index !== 1 || ship.crashed || !warning.hidden;
    if (!hint.hidden) {
      const text = mobile ? copy.touchHint : copy.hint;
      if (hint.textContent !== text) hint.textContent = text;
    }
    const state = !started
      ? copy.ready
      : won
        ? copy.cleared
        : ship.crashed
          ? mobile
            ? copy.impact
            : copy.retry
          : paused
            ? copy.paused
            : "";
    if (status.textContent !== state) status.textContent = state;
    toggle.disabled = !started || ship.crashed || won;
    const label = paused ? copy.resume : copy.pause;
    if (toggle.title !== label) {
      toggle.title = label;
      toggle.setAttribute("aria-label", label);
      toggle.querySelector("span")!.textContent = label;
      toggle.classList.toggle("paused", paused);
    }
    frame = requestAnimationFrame(draw);
  }
  resize();
  frame = requestAnimationFrame(draw);
  return () => {
    explosion.pause();
    explosion.currentTime = 0;
    observer.disconnect();
    clear();
    chicken?.silence();
    events.abort();
    cancelAnimationFrame(frame);
  };
}
