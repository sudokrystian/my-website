import {
  advance,
  collide,
  swipe,
  visibility,
  type Area,
  type Body,
} from "./asteroidPhysics";

export type Field = Map<HTMLDivElement, () => void>;

type Cursor = { x: number; y: number; time: number };

export function startField(field: Field) {
  const rocks = Array.from(field, ([element, shatter]) => ({
    element,
    shatter,
    button: element.querySelector("button")!,
    body: { x: 0, y: 0, vx: 0, vy: 0, radius: 0 } as Body,
    active: false,
  }));
  const row = rocks[0].element.parentElement!;
  const page = row.closest("main")!;
  let area: Area;
  let content: Area;
  let cursor: Cursor | undefined;
  let previous = performance.now();
  let frame: number;

  function resize() {
    cursor = undefined;
    const old = area;
    // Allow the largest rock to clear the edge before wrapping.
    area = { width: page.clientWidth + 108, height: page.clientHeight };
    content = { width: row.clientWidth, height: row.clientHeight };
    rocks.forEach(({ element, button, body }, i) => {
      body.radius = button.firstElementChild!.clientWidth * 0.4;
      if (old) {
        body.x *= area.width / old.width;
        body.y *= area.height / old.height;
        return;
      }
      const style = getComputedStyle(element);
      const progress = -Number(style.getPropertyValue("--start"));
      const diagonal = i >= 8;
      const duration = diagonal
        ? i % 2
          ? 40
          : 34
        : parseFloat(style.getPropertyValue("--crossing"));
      const rise = diagonal
        ? (i % 2 ? -1 : 1) *
          Math.max(content.height / 2 + 34, area.height * 0.46 - 110)
        : 0;
      body.x = (progress - 0.5) * area.width;
      body.y = diagonal
        ? rise * (1 - 2 * progress)
        : element.offsetTop - content.height / 2;
      body.vx = area.width / duration;
      body.vy = (-2 * rise) / duration;
    });
  }

  function move(event: PointerEvent) {
    if (event.pointerType !== "mouse" || event.buttons) return;
    const next = {
      x: event.pageX - page.clientWidth / 2,
      y: event.pageY - area.height / 2,
      time: event.timeStamp,
    };
    if (cursor && next.time - cursor.time < 120) {
      for (const rock of rocks) {
        if (rock.active)
          swipe(rock.body, cursor, next, (next.time - cursor.time) / 1000);
      }
    }
    cursor = next;
  }

  function clearCursor() {
    cursor = undefined;
  }

  function update(now: number) {
    const dt = Math.min(0.05, Math.max(0, now - previous) / 1000);
    previous = now;
    for (const rock of rocks) {
      const { button, body } = rock;
      rock.active =
        button.ariaDisabled !== "true" &&
        !(
          button === document.activeElement && button.matches(":focus-visible")
        );
      advance(body, area, dt, rock.active ? cursor : undefined);
    }

    for (let i = 0; i < rocks.length; i++) {
      const a = rocks[i];
      if (!a.active) continue;
      for (let j = 0; j < i; j++) {
        const b = rocks[j];
        if (!b.active || !collide(a.body, b.body)) continue;
        a.active = b.active = false;
        a.shatter();
        b.shatter();
        break;
      }
    }

    for (const { element, body } of rocks) {
      const edge = Math.max(0, (area.height / 2 - Math.abs(body.y) - 74) / 34);
      const opacity = Math.min(edge, visibility(body, content));
      element.style.setProperty(
        "--position",
        `translate3d(${body.x}px, ${body.y}px, 0)`,
      );
      element.style.setProperty("--visibility", String(opacity));
    }
    frame = requestAnimationFrame(update);
  }

  function resume() {
    cancelAnimationFrame(frame);
    clearCursor();
    previous = performance.now();
    if (!document.hidden) update(previous);
  }

  resize();
  for (const { element } of rocks) element.classList.add("simulating");
  const observer = new ResizeObserver(resize);
  observer.observe(row);
  observer.observe(page);
  window.addEventListener("pointermove", move);
  document.documentElement.addEventListener("pointerleave", clearCursor);
  window.addEventListener("scroll", clearCursor);
  document.addEventListener("visibilitychange", resume);
  resume();
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener("pointermove", move);
    document.documentElement.removeEventListener("pointerleave", clearCursor);
    window.removeEventListener("scroll", clearCursor);
    document.removeEventListener("visibilitychange", resume);
    for (const { element } of rocks) {
      element.classList.remove("simulating");
      element.style.removeProperty("--position");
      element.style.removeProperty("--visibility");
    }
  };
}
