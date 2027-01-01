import { fireTick, lockTick, predictTarget, shoot } from "../game/spitfire";
import {
  chickenPosition,
  createChicken,
  crossing,
  divePosition,
  tickChicken,
  hitsChicken,
  jupiterDives,
  neptuneWingman,
  uranusWingman,
} from "../game/chicken";
import {
  advance,
  fowlWeather,
  poultryInMotion,
  theGoldenGoose,
} from "../game/course";
import {
  dt,
  fullThrust,
  launch,
  radius,
  step,
  windStrength,
} from "../game/physics";

it("loops the wingbeat on flight ticks and holds the first pose for reduced motion", () => {
  const width = vi.spyOn(HTMLImageElement.prototype, "naturalWidth", "get");
  width.mockReturnValue(8 * 160);
  try {
    const bird = createChicken(new Audio(), new Audio());
    const drawImage = vi.fn();
    const context = {
      save: vi.fn(),
      restore: vi.fn(),
      translate: vi.fn(),
      rotate: vi.fn(),
      scale: vi.fn(),
      drawImage,
    } as unknown as CanvasRenderingContext2D;
    function tile(reducedMotion = false) {
      bird.draw(context, 780, reducedMotion);
      return drawImage.mock.lastCall?.slice(1, 5);
    }
    for (let tick = 0; tick < 0.8 / dt; tick++) {
      const frame = Math.floor(tick / 2);
      expect(tile(true)).toEqual([0, 0, 160, 160]);
      expect(tile()).toEqual([
        (frame % 8) * 160,
        Math.floor(frame / 8) * 160,
        160,
        160,
      ]);
      bird.tick();
    }
    expect(tile()).toEqual([0, 0, 160, 160]);
  } finally {
    width.mockRestore();
  }
});

describe("Private Panic on Neptune", () => {
  const ticks = (seconds: number) => Math.round(seconds / dt);
  const cross = ticks(8.3);
  const entry = ticks(18.6);
  const crash = ticks(20.25);

  it("crosses once, then sweeps through the wind to the surface", () => {
    expect(neptuneWingman(cross, 320)).toMatchObject({ x: 0, y: -265 });
    expect(neptuneWingman(ticks(14), 320)).toBeNull();
    const { wind } = fowlWeather;
    for (const tick of [cross, entry, ticks(19.6), crash]) {
      expect(neptuneWingman(tick, 1400)).toEqual(neptuneWingman(tick, 320));
    }
    const caught = neptuneWingman(ticks(19.6), 320)!;
    expect(
      windStrength(
        wind,
        Math.hypot(caught.x, caught.y),
        Math.atan2(caught.y, caught.x),
      ),
    ).toBeGreaterThan(0.8);
    const last = neptuneWingman(crash, 320)!;
    expect(Math.hypot(last.x, last.y)).toBeCloseTo(radius + 32);
    expect(neptuneWingman(crash + 1, 320)).toBeNull();
    expect(neptuneWingman(cross + ticks(20), 320)).toBeNull();
  });

  it("forecasts both birds, plays one crash across laps and resets on retry", () => {
    const squawk = new Audio();
    const impact = new Audio();
    squawk.muted = true;
    squawk.pause = impact.pause = vi.fn();
    impact.play = vi.fn().mockResolvedValue(undefined);
    const birds = createChicken(squawk, impact, "patrol");
    const check = (tick: number) => {
      const target = neptuneWingman(tick, 320)!;
      const forecast = birds.forecast(320, () => true);
      expect(birds.hits(target, target, 320, 60, forecast)).toBe(true);
      expect(birds.forecast(320, () => false).secondary).toBe(0);
    };
    for (let tick = 0; tick < ticks(41); tick++) {
      if (tick === cross - 60) check(cross);
      if (tick === crash - 61) check(crash - 1);
      if (tick === crash) expect(impact.play).toHaveBeenCalledOnce();
      birds.tick();
    }
    expect(impact.play).toHaveBeenCalledOnce();
    birds.reset();
    for (let tick = 0; tick < crash; tick++) birds.tick();
    expect(impact.play).toHaveBeenCalledTimes(2);
  });
});

describe("Captain Spitfire", () => {
  it("dives twice per 20-second clockwise lap on every screen", () => {
    const state = crossing(0, "patrol");
    const distances = [270, 350, 270, 190, 270, 350, 270, 190, 270];
    distances.forEach((distance, index) => {
      const angle = ((235 + index * 45) * Math.PI) / 180;
      const tick = (index * 2.5) / dt;
      const point = chickenPosition(state, 320, tick)!;
      expect(point.x).toBeCloseTo(distance * Math.cos(angle));
      expect(point.y).toBeCloseTo(distance * Math.sin(angle));
      expect(chickenPosition(state, 1800, tick)).toEqual(point);
    });
  });

  it("forecasts across laps and restarts at launch", () => {
    const audio = new Audio();
    audio.muted = true;
    audio.pause = vi.fn();
    const captain = createChicken(audio, audio, "patrol");
    const start = chickenPosition(crossing(0, "patrol"), 320)!;
    const lap = 20 / dt;
    const tick = () => captain.tick(start);
    for (let i = 0; i < lap - 120; i++) tick();
    const forecast = captain.forecast(320, () => true);
    expect(captain.hits(start, start, 320)).toBe(false);
    expect(captain.hits(start, start, 320, 121, forecast)).toBe(true);
    for (let i = 0; i < 121; i++) tick();
    expect(captain.hits(start, start, 320)).toBe(true);
    for (let i = 0; i < 120; i++) tick();
    expect(captain.hits(start, start, 320)).toBe(false);
    captain.reset();
    expect(captain.hits(start, start, 320)).toBe(true);
  });

  it("warns for 1.5 seconds and fires every six seconds across laps", () => {
    const audio = new Audio();
    audio.muted = true;
    audio.pause = vi.fn();
    const spit = new Audio();
    spit.pause = vi.fn();
    const captain = createChicken(audio, audio, "patrol", undefined, spit);
    const target = { x: 0, y: 0 };
    const warnings: number[] = [];
    const shots: number[] = [];
    let tick = 0;
    spit.play = vi.fn(async () => {
      shots.push(tick * dt);
    });
    for (tick = 1; tick <= 24 / dt; tick++) {
      const charging = captain.charging;
      captain.tick(target);
      if (!charging && captain.charging) warnings.push(tick * dt);
      if (charging && !captain.charging) expect(shots.at(-1)).toBe(tick * dt);
    }
    expect(warnings).toEqual([4.5, 10.5, 16.5, 22.5]);
    expect(shots).toEqual([6, 12, 18, 24]);
    // The shot travels inward but splashes before reaching Neptune's centre.
    const origin = chickenPosition(crossing(0, "patrol"), 320, 24 / dt)!;
    const midway = { x: origin.x / 2, y: origin.y / 2 };
    expect(captain.spitHits(midway, midway, 46)).toBe(true);
    expect(captain.spitHits(target, target, 95)).toBe(false);
    captain.reset();
    expect(captain.spitHits(midway, midway, 46)).toBe(false);
    expect(captain.charging).toBe(false);
  });

  it("catches a coasting pilot but misses a short downward burn after locking", () => {
    const squawk = new Audio();
    const impact = new Audio();
    squawk.pause = impact.pause = vi.fn();
    squawk.muted = impact.muted = true;
    const captain = createChicken(squawk, impact, "spitfire");
    function firstPass(burnAt: number) {
      captain.reset();
      const ship = launch(
        theGoldenGoose.gravityScale,
        theGoldenGoose.insertionSpeed,
      );
      for (let tick = 0; tick < 6 / dt; tick++) {
        const before = { ...ship };
        const dodge = tick >= burnAt && tick < burnAt + 0.2 / dt;
        step(ship, 0, dodge ? fullThrust : 0);
        if (captain.spitHits(before, ship)) return tick;
        captain.tick(ship);
      }
      return null;
    }
    expect(firstPass(Infinity)).toBeGreaterThan(fireTick);
    expect(firstPass(lockTick + 12)).toBeNull();
    expect(firstPass(fireTick + 12)).toBeNull();
  });

  it("gives a nearby ship no extra lead and leaves its live orbit untouched", () => {
    const ship = launch(
      theGoldenGoose.gravityScale,
      theGoldenGoose.insertionSpeed,
    );
    const before = { ...ship };
    const release = { ...ship };
    for (let i = lockTick; i < fireTick; i++) step(release);
    const target = predictTarget({ x: release.x + 55, y: release.y }, ship);
    expect(target).toMatchObject({ x: release.x, y: release.y });
    expect(ship).toEqual(before);
  });

  it("plays one spit per release and stops it on pause or restart", () => {
    const squawk = new Audio();
    const impact = new Audio();
    const spit = new Audio();
    for (const clip of [squawk, impact, spit]) {
      clip.pause = vi.fn();
      clip.play = vi.fn().mockResolvedValue(undefined);
    }
    const captain = createChicken(squawk, impact, "spitfire", undefined, spit);
    const advance = (ticks: number) => {
      for (let i = 0; i < ticks; i++) captain.tick({ x: -180, y: -180 });
    };
    const release = Math.round(3.9 / dt);
    advance(release - 1);
    expect(squawk.play).toHaveBeenCalledOnce();
    expect(spit.play).not.toHaveBeenCalled();
    advance(1);
    expect(spit.play).toHaveBeenCalledOnce();
    spit.currentTime = 0.1;
    captain.silence();
    expect(spit.currentTime).toBe(0);
    advance(11 / dt);
    expect(spit.play).toHaveBeenCalledTimes(2);
    spit.currentTime = 0.2;
    captain.reset();
    expect(spit.currentTime).toBe(0);
    spit.muted = true;
    advance(release);
    expect(spit.play).toHaveBeenCalledTimes(2);
  });

  it.each([320, 780, 1400])(
    "keeps Private Panic predictable on both passes at half-width %i",
    (width) => {
      const impact = new Audio();
      const squawk = new Audio();
      for (const clip of [impact, squawk]) {
        clip.pause = vi.fn();
        clip.play = vi.fn().mockResolvedValue(undefined);
      }
      const birds = createChicken(squawk, impact, "spitfire");
      const ticks = (seconds: number) => Math.round(seconds / dt);
      const cross = ticks(8.8);
      const dive = ticks(17.2);
      const crash = ticks(18.4);
      const upper = uranusWingman(cross, width)!;
      const lower = uranusWingman(dive, width)!;
      const end = uranusWingman(crash, width)!;
      expect(upper).toMatchObject({ x: 0, diving: false });
      const gate = theGoldenGoose.gates[3];
      const inside = { x: gate.x, y: gate.y + theGoldenGoose.gateRadius - 5 };
      const rim = { x: gate.x, y: gate.y + theGoldenGoose.gateRadius };
      const flyby = ticks(9.1);
      expect(birds.hits(inside, inside, width, flyby)).toBe(false);
      expect(birds.hits(rim, rim, width, flyby)).toBe(true);
      expect(lower.diving).toBe(true);
      expect(lower).toEqual(uranusWingman(dive, 320));
      expect(Math.hypot(end.x, end.y)).toBeCloseTo(radius + 32);
      expect(uranusWingman(crash + 1, width)).toBeNull();
      for (let tick = 0; tick < ticks(44); tick++) {
        const phase = tick % ticks(22);
        if (phase === cross) expect(birds.hits(upper, upper, width)).toBe(true);
        if (phase === dive - ticks(6))
          expect(birds.hits(lower, lower, width, ticks(6))).toBe(true);
        if (phase === dive) expect(birds.hits(lower, lower, width)).toBe(true);
        if (phase === crash) expect(birds.hits(end, end, width)).toBe(false);
        birds.tick();
      }
      expect(impact.play).toHaveBeenCalledTimes(2);
      expect(squawk.play).toHaveBeenCalledTimes(8);
      for (let i = 0; i < ticks(5); i++) birds.tick();
      birds.reset();
      expect(birds.hits(upper, upper, width, cross)).toBe(true);
    },
  );

  it("crosses straight, leaves for three seconds and returns below Uranus", () => {
    const bird = crossing(0, "spitfire");
    const at = (seconds: number, width = 320) =>
      chickenPosition(bird, width, Math.round(seconds / dt));
    expect(at(0)!.x).toBeGreaterThan(320);
    expect(at(2.4)).toEqual(at(2.4, 1400));
    expect(at(2.4)!.y).toBe(at(5)!.y);
    expect(at(4)!.x).toBeLessThan(at(3)!.x);
    expect(at(8)).toBeNull();
    expect(at(10.99)).toBeNull();
    expect(at(11)!.y).toBeGreaterThan(0);
    expect(at(22)).toEqual(at(0));
  });

  it("warns for 1.5 s, fires straight, allows a dodge and clears shots on reset", () => {
    const squawk = new Audio();
    const impact = new Audio();
    squawk.pause = impact.pause = vi.fn();
    squawk.muted = true;
    const captain = createChicken(squawk, impact, "spitfire");
    const target = { x: -180, y: -180 };
    const dodge = { x: -180, y: -120 };
    for (let i = 1; i < Math.round(2.4 / dt); i++) captain.tick(target);
    expect(captain.charging).toBe(false);
    for (let i = 0; i < 1.5 / dt; i++) {
      captain.tick(target);
      expect(captain.charging).toBe(true);
      expect(captain.spitHits(target, target, 59)).toBe(false);
    }
    captain.tick(target);
    expect(captain.charging).toBe(false);
    expect(captain.spitHits(target, target, 59)).toBe(true);
    for (let i = 0; i < 59; i++) captain.tick(dodge);
    expect(captain.spitHits(target, target)).toBe(true);
    expect(captain.spitHits(dodge, dodge)).toBe(false);
    captain.reset();
    expect(captain.spitHits(target, target)).toBe(false);
    expect(captain.charging).toBe(false);
  });

  it("stops a shot at Uranus instead of firing through it", () => {
    const shot = shoot({ x: 0, y: -180 }, { x: 0, y: 180 });
    expect(shot.splash).toBe(true);
    expect(shot.path.at(-1)!.y).toBeLessThan(-85);
  });
});
describe("Jupiter dives", () => {
  function setup() {
    const impact = new Audio();
    const squawk = new Audio();
    for (const clip of [impact, squawk]) {
      clip.pause = vi.fn();
      clip.play = vi.fn().mockResolvedValue(undefined);
    }
    const dives = jupiterDives(poultryInMotion);
    const birds = createChicken(
      squawk,
      impact,
      poultryInMotion.chickens,
      dives,
    );
    return { birds, dives, impact, squawk };
  }

  it("predicts the lethal upper dive and stops collisions at the impact", () => {
    const { birds, dives, impact } = setup();
    const state = crossing(0, "crossing", dives);
    const last = 653;
    const end = chickenPosition(state, 300, last)!;
    expect(Math.abs(end.x)).toBeLessThan(2);
    expect(end.y).toBeCloseTo(-116, 0);
    expect(chickenPosition(state, 1400, last)).toEqual(end);
    expect(chickenPosition(state, 300, last + 1)).toBeNull();
    expect(birds.hits(end, end, 300, last - 1)).toBe(true);
    expect(birds.hits(end, end, 300, last)).toBe(false);
    for (let i = 0; i < last - 1; i++) birds.tick();
    expect(impact.play).not.toHaveBeenCalled();
    expect(birds.hits(end, end, 300)).toBe(true);
    birds.tick();
    expect(birds.hits(end, end, 300)).toBe(false);
    expect(impact.play).toHaveBeenCalledOnce();
  });

  it("crashes the lower bird and ends Jupiter's sequence until restart", () => {
    const { birds, dives, impact, squawk } = setup();
    const state = crossing(0, "crossing", dives);
    const last = 1936;
    const end = chickenPosition(state, 300, last)!;
    expect(end.x).toBeLessThan(0);
    expect(end.y).toBeGreaterThan(0);
    expect(end.y).toBeLessThan(178);
    expect(Math.hypot(end.x, end.y)).toBeCloseTo(radius + 32, 0);
    expect(chickenPosition(state, 1400, last)).toEqual(end);
    expect(birds.hits(end, end, 300, last - 1)).toBe(true);
    for (let i = 0; i < last - 1; i++) birds.tick();
    expect(impact.play).toHaveBeenCalledOnce();
    expect(birds.hits(end, end, 300)).toBe(true);
    birds.tick();
    expect(birds.hits(end, end, 300)).toBe(false);
    expect(impact.play).toHaveBeenCalledTimes(2);
    for (let tick = last + 1; tick <= 60 / dt; tick++) {
      expect(chickenPosition(state, 300, tick)).toBeNull();
      birds.tick();
    }
    expect(squawk.play).toHaveBeenCalledTimes(2);
    expect(impact.play).toHaveBeenCalledTimes(2);
    birds.reset();
    expect(birds.hits(end, end, 300, last - 1)).toBe(true);
  });

  it("starts offscreen on every attempt and respects mute for both dives", () => {
    const { birds, dives, impact } = setup();
    expect(dives).toHaveLength(2);
    for (const width of [300, 1400]) {
      const start = chickenPosition(crossing(0, "crossing", dives), width)!;
      expect(start.x).toBeLessThanOrEqual(-width - 45);
    }
    impact.muted = true;
    for (let i = 0; i < 17 / dt; i++) birds.tick();
    expect(impact.play).not.toHaveBeenCalled();
    birds.reset();
    impact.muted = false;
    for (let i = 0; i < 5 / dt; i++) birds.tick();
    expect(impact.play).not.toHaveBeenCalled();
    for (let i = 0; i < 1 / dt; i++) birds.tick();
    expect(impact.play).toHaveBeenCalledOnce();
  });
});

describe("Lord of the Wings", () => {
  function setup() {
    const squawk = new Audio();
    const impact = new Audio();
    for (const clip of [squawk, impact]) {
      clip.pause = vi.fn();
      clip.play = vi.fn().mockResolvedValue(undefined);
    }
    return { birds: createChicken(squawk, impact, "flock"), impact };
  }

  it("dives from opposite sides, touches the surface, then repeats", () => {
    expect(divePosition(4 / dt - 1)).toBeNull();
    const right = divePosition(5 / dt)!;
    const left = divePosition(13 / dt)!;
    expect(right.x).toBeGreaterThan(0);
    expect(left.x).toBe(-right.x);
    expect(left.y).toBe(right.y);
    const end = divePosition(7 / dt)!;
    expect(end.y).toBeGreaterThan(right.y);
    expect(Math.hypot(end.x, end.y)).toBeCloseTo(radius + 32);
    expect(divePosition(7 / dt + 1)).toBeNull();
    expect(divePosition(21 / dt)).toEqual(right);
  });

  it("predicts both simultaneous hazards without advancing the live flight", () => {
    const { birds, impact } = setup();
    const horizontal = { x: 220, y: -126 };
    const diagonal = divePosition(5 / dt)!;
    for (const point of [horizontal, diagonal]) {
      expect(birds.hits(point, point, 780, 5 / dt)).toBe(true);
      expect(birds.hits(point, point, 780)).toBe(false);
    }
    expect(impact.play).not.toHaveBeenCalled();
    for (let i = 0; i < 5 / dt; i++) birds.tick();
    for (const point of [horizontal, diagonal]) {
      expect(birds.hits(point, point, 780)).toBe(true);
    }
  });

  it("only forecasts birds currently in view on a narrow screen", () => {
    const { birds } = setup();
    const view = () => birds.forecast(300, ({ x }) => Math.abs(x) < 300);
    const crossing = { x: 0, y: -126 };
    const dive = divePosition(6 / dt)!;
    expect(birds.hits(crossing, crossing, 300, 4 / dt, view())).toBe(false);
    for (let i = 0; i < 4 / dt; i++) birds.tick();
    expect(birds.hits(crossing, crossing, 300, 0, view())).toBe(true);
    expect(birds.hits(dive, dive, 300, 2 / dt, view())).toBe(false);
    for (let i = 0; i < 2 / dt; i++) birds.tick();
    expect(birds.hits(dive, dive, 300, 0, view())).toBe(true);
    for (let i = 0; i < 1 / dt; i++) birds.tick();
    const next = divePosition(13 / dt)!;
    expect(birds.hits(next, next, 300, 6 / dt)).toBe(true);
    expect(birds.hits(next, next, 300, 6 / dt, view())).toBe(false);
  });

  it("plays one sound per dive, clears the wreck and restarts the schedule", () => {
    const { birds, impact } = setup();
    const end = divePosition(7 / dt)!;
    for (let i = 0; i < 7 / dt; i++) birds.tick();
    expect(impact.play).toHaveBeenCalledOnce();
    expect(birds.hits(end, end, 780)).toBe(false);
    for (let i = 0; i < 9 / dt; i++) birds.tick();
    expect(impact.play).toHaveBeenCalledTimes(2);
    for (let i = 0; i < 6 / dt; i++) birds.tick();
    birds.reset();
    for (let i = 0; i < 2 / dt; i++) birds.tick();
    expect(impact.play).toHaveBeenCalledTimes(2);
    impact.muted = true;
    for (let i = 0; i < 5 / dt; i++) birds.tick();
    expect(impact.play).toHaveBeenCalledTimes(2);
  });
});

it("replaces a flyby with the impact clip and respects retry and mute", () => {
  const squawk = new Audio();
  const impact = new Audio();
  squawk.pause = vi.fn();
  impact.pause = vi.fn();
  impact.play = vi.fn().mockResolvedValue(undefined);
  const bird = createChicken(squawk, impact);
  squawk.currentTime = 0.5;
  bird.impact();
  expect(squawk.pause).toHaveBeenCalled();
  expect(squawk.currentTime).toBe(0);
  expect(impact.play).toHaveBeenCalledOnce();
  expect(impact.playbackRate).toBe(1);
  impact.currentTime = 0.3;
  bird.reset();
  expect(impact.currentTime).toBe(0);
  impact.muted = true;
  bird.impact();
  expect(impact.play).toHaveBeenCalledOnce();
});

it("crosses in eight seconds, waits three seconds and alternates lanes", () => {
  const state = crossing();
  for (const lane of [-234, 178, -234]) {
    expect(chickenPosition(state, 835)).toEqual({
      progress: 0,
      x: -880,
      y: lane,
    });
    for (let second = 1; second <= 8; second++) {
      for (let i = 0; i < Math.round(1 / dt); i++) tickChicken(state);
      if (second < 8)
        expect(chickenPosition(state, 835)).toEqual({
          progress: second / 8,
          x: (second - 4) * 220,
          y: lane,
        });
    }
    for (let i = 0; i < Math.round(3 / dt); i++) {
      expect(chickenPosition(state, 835)).toBeNull();
      tickChicken(state);
    }
  }
});

it("calls exactly once per pass at a new time while visible", () => {
  const random = vi
    .spyOn(Math, "random")
    .mockReturnValueOnce(0)
    .mockReturnValueOnce(0.99);
  try {
    const state = crossing();
    const calls = [];
    for (let i = 0; i < Math.round(22 / dt); i++) {
      if (tickChicken(state)) calls.push(chickenPosition(state, 835)?.progress);
    }
    expect(calls).toHaveLength(2);
    expect(calls[0]).toBeCloseTo(0.375);
    expect(calls[1]).toBeCloseTo(0.6225);
  } finally {
    random.mockRestore();
  }
});

it.each([300, 540, 780])(
  "keeps a constant horizontal speed across the viewport at half-width %i",
  (halfWidth) => {
    for (const pattern of ["crossing", "flock"] as const) {
      const state = crossing(0, pattern);
      for (let tick = 0; tick < 8 / dt - 1; tick++) {
        const from = chickenPosition(state, halfWidth, tick)!;
        const to = chickenPosition(state, halfWidth, tick + 1)!;
        expect((to.x - from.x) / dt).toBeCloseTo(220);
      }
    }
  },
);

it("joins the wide-screen approach to the course without a speed jump", () => {
  const state = crossing();
  const x = (tick: number) => chickenPosition(state, 1400, tick)!.x;
  expect(x(0)).toBe(-1445);
  const edge = Math.round((4 - 280 / 220) / dt);
  expect(Math.abs(x(edge + 1) - 2 * x(edge) + x(edge - 1))).toBeLessThan(0.02);
});

it("detects fast crossings but ignores near misses and the respawn gap", () => {
  const from = { x: -100, y: 0 },
    to = { x: 100, y: 0 };
  expect(hitsChicken(from, to, to, from)).toBe(true);
  expect(hitsChicken(from, to, { x: 0, y: 38 }, { x: 1, y: 38 })).toBe(false);
  expect(hitsChicken(from, to, null, from)).toBe(false);
});
it.each([300, 780, 1400])(
  "keeps Jupiter's coast and powered routes consistent at half-width %i",
  (halfWidth) => {
    for (const burnTicks of [0, 16, 18, 20]) {
      const chicken = crossing(0, "crossing", jupiterDives(poultryInMotion));
      const ship = launch(
        poultryInMotion.gravityScale,
        poultryInMotion.insertionSpeed,
        poultryInMotion.atmosphere,
      );
      const gateTicks: number[] = [];
      let leftPasses = 0;
      let closest = Infinity,
        gate = 0,
        hit = false;
      for (let i = 0; i < 15 / dt && gate < poultryInMotion.gates.length; i++) {
        const before = { ...ship };
        // Raise the first orbit to gate three, then brake for the inner finish.
        const down = i >= 350 && i < 350 + burnTicks;
        const brake =
          burnTicks > 0 && i >= 850 && i < 857
            ? fullThrust / Math.hypot(ship.vx, ship.vy)
            : 0;
        step(ship, -ship.vx * brake, down ? fullThrust : -ship.vy * brake);
        if (ship.x < 0 && before.y < 0 && ship.y >= 0) leftPasses++;
        const start = chickenPosition(chicken, halfWidth);
        tickChicken(chicken);
        const end = chickenPosition(chicken, halfWidth);
        hit = hitsChicken(before, ship, start, end);
        if (hit) break;
        if (end)
          closest = Math.min(
            closest,
            Math.hypot(ship.x - end.x, ship.y - end.y),
          );
        const next = advance(poultryInMotion, gate, before, ship);
        if (next !== gate) gateTicks.push(i + 1);
        gate = next;
      }
      expect(ship.crashed).toBe(false);
      expect(hit).toBe(false);
      if (burnTicks === 0) {
        expect(gateTicks).toEqual([91, 373]);
      } else {
        expect(gate).toBe(4);
        expect(leftPasses).toBe(2);
        expect(gateTicks[3] * dt).toBeGreaterThanOrEqual(6);
        expect(closest).toBeGreaterThan(32);
      }
    }
  },
);

it("forecasts the next lane without advancing the live chicken", () => {
  const bird = crossing();
  const next = chickenPosition(bird, 835, Math.round(15 / dt));
  expect(next).toEqual({ x: 0, y: 178, progress: 0.5 });
  expect(bird.tick).toBe(0);
  expect(bird.pass).toBe(0);
});
