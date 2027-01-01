import { createFlyby } from "../motion/chickenFlyby";
import { drawFeathers } from "../../games/periapsis/rendering/feathers";

vi.mock("../../games/periapsis/rendering/feathers", () => ({
  drawFeathers: vi.fn(),
}));

afterEach(() => {
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

function setup(compact = false) {
  const field = document.createElement("div");
  const marker = document.createElement("img");
  const role = compact ? document.createElement("span") : null;
  if (role) {
    vi.spyOn(field, "getBoundingClientRect").mockReturnValue(
      new DOMRect(20, 120, 280, 400),
    );
    vi.spyOn(role, "getBoundingClientRect").mockReturnValue(
      new DOMRect(35, 340, 250, 22),
    );
  }
  const probe = { x: 150, y: -130, vx: -14, vy: 0, radius: 20 };
  const drawImage = vi.fn();
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    drawImage,
    translate: vi.fn(),
    scale: vi.fn(),
    rotate: vi.fn(),
    save: vi.fn(),
    restore: vi.fn(),
    clearRect: vi.fn(),
  } as unknown as CanvasRenderingContext2D);
  vi.spyOn(HTMLImageElement.prototype, "naturalWidth", "get").mockReturnValue(
    1280,
  );
  vi.spyOn(HTMLImageElement.prototype, "complete", "get").mockReturnValue(true);
  const rock = {
    active: false,
    body: {
      x: compact ? -115 : 50,
      y: compact ? -74 : -65,
      vx: 0,
      vy: 0,
      radius: 15,
    },
  };
  const flight = createFlyby(field, marker, probe, role, [rock])!;
  function advance(ticks: number) {
    for (let i = 0; i < ticks; i++) {
      probe.x += probe.vx / 20;
      if (!flight.update(1 / 20)) break;
    }
  }
  return { field, marker, probe, drawImage, advance, flight, rock };
}

it.each([true, false])(
  "launches once after one second and bursts on contact (compact %s)",
  (compact) => {
    const { field, marker, probe, drawImage, advance } = setup(compact);
    advance(19);
    expect(marker.hidden).toBe(false);
    expect(drawImage).not.toHaveBeenCalled();
    advance(1);
    expect(marker.hidden).toBe(!compact);
    const transform = field.querySelector("canvas")!.style.transform;
    const [x, y] = transform
      .slice("translate3d(".length)
      .split(",")
      .map(parseFloat);
    if (compact) {
      // Start in the left margin, no more than one frame above the job title.
      expect(x).toBeLessThan(-125);
      expect(y).toBeGreaterThan(15);
      expect(y).toBeLessThanOrEqual(20);
    } else {
      expect(x).toBeGreaterThan(0);
      expect(y).toBeLessThan(0);
    }
    expect(drawImage).toHaveBeenCalledOnce();
    expect(drawFeathers).not.toHaveBeenCalled();
    advance(compact ? 48 : 32);
    expect(drawFeathers).not.toHaveBeenCalled();
    advance(16);
    expect(drawFeathers).toHaveBeenCalled();
    expect(probe.vx).toBe(-14);
    const frames = drawImage.mock.calls.length;
    advance(25);
    expect(drawImage).toHaveBeenCalledTimes(frames);
    expect(field.querySelector("canvas")).toBeNull();
  },
);

it.each([true, false])(
  "bursts on a live asteroid without moving it (compact %s)",
  (compact) => {
    const { rock, probe, advance, field } = setup(compact);
    probe.y = 120;
    advance(25);
    rock.active = true;
    const before = { ...rock.body };
    advance(compact ? 30 : 20);
    expect(drawFeathers).toHaveBeenCalled();
    expect(rock.body).toEqual(before);
    expect(rock.active).toBe(true);
    advance(25);
    expect(field.querySelector("canvas")).toBeNull();
  },
);

it("flies through an inactive asteroid when Voyager is pushed away", () => {
  const { field, probe, advance } = setup();
  advance(25);
  probe.y = 120;
  advance(100);
  expect(drawFeathers).not.toHaveBeenCalled();
  expect(field.querySelector("canvas")).toBeNull();
});

it("cleans up an interrupted flight", () => {
  const { field, advance, flight } = setup();
  advance(25);
  flight.stop();
  expect(field.querySelector("canvas")).toBeNull();
});
